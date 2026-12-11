import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ExternalLink, ShieldCheck, Check } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'

export default function StepDetail() {
  const { stepId } = useParams()
  const nav = useNavigate()
  const { t, L, num, steps: done, toggleStep, set, area } = useStore()
  const i = steps.findIndex((s) => s.id === stepId)
  if (i === -1) return <Navigate to="/nid" replace />
  const s = steps[i]
  const isDone = !!done[s.id]
  const need = (s.need || []).map((id) => documents.find((d) => d.id === id)).filter(Boolean)

  const markDone = () => {
    set((st) => ({ steps: { ...st.steps, [s.id]: true } }))
    nav(i < steps.length - 1 ? `/nid/${steps[i + 1].id}` : '/nid')
  }

  return (
    <>
      <TopBar title={t('step', { n: num(i + 1) }) + ' / ' + num(steps.length)} />
      <div className="page">
        <div className="progress dark"><div style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
        <div className="col">
          {isDone && <span className="chip" style={{ alignSelf: 'flex-start' }}><Check size={14} />{t('done')}</span>}
          <h1 className="h1">{L(s.title)}</h1>
          <p className="muted">{L(s.short)}</p>
        </div>

        <div className="card col">
          <h2 className="h3">{t('whatToDo')}</h2>
          <ol className="clean">{L(s.body).map((line, k) => <li key={k}>{line}</li>)}</ol>
        </div>

        {need.length > 0 && (
          <div className="card col">
            <h2 className="h3">{t('youNeed')}</h2>
            <ul className="clean">{need.map((d) => <li key={d.id}>{L(d.title)}</li>)}</ul>
          </div>
        )}

        {s.link && (
          <>
            <div className="card soft note"><ShieldCheck size={18} color="var(--green)" /><span>{t('safety')}</span></div>
            <a className="btn secondary" href={s.link} target="_blank" rel="noreferrer">{t('openOfficial')} <ExternalLink size={16} /></a>
          </>
        )}
        {s.toChecklist && <Link className="btn secondary" to="/checklist">{t('openChecklist')}</Link>}
        {s.toOffice && <Link className="btn secondary" to={area ? `/ward/${area}` : '/offices'}>{t('findElection')}</Link>}

        <span className="spacer" />
        {isDone ? (
          <button className="btn ghost" onClick={() => toggleStep(s.id)}>{t('markUndone')}</button>
        ) : (
          <button className="btn primary" onClick={markDone}>{t('markDone')}</button>
        )}
      </div>
    </>
  )
}
