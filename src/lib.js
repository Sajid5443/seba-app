import { wards, corpNames } from './data/wards.js'
import { electionOffices, thanaToElectionOffice, thanaBn, zoneOffices, zonePhones, hotlines } from './data/offices.js'
import { documents, steps } from './data/nid.js'

export const mapsLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const telLink = (n) => `tel:${n}`

export const getWard = (id) => wards.find((w) => w.id === id) || null

export function thanaName(t, lang) {
  return lang === 'bn' ? thanaBn[t] || t : t
}

// Election office(s) that most likely serve a ward, based on its thanas.
export function electionOfficesForWard(ward) {
  const keys = [...new Set(ward.thanas.map((t) => thanaToElectionOffice[t]).filter(Boolean))]
  return keys.map((k) => ({ key: k, ...electionOffices[k] }))
}

export function zoneInfo(ward) {
  if (!ward.zone) return null
  return {
    address: zoneOffices[ward.corp]?.[ward.zone] || null,
    phone: zonePhones[ward.corp]?.[ward.zone] || null,
  }
}

export const corpHotline = (corp) => (corp === 'DNCC' ? hotlines.dncc : hotlines.dscc)

export function wardLabel(ward, lang, num) {
  const c = corpNames[ward.corp].short[lang]
  return lang === 'bn' ? `${c}, ওয়ার্ড ${num(ward.n)}` : `${c}, Ward ${ward.n}`
}

// ---------- search ----------
const bnDigits = '০১২৩৪৫৬৭৮৯'
const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)))
    .replace(/[-–,./()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

// Common spellings people type, mapped to the words used in our data.
const aliases = {
  nid: ['nid', 'national id', 'voter', 'ভোটার', 'এনআইডি', 'জাতীয় পরিচয়পত্র', 'পরিচয়পত্র'],
  citizen: ['citizenship', 'citizen', 'nagorikotto', 'nagorikatto', 'nagorikota', 'sonod', 'certificate', 'নাগরিকত্ব', 'সনদ'],
  birth: ['birth', 'jonmo', 'জন্ম'],
  passport: ['passport', 'পাসপোর্ট'],
  checklist: ['checklist', 'document', 'documents', 'paper', 'papers', 'কাগজ', 'চেকলিস্ট'],
  office: ['office', 'election', 'nirbachon', 'অফিস', 'নির্বাচন'],
  ward: ['ward', 'councillor', 'councilor', 'kaunsilar', 'secretary', 'ওয়ার্ড', 'কাউন্সিলর', 'সচিব'],
}

const wardIndex = wards.map((w) => ({
  ward: w,
  text: norm(
    [w.areas?.en, w.areas?.bn, ...w.thanas, ...w.thanas.map((t) => thanaBn[t]), corpNames[w.corp].en, corpNames[w.corp].bn].join(' '),
  ),
}))

export function search(query) {
  const q = norm(query)
  if (!q) return { services: [], wards: [], offices: [] }
  const words = q.split(' ')
  const hits = (list) => list.some((a) => q.includes(norm(a)) || norm(a).startsWith(q))

  const services = []
  if (hits(aliases.nid)) services.push({ kind: 'nid' })
  if (hits(aliases.citizen)) services.push({ kind: 'citizen' })
  if (hits(aliases.checklist)) services.push({ kind: 'checklist' })
  if (hits(aliases.office)) services.push({ kind: 'offices' })
  if (hits(aliases.birth)) services.push({ kind: 'birth' })
  if (hits(aliases.passport)) services.push({ kind: 'passport' })
  documents.forEach((d) => {
    if (norm(d.title.en).includes(q) || norm(d.title.bn).includes(q)) services.push({ kind: 'doc', doc: d })
  })
  steps.forEach((s, i) => {
    if (q.length > 2 && (norm(s.title.en).includes(q) || norm(s.title.bn).includes(q))) services.push({ kind: 'step', step: s, i })
  })

  // "ward 7", "ওয়ার্ড ৭", or just "7"
  const numMatch = q.match(/(?:^|\s)(\d{1,2})(?:\s|$)/)
  let wardHits = []
  const textWords = words.filter((w) => !/^\d+$/.test(w) && !aliases.ward.map(norm).includes(w))
  if (textWords.length) {
    wardHits = wardIndex
      .filter(({ text }) => textWords.every((w) => text.includes(w)))
      .map(({ ward }) => ward)
    if (numMatch) {
      // "mirpur 10": prefer areas that contain the number as a word, else wards with that number
      const n = numMatch[1]
      const exact = wardHits.filter((w) => new RegExp(`(^|\\D)${n}(\\D|$)`).test(norm(w.areas?.en)))
      wardHits = exact.length ? exact : wardHits.filter((w) => String(w.n) === n).concat(exact)
    }
  } else if (numMatch) {
    wardHits = wards.filter((w) => String(w.n) === numMatch[1])
  }

  const offices = Object.entries(electionOffices)
    .filter(([k, o]) => textWords.length && textWords.every((w) => norm(`${k} ${o.name.en} ${o.name.bn} ${o.address.en} ${o.address.bn}`).includes(w)))
    .map(([key, o]) => ({ key, ...o }))

  return { services, wards: wardHits.slice(0, 30), offices }
}
