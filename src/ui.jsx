import { NavLink, useNavigate } from 'react-router-dom'
import { ArrowLeft, Home, ListChecks, MapPin, Settings, Info, Phone, Navigation } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from './store.jsx'
import { mapsLink, telLink } from './lib.js'

export function TopBar({ title, back = true, right }) {
  const nav = useNavigate()
  const { t } = useStore()
  return (
    <header className="topbar">
      {back && (
        <button className="icon-btn" aria-label={t('back')} onClick={() => (window.history.length > 1 ? nav(-1) : nav('/home'))}>
          <ArrowLeft size={22} />
        </button>
      )}
      <h1>{title}</h1>
      {right}
    </header>
  )
}

export function TabBar() {
  const { t } = useStore()
  const tabs = [
    ['/home', Home, t('tabHome')],
    ['/checklist', ListChecks, t('tabChecklist')],
    ['/offices', MapPin, t('tabOffices')],
    ['/settings', Settings, t('tabSettings')],
  ]
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map(([to, Icon, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="pill"><Icon size={22} /></span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export function LangToggle() {
  const { lang, set } = useStore()
  return (
    <button
      className="chip"
      style={{ border: 'none', cursor: 'pointer', padding: '8px 12px', fontSize: '0.8em' }}
      onClick={() => set({ lang: lang === 'bn' ? 'en' : 'bn' })}
      aria-label="Switch language / ভাষা বদলান"
    >
      {lang === 'bn' ? 'EN' : 'বাংলা'}
    </button>
  )
}

export function ConfirmNote() {
  const { t } = useStore()
  return (
    <div className="card amber note">
      <Info size={18} />
      <span>{t('confirmNote')}</span>
    </div>
  )
}

export function CallMap({ phone, query }) {
  const { t } = useStore()
  return (
    <div className="actions">
      {phone ? (
        <a className="btn secondary small" style={{ width: '100%' }} href={telLink(phone)}><Phone size={16} />{t('call')}</a>
      ) : <span />}
      {query && (
        <a className="btn secondary small" style={{ width: '100%' }} href={mapsLink(query)} target="_blank" rel="noreferrer">
          <Navigation size={16} />{t('directions')}
        </a>
      )}
    </div>
  )
}

export function Toast({ text, onDone }) {
  useEffect(() => {
    const id = setTimeout(onDone, 2200)
    return () => clearTimeout(id)
  }, [text, onDone])
  return <div className="toast" role="status">{text}</div>
}

export function useToast() {
  const [text, setText] = useState(null)
  const el = text ? <Toast text={text} onDone={() => setText(null)} /> : null
  return [el, setText]
}
