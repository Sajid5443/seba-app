import { Link } from 'react-router-dom'
import { Check, PartyPopper, Info } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'
import { documents } from '../data/nid.js'
import { useProgress } from './Home.jsx'

export default function Checklist() {
  const { t, L, num, docs, toggleDoc, area } = useStore()
  const { readyDocs, totalDocs } = useProgress()
  const pct = Math.round((readyDocs / totalDocs) * 100)
  const allReady = readyDocs === totalDocs

  return (
    <>
      <TopBar title={t('checklist')} back={false} />
      <div className="page with-tabs">
        <div className="card col">
          <div className="row"><strong style={{ flex: 1 }}>{t('ready', { a: num(readyDocs), b: num(totalDocs) })}</strong><span className="muted">{num(pct)}%</span></div>
          <div className="progress dark"><div style={{ width: `${pct}%` }} /></div>
          <span className="muted tiny">{t('checklistNote')}</span>
        </div>

        {allReady && (
          <div className="card green col">
            <PartyPopper size={28} />
            <strong className="h2">{t('allReady')}</strong>
            <span style={{ opacity: 0.9 }}>{t('allReadyText')}</span>
            <span className="small" style={{ opacity: 0.85 }}>{t('goEarly')}</span>
            <Link className="btn white" to={area ? `/ward/${area}` : '/offices'}>{t('findElection')}</Link>
          </div>
        )}

        <h2 className="section-title">{t('papersYouNeed')}</h2>
        <div className="list">
          {documents.map((d) => {
            const on = !!docs[d.id]
            return (
              <div key={d.id} className={`check ${on ? 'done' : ''}`}>
                <div className="row" style={{ cursor: 'pointer', alignItems: 'flex-start', flex: 1 }}
                  role="checkbox" aria-checked={on} aria-label={L(d.title)} tabIndex={0} onClick={() => toggleDoc(d.id)}
                  onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleDoc(d.id) } }}>
                  <span className={`box ${on ? 'on' : ''}`}>{on && <Check size={16} strokeWidth={3} />}</span>
                  <span className="col" style={{ gap: 2, flex: 1 }}>
                    <span className="title" style={{ fontWeight: 700 }}>{L(d.title)}</span>
                    <span className="muted small">{L(d.from)}</span>
                    {d.toWhere && <Link className="small" style={{ fontWeight: 700 }} to="/citizenship" onClick={(e) => e.stopPropagation()}>{t('whereGet')} →</Link>}
                    {d.link && <a className="small" style={{ fontWeight: 700 }} href={d.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{t('whereGet')} →</a>}
                    {(d.hard || d.optional) && (
                      <span className={`chip ${d.hard ? 'amber' : 'grey'}`} style={{ alignSelf: 'flex-start' }}>{d.hard ? t('hardestChip') : t('optional')}</span>
                    )}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        <div className="card soft note"><Info size={18} color="var(--green)" /><span>{t('attestTip')}</span></div>
      </div>
    </>
  )
}
