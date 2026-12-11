import { NavLink, useNavigate } from 'react-router-dom'
import { ArrowLeft, Home, ListChecks, MapPin, Settings, Info, AlertTriangle, Phone, ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from './store.jsx'
import { mapsLink, telLink } from './lib.js'
import logoTile from './assets/logo-tile.svg'
import logoGreen from './assets/logo-green.svg'

// Figma "Logo/White tile" (splash) and "Logo/Green tile" (welcome, settings)
export function Logo({ variant = 'green', size = 48 }) {
  return <img src={variant === 'white' ? logoTile : logoGreen} width={size} height={size} alt="" style={{ display: 'block', flex: 'none' }} />
}

export function TopBar({ title, back = true, right }) {
  const nav = useNavigate()
  const { t } = useStore()
  return (
    <header className="topbar">
      {back && (
        <button className="back-btn" aria-label={t('back')} onClick={() => (window.history.length > 1 ? nav(-1) : nav('/home'))}>
          <ArrowLeft size={20} />
        </button>
      )}
      <h1>{title}</h1>
      {right}
    </header>
  )
}

// Big page title used on the tab screens (Offices, Settings)
export function PageTitle({ children, right }) {
  return (
    <div className="row" style={{ padding: '24px 24px 4px' }}>
      <h1 className="h1" style={{ flex: 1, fontSize: '1.625em' }}>{children}</h1>
      {right}
    </div>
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
          <Icon size={22} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

// Figma home header: segmented "বাং | EN" pill
export function LangToggle() {
  const { lang, set } = useStore()
  return (
    <div className="lang-pill" role="group" aria-label="Language / ভাষা">
      <button className={`bn ${lang === 'bn' ? 'on' : ''}`} aria-pressed={lang === 'bn'} onClick={() => set({ lang: 'bn' })}>বাং</button>
      <button className={`en ${lang === 'en' ? 'on' : ''}`} aria-pressed={lang === 'en'} onClick={() => set({ lang: 'en' })}>EN</button>
    </div>
  )
}

// Heading with the other-language subtitle under it
export function SectionHead({ k }) {
  const { t, o } = useStore()
  return (
    <div className="section-head">
      <strong>{t(k)}</strong>
      <span className="sub">{o(k)}</span>
    </div>
  )
}

export function Note({ children, warn, soft }) {
  const Icon = warn ? AlertTriangle : Info
  return (
    <div className={`card ${soft ? 'soft' : 'plain'} note ${warn ? 'warn' : ''}`}>
      <Icon size={20} />
      <span>{children}</span>
    </div>
  )
}

export function ConfirmNote() {
  const { t } = useStore()
  return <Note warn>{t('confirmNote')}</Note>
}

export function CallMap({ phone, query }) {
  const { t } = useStore()
  return (
    <div className="actions">
      {phone ? (
        <a className="btn secondary" href={telLink(phone)}>{t('call')} <Phone size={18} /></a>
      ) : <span />}
      {query ? (
        <a className="btn primary" href={mapsLink(query)} target="_blank" rel="noreferrer">
          {t('directions')} <ArrowRight size={18} />
        </a>
      ) : <span />}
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
