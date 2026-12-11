import { Link } from 'react-router-dom'
import { Check, ListChecks, Building2, Clock, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { getWard, electionOfficesForWard } from '../lib.js'
import { useProgress } from './Home.jsx'

// Figma SB-2.3 · All set – Ready to submit
export default function AllSet() {
  const { t, o, L, num, area } = useStore()
  const { readyDocs, totalDocs } = useProgress()
  const ward = area ? getWard(area) : null
  const office = ward ? electionOfficesForWard(ward)[0] : null
  return (
    <div className="page" style={{ textAlign: 'center', minHeight: '100dvh', gap: 16 }}>
      <div className="success-ring"><div><Check size={44} strokeWidth={2.5} /></div></div>
      <h1 style={{ fontSize: '1.875em', fontWeight: 700, marginTop: 8 }}>{t('allReady')}</h1>
      <p className="muted" style={{ fontSize: '1.0625em' }}>{o('allReady')}</p>
      <p className="muted" style={{ lineHeight: 1.6 }}>{t('allReadyText')}</p>
      <div className="card col" style={{ textAlign: 'left', gap: 12, fontWeight: 500, fontSize: '0.9375em' }}>
        <span className="row" style={{ gap: 12 }}><ListChecks size={20} color="var(--green)" />{t('papersReady', { a: num(readyDocs), b: num(totalDocs) })}</span>
        <span className="row" style={{ gap: 12 }}><Building2 size={20} color="var(--green)" />{office ? L(office.name) : t('thanaElectionOffice')}</span>
        <span className="row" style={{ gap: 12 }}><Clock size={20} color="var(--green)" />{t('goEarly')}</span>
      </div>
      <span className="spacer" />
      <Link className="btn primary" to={area ? `/ward/${area}` : '/offices'}>{t('findElection')} <ArrowRight size={18} /></Link>
      <Link className="btn secondary" to="/home">{t('backHome')}</Link>
    </div>
  )
}
