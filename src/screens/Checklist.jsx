import { Link } from 'react-router-dom'
import { Check, ChevronRight, Stamp, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, Note } from '../ui.jsx'
import { documents } from '../data/nid.js'
import { useProgress } from './Home.jsx'

// Figma SB-3.1 · Document Checklist
export default function Checklist() {
  const { t, o, other, L, num, docs, toggleDoc } = useStore()
  const { readyDocs, totalDocs } = useProgress()
  const pct = Math.round((readyDocs / totalDocs) * 100)
  const allReady = readyDocs === totalDocs

  return (
    <>
      <TopBar title={t('checklist')} />
      <div className="page with-tabs" style={{ gap: 16 }}>
        <div className="card green col" style={{ gap: 12 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <strong style={{ fontSize: '1.375em', lineHeight: 1.3 }}>{t('ready', { a: num(readyDocs), b: num(totalDocs) })}</strong>
            <span className="chip dark">NID · {t('newVoter')}</span>
          </div>
          <div className="progress"><div style={{ width: `${Math.max(pct, 2)}%` }} /></div>
          <span style={{ color: 'var(--line)', fontSize: '0.875em', lineHeight: 1.5 }}>{t('oneTrip')}</span>
        </div>

        {allReady && (
          <Link to="/nid/done" className="card soft row" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="ico solid sm"><Check size={20} /></span>
            <strong style={{ flex: 1 }}>{t('allReady')}</strong>
            <ArrowRight size={18} color="var(--green)" />
          </Link>
        )}

        <strong style={{ fontSize: '1em' }}>{t('papersYouNeed')} · <span className={other}>{o('papersYouNeed')}</span></strong>
        {documents.map((d) => {
          const on = !!docs[d.id]
          return (
            <div key={d.id} className={`doc ${on ? 'done' : ''} ${d.hard && !on ? 'hard' : ''}`}>
              <button className={`box ${on ? 'on' : ''}`} role="checkbox" aria-checked={on} aria-label={L(d.title)} onClick={() => toggleDoc(d.id)}>
                {on && <Check size={16} strokeWidth={3} />}
              </button>
              <span className="col" style={{ gap: 4, flex: 1 }} onClick={() => toggleDoc(d.id)}>
                {(d.hard || d.optional) && !on && (
                  <span className={`chip ${d.hard ? 'amber' : 'grey'}`} style={{ alignSelf: 'flex-start' }}>{d.hard ? t('hardestChip') : t('optional')}</span>
                )}
                <span className="title">{L(d.title)}</span>
                <span className="sub" style={{ fontSize: '0.8125em' }}>{L(d.from)}</span>
                {!on && d.toWhere && <Link className="link-row" to="/citizenship" onClick={(e) => e.stopPropagation()}>{t('whereGet')} <ChevronRight size={16} /></Link>}
                {!on && d.link && <a className="link-row" href={d.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{t('whereGet')} <ChevronRight size={16} /></a>}
              </span>
            </div>
          )
        })}
        <div className="card soft note" style={{ fontSize: '0.875em' }}><Stamp size={20} /><span>{t('attestTip')}</span></div>
        <Note>{t('checklistNote')}</Note>
      </div>
    </>
  )
}
