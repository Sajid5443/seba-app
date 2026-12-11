import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, ChevronRight, Building2, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, Note } from '../ui.jsx'
import { search, thanaName } from '../lib.js'
import { wards, corpNames } from '../data/wards.js'

// Figma SB-4.2 · Find your area
export default function FindArea() {
  const nav = useNavigate()
  const { t, o, other, L, lang, num, area } = useStore()
  const current = area ? wards.find((w) => w.id === area) : null
  const [q, setQ] = useState('')
  const [corp, setCorp] = useState(current?.corp || 'DNCC')
  const [wardId, setWardId] = useState(current?.id || '')
  const results = useMemo(() => (q.trim() ? search(q).wards : []), [q])
  const corpWards = wards.filter((w) => w.corp === corp)
  const label = (k) => <span className="field-label">{t(k)} · <span className={other}>{o(k)}</span></span>

  return (
    <>
      <TopBar title={t('findArea')} />
      <div className="page">
        <div className="col" style={{ gap: 6 }}>
          <h1 className="h1" style={{ fontSize: '1.625em' }}>{t('whereLive')}</h1>
          <p className="muted" style={{ fontSize: '0.9375em', lineHeight: 1.5 }}>{t('whereLiveText')}</p>
        </div>

        <label className="col">
          {label('areaName')}
          <span className="search">
            <SearchIcon size={20} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchArea')} aria-label={t('searchArea')} />
          </span>
        </label>

        {q.trim() && (
          results.length ? (
            <div className="list">
              {results.map((w) => (
                <button key={w.id} className="list-item" onClick={() => nav(`/ward/${w.id}`)}>
                  <span className="ico xs"><Building2 size={18} /></span>
                  <span className="col" style={{ gap: 0, flex: 1 }}>
                    <strong>{corpNames[w.corp].short[lang]} · {t('ward', { n: num(w.n) })}</strong>
                    <span className="sub">{w.areas ? L(w.areas) : w.thanas.map((x) => thanaName(x, lang)).join(', ')}</span>
                  </span>
                  <ChevronRight size={18} color="var(--green)" />
                </button>
              ))}
            </div>
          ) : <Note>{t('noResults')}</Note>
        )}

        <label className="col">
          {label('cityCorp')}
          <select className="select" value={corp} onChange={(e) => { setCorp(e.target.value); setWardId('') }}>
            {['DNCC', 'DSCC'].map((c) => <option key={c} value={c}>{corpNames[c][lang]}</option>)}
          </select>
        </label>
        <label className="col">
          {label('wardNo')}
          <select className="select" value={wardId} onChange={(e) => setWardId(e.target.value)}>
            <option value="">{t('selectWard')}</option>
            {corpWards.map((w) => {
              const hint = w.areas ? L(w.areas) : w.thanas.map((x) => thanaName(x, lang)).join(', ')
              return <option key={w.id} value={w.id}>{t('ward', { n: num(w.n) })} — {hint.length > 40 ? hint.slice(0, 40) + '…' : hint}</option>
            })}
          </select>
        </label>
        <button className="btn primary" disabled={!wardId} onClick={() => nav(`/ward/${wardId}`)}>{t('search')} <ArrowRight size={18} /></button>
        <Note>{t('areaNote')}</Note>
      </div>
    </>
  )
}
