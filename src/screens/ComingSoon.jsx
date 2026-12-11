import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Baby, Plane, ExternalLink, Bell } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'

const services = {
  birth: { icon: Baby, title: 'birthSoonTitle', name: 'birthCert', url: 'https://bdris.gov.bd/' },
  passport: { icon: Plane, title: 'passportSoonTitle', name: 'passport', url: 'https://www.epassport.gov.bd/' },
}

export default function ComingSoon() {
  const { service } = useParams()
  const { t } = useStore()
  const [notified, setNotified] = useState(false)
  const s = services[service]
  if (!s) return <Navigate to="/home" replace />
  const Icon = s.icon
  return (
    <>
      <TopBar title={t(s.name)} />
      <div className="page" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div className="illus" style={{ width: '100%', height: 220 }}><Icon size={80} strokeWidth={1.5} /></div>
        <span className="chip grey">{t('comingSoon')}</span>
        <h1 className="h2">{t(s.title)}</h1>
        <p className="muted">{t('soonText')}</p>
        <a className="btn secondary" href={s.url} target="_blank" rel="noreferrer">{t('openOfficial')} <ExternalLink size={16} /></a>
        {notified ? <p className="muted small">{t('notifyOn')}</p> : (
          <button className="btn ghost" onClick={() => setNotified(true)}><Bell size={16} />{t('notifyMe')}</button>
        )}
      </div>
    </>
  )
}
