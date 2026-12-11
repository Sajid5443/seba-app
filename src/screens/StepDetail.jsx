import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ExternalLink, Check, ArrowRight, Globe, UserCheck, ClipboardEdit, Printer, FolderCheck, Stamp, Building2 } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, Note } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'

const stepIcons = [UserCheck, Globe, ClipboardEdit, Printer, FolderCheck, Stamp, Building2]

// Figma SB-2.2 · Step detail
export default function StepDetail() {
  const { stepId } = useParams()
  const nav = useNavigate()
  const { t, L, other, num, steps: done, toggleStep, set, area } = useStore()
  const i = steps.findIndex((s) => s.id === stepId)
  if (i === -1) return <Navigate to="/nid" replace />
  const s = steps[i]
  const isDone = !!done[s.id]
  const need = (s.need || []).map((id) => documents.find((d) => d.id === id)).filter(Boolean)
  const Icon = stepIcons[i % stepIcons.length]

  const markDone = () => {
    set((st) => ({ steps: { ...st.steps, [s.id]: true } }))
    nav(i < steps.length - 1 ? `/nid/${steps[i + 1].id}` : '/nid/done')
  }

  return (
    <>
      <TopBar title={t('stepOf', { a: num(i + 1), b: num(steps.length) })} />
      <div className="page">
        <div className="seg-progress" aria-hidden="true">{steps.map((x, k) => <span key={x.id} className={k <= i ? 'on' : ''} />)}</div>
        <span className="ico lg"><Icon size={32} /></span>
        <div className="col" style={{ gap: 6 }}>
          {isDone && <span className="chip" style={{ alignSelf: 'flex-start' }}><Check size={14} />{t('done')}</span>}
          <h1 style={{ fontSize: '1.5em', fontWeight: 700, lineHeight: 1.25 }}>{L(s.title)}</h1>
          <p className="muted">{s.title[other]}</p>
        </div>

        <div className="card col" style={{ gap: 14 }}>
          <h2 className="h3">{t('whatToDo')}</h2>
          <ol className="num-list">{L(s.body).map((line, k) => <li key={k}><span className="n">{num(k + 1)}</span><span>{line}</span></li>)}</ol>
        </div>

        {need.length > 0 && (
          <div className="card col" style={{ gap: 10 }}>
            <h2 className="h3">{t('youNeed')}</h2>
            <ul className="tick-list">{need.map((d) => <li key={d.id}><Check size={18} />{L(d.title)}</li>)}</ul>
          </div>
        )}

        {s.link && (
          <>
            <Note warn>{t('safety')}</Note>
            <a className="btn secondary" href={s.link} target="_blank" rel="noreferrer">{t('openOfficial')} <ExternalLink size={18} /></a>
          </>
        )}
        {s.toChecklist && <Link className="btn secondary" to="/checklist">{t('openChecklist')}</Link>}
        {s.toOffice && <Link className="btn secondary" to={area ? `/ward/${area}` : '/offices'}>{t('findElection')}</Link>}

        <span className="spacer" />
        {isDone ? (
          <button className="btn ghost" onClick={() => toggleStep(s.id)}>{t('markUndone')}</button>
        ) : (
          <button className="btn primary" onClick={markDone}>{t('markDone')} <ArrowRight size={18} /></button>
        )}
      </div>
    </>
  )
}
