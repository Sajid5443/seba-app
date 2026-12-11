import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, ChevronRight, Building2 } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'
import { search, thanaName } from '../lib.js'
import { wards, corpNames } from '../data/wards.js'

export default function FindArea() {
  const nav = useNavigate()
  const { t, L, lang, num, area } = useStore()
  const current = area ? wards.find((w) => w.id === area) : null
  const [q, setQ] = useState('')
  const [corp, setCorp] = useState(current?.corp || 'DNCC')
  const [wardId, setWardId] = useState(current?.id || '')
  const results = useMemo(() => (q.trim() ? search(q).wards : []), [q])
  const corpWards = wards.filter((w) => w.corp === corp)

  return (
    <>
      <TopBar title={t('findArea')} />
      <div className="page">
        <div className="col">
          <h1 className="h2">{t('whereLive')}</h1>
          <p className="muted small">{t('whereLiveText')}</p>
        </div>
        <div className="search">
          <SearchIcon size={20} className="muted" />
          <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchArea')} aria-label={t('searchArea')} />
        </div>

        {q.trim() && (
          results.length ? (
            <div className="list">
              {results.map((w) => (
                <button key={w.id} className="list-item" onClick={() => nav(`/ward/${w.id}`)}>
                  <span className="ico sm"><Building2 size={18} /></span>
                  <span className="col" style={{ gap: 0, flex: 1 }}>
                    <strong>{corpNames[w.corp].short[lang]} · {t('ward', { n: num(w.n) })}</strong>
                    <span className="muted small">{w.areas ? L(w.areas) : w.thanas.map((x) => thanaName(x, lang)).join(', ')}</span>
                  </span>
                  <ChevronRight size={18} className="muted" />
                </button>
              ))}
            </div>
          ) : <div className="empty muted small">{t('noResults')}</div>
        )}

        <h2 className="section-title">{t('orPick')}</h2>
        <label className="col">
          <span className="small muted">{t('cityCorp')}</span>
          <div className="seg">
            {['DNCC', 'DSCC'].map((c) => (
              <button key={c} type="button" className={corp === c ? 'on' : ''} onClick={() => { setCorp(c); setWardId('') }}>{corpNames[c].short[lang]}</button>
            ))}
          </div>
        </label>
        <label className="col">
          <span className="small muted">{t('wardNo')}</span>
          <select className="select" value={wardId} onChange={(e) => setWardId(e.target.value)}>
            <option value="">{t('selectWard')}</option>
            {corpWards.map((w) => {
              const hint = w.areas ? L(w.areas) : w.thanas.map((x) => thanaName(x, lang)).join(', ')
              return <option key={w.id} value={w.id}>{t('ward', { n: num(w.n) })} — {hint.length > 42 ? hint.slice(0, 42) + '…' : hint}</option>
            })}
          </select>
        </label>
        <button className="btn primary" disabled={!wardId} onClick={() => nav(`/ward/${wardId}`)}>{t('continue')}</button>
      </div>
    </>
  )
}
