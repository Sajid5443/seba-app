import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Baby, BookUser, ExternalLink, Bell, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'

const services = {
  birth: { icon: Baby, title: 'birthSoonTitle', name: 'birthCert', url: 'https://bdris.gov.bd/', site: 'bdris.gov.bd' },
  passport: { icon: BookUser, title: 'passportSoonTitle', name: 'passport', url: 'https://www.epassport.gov.bd/', site: 'epassport.gov.bd' },
}

// Figma SB-5.2 · Coming soon
export default function ComingSoon() {
  const { service } = useParams()
  const { t, o } = useStore()
  const key = `notify:${service}`
  const [notified, setNotified] = useState(() => localStorage.getItem(key) === '1')
  const s = services[service]
  if (!s) return <Navigate to="/home" replace />
  const Icon = s.icon
  const toggle = () => { const v = !notified; setNotified(v); try { localStorage.setItem(key, v ? '1' : '0') } catch { /* private mode */ } }
  return (
    <>
      <TopBar title={t(s.name)} />
      <div className="page" style={{ textAlign: 'center', alignItems: 'center', gap: 16 }}>
        <span className="ico line" style={{ width: 120, height: 120, borderRadius: 32, marginTop: 32 }}><Icon size={52} strokeWidth={1.5} /></span>
        <span className="chip amber" style={{ fontSize: '0.75em' }}>{t('comingSoon')}</span>
        <h1 style={{ fontSize: '1.625em', fontWeight: 700, lineHeight: 1.3 }}>{t(s.title)}</h1>
        <p className="muted">{o(s.title)}</p>
        <p className="muted" style={{ lineHeight: 1.6 }}>{t('soonText')}</p>
        <div className="card row" style={{ width: '100%', textAlign: 'left', gap: 14 }}>
          <Bell size={20} color="var(--green)" />
          <span className="col" style={{ gap: 0, flex: 1 }}>
            <strong style={{ fontSize: '0.9375em' }}>{t('notifyMe')}</strong>
            <span className="sub">{notified ? t('notifyOn') : t('getNotified')}</span>
          </span>
          <button className={`switch ${notified ? 'on' : ''}`} role="switch" aria-checked={notified} aria-label={t('notifyMe')} onClick={toggle} />
        </div>
        <span className="spacer" />
        <a className="btn secondary" href={s.url} target="_blank" rel="noreferrer">{t('openSiteName', { s: s.site })} <ExternalLink size={18} /></a>
        <Link className="btn primary" to="/home">{t('backHome')} <ArrowRight size={18} /></Link>
      </div>
    </>
  )
}
