import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, IdCard, FileBadge, ListChecks, MapPin, Baby, Plane, FileText, Building2, ChevronRight, X } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'
import { search, thanaName } from '../lib.js'
import { corpNames } from '../data/wards.js'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') || '')
  const { t, L, lang, num } = useStore()
  const res = useMemo(() => search(q), [q])
  const total = res.services.length + res.wards.length + res.offices.length

  const svc = (s, i) => {
    const map = {
      nid: [IdCard, t('nidApp'), '/nid'],
      citizen: [FileBadge, t('qhCitizen'), '/citizenship'],
      checklist: [ListChecks, t('qhChecklist'), '/checklist'],
      offices: [MapPin, t('qhOffice'), '/offices'],
      birth: [Baby, `${t('birthCert')} · ${t('comingSoon')}`, '/soon/birth'],
      passport: [Plane, `${t('passport')} · ${t('comingSoon')}`, '/soon/passport'],
      doc: [FileText, s.doc && L(s.doc.title), '/checklist'],
      step: [IdCard, s.step && `${t('step', { n: num(s.i + 1) })} · ${L(s.step.title)}`, s.step && `/nid/${s.step.id}`],
    }
    const [Icon, label, to] = map[s.kind]
    return (
      <Link key={i} className="list-item" to={to}>
        <span className="ico sm"><Icon size={18} /></span><span style={{ flex: 1 }}>{label}</span><ChevronRight size={18} className="muted" />
      </Link>
    )
  }

  return (
    <>
      <TopBar title={t('searchResults')} />
      <div className="page">
        <div className="search">
          <SearchIcon size={20} className="muted" />
          <input autoFocus type="search" value={q} placeholder={t('searchPh')} aria-label={t('searchPh')}
            onChange={(e) => { setQ(e.target.value); setParams(e.target.value ? { q: e.target.value } : {}, { replace: true }) }} />
          {q && <button className="icon-btn" style={{ width: 32, height: 32 }} aria-label="Clear" onClick={() => setQ('')}><X size={18} /></button>}
        </div>

        {!q && <p className="muted small">{t('searchHint')}</p>}
        {q && total === 0 && <div className="empty muted">{t('noResults')}</div>}

        {res.services.length > 0 && (<>
          <h2 className="section-title">{t('catServices')}</h2>
          <div className="list">{res.services.map(svc)}</div>
        </>)}

        {res.wards.length > 0 && (<>
          <h2 className="section-title">{t('catAreas')}</h2>
          <div className="list">
            {res.wards.map((w) => (
              <Link key={w.id} className="list-item" to={`/ward/${w.id}`}>
                <span className="ico sm"><Building2 size={18} /></span>
                <span className="col" style={{ gap: 0, flex: 1 }}>
                  <strong>{corpNames[w.corp].short[lang]} · {t('ward', { n: num(w.n) })}</strong>
                  <span className="muted small">{w.areas ? L(w.areas) : w.thanas.map((x) => thanaName(x, lang)).join(', ')}</span>
                </span>
                <ChevronRight size={18} className="muted" />
              </Link>
            ))}
          </div>
        </>)}

        {res.offices.length > 0 && (<>
          <h2 className="section-title">{t('catOffices')}</h2>
          <div className="list">
            {res.offices.map((o) => (
              <Link key={o.key} className="list-item" to={`/offices#${o.key}`}>
                <span className="ico sm"><MapPin size={18} /></span>
                <span className="col" style={{ gap: 0, flex: 1 }}><strong>{L(o.name)}</strong><span className="muted small">{L(o.address)}</span></span>
              </Link>
            ))}
          </div>
        </>)}
      </div>
    </>
  )
}
