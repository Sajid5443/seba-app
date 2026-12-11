import { Link } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'

export default function NidGuide() {
  const { t, L, num, steps: done } = useStore()
  const nextIndex = steps.findIndex((s) => !done[s.id])
  const required = documents.filter((d) => !d.optional).length
  return (
    <>
      <TopBar title={t('nidGuide')} />
      <div className="page">
        <div className="card soft col">
          <span className="eyebrow" style={{ color: 'var(--green)' }}>{t('newVoter')}</span>
          <h2 className="h2">{t('howToApply')}</h2>
          <span className="muted small">{t('summary', { p: num(required) })}</span>
        </div>

        <div className="steps">
          {steps.map((s, i) => {
            const isDone = !!done[s.id]
            const isNow = i === nextIndex
            return (
              <Link key={s.id} to={`/nid/${s.id}`} className="step-row">
                <div className="step-rail">
                  <span className={`step-dot ${isDone ? 'done' : isNow ? 'now' : ''}`}>{isDone ? <Check size={16} /> : num(i + 1)}</span>
                  {i < steps.length - 1 && <span className={`step-line ${isDone ? 'done' : ''}`} />}
                </div>
                <div className="step-body">
                  <div className="row" style={{ gap: 8 }}>
                    <span className="eyebrow">{t('step', { n: num(i + 1) })}</span>
                    {isDone && <span className="chip">{t('done')}</span>}
                    {isNow && <span className="chip amber">{t('now')}</span>}
                  </div>
                  <div className="row" style={{ alignItems: 'flex-start' }}>
                    <div className="col" style={{ gap: 2, flex: 1 }}>
                      <strong>{L(s.title)}</strong>
                      <span className="muted small">{L(s.short)}</span>
                    </div>
                    <ChevronRight size={18} className="muted" style={{ marginTop: 4 }} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {nextIndex !== -1 ? (
          <Link className="btn primary" to={`/nid/${steps[nextIndex].id}`}>{t('continueStep', { n: num(nextIndex + 1) })}</Link>
        ) : (
          <div className="card soft"><strong>{t('allStepsDone')} 🎉</strong></div>
        )}
      </div>
    </>
  )
}
