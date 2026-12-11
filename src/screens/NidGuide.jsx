import { Link } from 'react-router-dom'
import { Check, ChevronRight, ExternalLink, ListChecks, FileText, Building2, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, Note } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'
import { useProgress } from './Home.jsx'

// Figma SB-2.1 · NID Guide – Steps
export default function NidGuide() {
  const { t, o, L, num, steps: done } = useStore()
  const { readyDocs, totalDocs } = useProgress()
  const nextIndex = steps.findIndex((s) => !done[s.id])
  const required = documents.filter((d) => !d.optional).length
  return (
    <>
      <TopBar title={t('nidGuide')} />
      <div className="page">
        <div className="card soft col" style={{ borderRadius: 22, padding: 20 }}>
          <span className="chip white" style={{ alignSelf: 'flex-start' }}>{t('newVoter')} · {o('newVoter')}</span>
          <h2 style={{ fontSize: '1.375em', fontWeight: 700, lineHeight: 1.25 }}>{t('howToApply')}</h2>
          <span className="muted" style={{ fontSize: '0.9375em' }}>{o('howToApply')}</span>
          <div className="row" style={{ gap: 16, paddingTop: 6, flexWrap: 'wrap', color: 'var(--green)', fontWeight: 600, fontSize: '0.8125em' }}>
            <span className="row" style={{ gap: 6 }}><ListChecks size={16} />{t('nSteps', { n: num(steps.length) })}</span>
            <span className="row" style={{ gap: 6 }}><FileText size={16} />{t('nPapers', { n: num(required) })}</span>
            <span className="row" style={{ gap: 6 }}><Building2 size={16} />{t('oneVisit')}</span>
          </div>
        </div>

        <div className="steps">
          {steps.map((s, i) => {
            const isDone = !!done[s.id]
            const isNow = i === nextIndex
            const last = i === steps.length - 1
            return (
              <Link key={s.id} to={`/nid/${s.id}`} className="step-row">
                <div className="step-rail">
                  <span className={`step-dot ${isDone ? 'done' : isNow ? 'now' : ''}`}>{isDone ? <Check size={18} strokeWidth={3} /> : num(i + 1)}</span>
                  {!last && <span className={`step-line ${isDone ? 'done' : ''}`} />}
                </div>
                <div className={`step-card ${isNow ? 'now' : ''}`}>
                  <div className="row" style={{ gap: 8 }}>
                    <span className="step-no">{t('step', { n: num(i + 1) })}</span>
                    {isDone && <span className="chip">{t('done')}</span>}
                    {isNow && <span className="chip amber">{t('youAreHere')}</span>}
                  </div>
                  <strong>{L(s.title)}</strong>
                  <p>{L(s.short)}</p>
                  {s.link && i === 1 && <span className="link-row">{t('openSite')} <ExternalLink size={16} /></span>}
                  {s.toChecklist && <span className="link-row">{t('openChecklistN', { a: num(readyDocs), b: num(totalDocs) })} <ChevronRight size={16} /></span>}
                </div>
              </Link>
            )
          })}
        </div>

        <Note>{t('stepsChecked')}</Note>

        {nextIndex !== -1 ? (
          <Link className="btn primary" to={`/nid/${steps[nextIndex].id}`}>{t('continueStep', { n: num(nextIndex + 1) })} <ArrowRight size={18} /></Link>
        ) : (
          <Link className="btn primary" to="/nid/done">{t('allStepsDone')} <ArrowRight size={18} /></Link>
        )}
      </div>
    </>
  )
}
