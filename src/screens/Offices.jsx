import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Building2, Phone, ChevronRight, ChevronDown, Search as SearchIcon, Check, MapPin } from 'lucide-react'
import { useStore } from '../store.jsx'
import { PageTitle, ConfirmNote, CallMap, Note } from '../ui.jsx'
import { electionOffices, districtElectionOffice, zoneOffices, zonePhones, hotlines } from '../data/offices.js'
import { getWard, electionOfficesForWard, wardLabel, corpHotline } from '../lib.js'
import { corpNames } from '../data/wards.js'

// One office row (Figma SB-4.4). Tapping opens address + Call / Directions.
function OfficeRow({ o, mine, id, open: startOpen }) {
  const { L, t } = useStore()
  const [open, setOpen] = useState(!!startOpen)
  return (
    <div id={id} className="office-row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 14, padding: 0 }}>
      <button className="row" style={{ gap: 16, padding: 16, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', width: '100%' }}
        aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="ico"><Building2 size={22} /></span>
        <span className="col" style={{ gap: 4, flex: 1 }}>
          {mine && <span className="chip amber" style={{ alignSelf: 'flex-start' }}>{t('yourArea')}</span>}
          <strong>{L(o.name)}</strong>
          <span className="sub">{mine ? t('submitHere') : L(o.address)}</span>
        </span>
        {open ? <ChevronDown size={20} color="var(--green)" /> : <ChevronRight size={20} color="var(--green)" />}
      </button>
      {open && (
        <div className="col" style={{ padding: '0 16px 16px', gap: 12 }}>
          {mine && <span className="sub" style={{ fontSize: '0.875em' }}><MapPin size={14} style={{ verticalAlign: -2 }} /> {L(o.address)}</span>}
          {o.phone && <span className="sub" style={{ fontSize: '0.875em' }}><Phone size={14} style={{ verticalAlign: -2 }} /> {o.phone}</span>}
          <CallMap phone={o.phone} query={o.address.en} />
        </div>
      )}
    </div>
  )
}

// Figma SB-4.4 · Offices
export default function Offices() {
  const { hash } = useLocation()
  const [tab, setTab] = useState('election')
  const { t, o, other, L, lang, num, area } = useStore()
  const ward = area ? getWard(area) : null
  const mine = ward ? electionOfficesForWard(ward) : []
  const mineKeys = mine.map((x) => x.key)
  const focus = hash.slice(1)
  useEffect(() => {
    if (focus) setTimeout(() => document.getElementById(focus)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }, [focus])

  return (
    <>
      <PageTitle>{t('offices')}</PageTitle>
      <div className="page with-tabs" style={{ paddingTop: 12 }}>
        <div className="seg" role="tablist">
          <button role="tab" aria-selected={tab === 'election'} className={tab === 'election' ? 'on' : ''} onClick={() => setTab('election')}>{t('electionTab')}</button>
          <button role="tab" aria-selected={tab === 'ward'} className={tab === 'ward' ? 'on' : ''} onClick={() => setTab('ward')}>{t('wardTab')}</button>
        </div>

        <Link to="/area" className="search" style={{ textDecoration: 'none' }}>
          <SearchIcon size={20} /><span style={{ fontSize: '0.9375em' }}>{t('searchArea')}</span>
        </Link>

        <div className="row" style={{ justifyContent: 'space-between' }}>
          <strong>{t('nearYou')} · <span className={other}>{o('nearYou')}</span></strong>
          <Link to="/area" className="link-row">{ward ? t('changeArea') : t('setArea')}</Link>
        </div>
        {ward && <span className="sub" style={{ marginTop: -10 }}>{wardLabel(ward, lang, num)}</span>}

        {tab === 'election' ? (
          <>
            {!ward && <Note soft>{t('noAreaYet')}</Note>}
            {mine.length > 1 && <span className="sub">{t('oneOfThese')}</span>}
            {mine.map((x) => <OfficeRow key={x.key} o={x} mine id={x.key} open={focus === x.key} />)}
            <div className="card col" style={{ gap: 10 }}>
              <strong>{t('onSubmission')}</strong>
              <ul className="tick-list"><li><Check size={18} />{t('sub1')}</li><li><Check size={18} />{t('sub2')}</li><li><Check size={18} />{t('sub3')}</li></ul>
            </div>
            <ConfirmNote />
            <strong>{t('allElection')}</strong>
            {Object.entries(electionOffices).filter(([k]) => !mineKeys.includes(k)).map(([k, x]) => (
              <OfficeRow key={k} o={{ key: k, ...x }} id={k} open={focus === k} />
            ))}
            <OfficeRow o={districtElectionOffice} />
          </>
        ) : (
          <>
            {ward && (
              <Link to={`/ward/${ward.id}`} className="office-row">
                <span className="ico"><Building2 size={22} /></span>
                <span className="col" style={{ gap: 4, flex: 1 }}>
                  <span className="chip amber" style={{ alignSelf: 'flex-start' }}>{t('yourArea')}</span>
                  <strong>{t('wardOffice')} · {t('ward', { n: num(ward.n) })}</strong>
                  <span className="sub">{corpNames[ward.corp][lang]}</span>
                </span>
                <ChevronRight size={20} color="var(--green)" />
              </Link>
            )}
            <Note soft>{t('councillorNote')}</Note>
            {['DNCC', 'DSCC'].map((c) => (
              <div key={c} className="col" style={{ gap: 12 }}>
                <strong style={{ marginTop: 6 }}>{corpNames[c][lang]}</strong>
                <div className="office-row">
                  <span className="ico sm"><Phone size={18} /></span>
                  <span className="col" style={{ gap: 0, flex: 1 }}><span className="sub">{t('hotline')}</span><strong>{corpHotline(c)}</strong></span>
                  <a className="btn secondary small" href={`tel:${corpHotline(c)}`}>{t('call')}</a>
                </div>
                {Object.entries(zoneOffices[c]).map(([z, addr]) => (
                  <div key={z} className="card col" style={{ gap: 10, padding: 16 }}>
                    <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
                      <span className="ico sm"><Building2 size={18} /></span>
                      <span className="col" style={{ gap: 2, flex: 1 }}>
                        <strong>{t('zoneOffice')} · {t('zone', { n: num(z) })}</strong>
                        <span className="sub">{L(addr)}</span>
                      </span>
                    </div>
                    <CallMap phone={zonePhones[c]?.[z]} query={addr.en.replace(/^Zone \d+ office: /, '')} />
                  </div>
                ))}
              </div>
            ))}
            <Note>{t('nidHelpline')}: {hotlines.nid}</Note>
            <ConfirmNote />
          </>
        )}
      </div>
    </>
  )
}
