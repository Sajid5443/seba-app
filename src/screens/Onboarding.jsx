import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, IdCard, FileText, BookUser } from 'lucide-react'
import { useStore } from '../store.jsx'
import { LangToggle } from '../ui.jsx'
import mapGrid from '../assets/map-grid.svg'
import mapRoute from '../assets/map-route.svg'
import mapPin from '../assets/map-pin.svg'

// Figma SB-0.1 · Services illustration
function ServicesArt() {
  const { t } = useStore()
  const rows = [
    [IdCard, 'solid', 'nidApp', 'stepByStep', 0],
    [FileText, 'amber', 'birthCert', 'comingSoon', 24],
    [BookUser, 'line', 'passport', 'comingSoon', 48],
  ]
  return (
    <div className="ob-art" aria-hidden="true">
      {rows.map(([Icon, tone, title, sub, indent]) => (
        <div key={title} style={{ paddingLeft: indent }}>
          <div className="ob-svc">
            <span className={`ico ${tone}`}><Icon size={22} /></span>
            <span><strong>{t(title)}</strong><span className="s">{t(sub)}</span></span>
          </div>
        </div>
      ))}
    </div>
  )
}

// Figma SB-0.2 · Documents illustration
function DocsArt() {
  const { t, num } = useStore()
  const items = ['obBirth', 'obParents', 'obSsc']
  return (
    <div className="ob-art center" aria-hidden="true">
      <div className="ob-check">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <strong style={{ fontSize: '0.9375em' }}>{t('obDocs')}</strong>
          <span className="chip" style={{ color: 'var(--green-dark)', fontWeight: 700, fontSize: '0.75em' }}>{t('ofN', { a: num(3), b: num(4) })}</span>
        </div>
        <div className="progress dark"><div style={{ width: '75%' }} /></div>
        {items.map((k) => (
          <div key={k} className="item"><span className="cb"><Check size={14} strokeWidth={3} /></span>{t(k)}</div>
        ))}
        <div className="item">
          <span className="cb off" />
          <span><span style={{ display: 'block' }}>{t('qhCitizen')}</span><span className="tiny muted">{t('obGetFrom')}</span></span>
        </div>
      </div>
    </div>
  )
}

// Figma SB-0.3 · Offices illustration (map art exported from Figma)
function MapArt() {
  const { t } = useStore()
  return (
    <div className="ob-art ob-map" aria-hidden="true">
      <img src={mapGrid} alt="" />
      <img src={mapRoute} alt="" />
      <img className="pin" src={mapPin} alt="" />
      <div className="office">
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-dark)' }}>{t('yourOfficeCaps')}</span>
        <strong style={{ fontSize: 15 }}>{t('wardOffice')}</strong>
        <span className="muted" style={{ fontSize: 13 }}>{t('obWardThana')}</span>
      </div>
    </div>
  )
}

const slides = [
  { art: ServicesArt, title: 'ob1Title', text: 'ob1Text' },
  { art: DocsArt, title: 'ob2Title', text: 'ob2Text' },
  { art: MapArt, title: 'ob3Title', text: 'ob3Text' },
]

// Figma SB-0.1 – SB-0.3 · Onboarding
export default function Onboarding() {
  const [i, setI] = useState(0)
  const nav = useNavigate()
  const { t, num } = useStore()
  const s = slides[i]
  const Art = s.art
  const last = i === slides.length - 1
  return (
    <div className="ob">
      <div className="ob-top">
        <span className="count">{t('ofN', { a: num(i + 1), b: num(slides.length) })}</span>
        <span className="right">
          <LangToggle />
          {!last && <button className="skip" onClick={() => nav('/welcome')}>{t('skip')}</button>}
        </span>
      </div>
      <Art />
      <div className="ob-text">
        <h2 className="h1x">{t(s.title)}</h2>
        <p>{t(s.text)}</p>
      </div>
      <span className="spacer" />
      <div className="ob-bottom">
        <div className="dots" aria-hidden="true">{slides.map((_, k) => <span key={k} className={k === i ? 'on' : ''} />)}</div>
        <button className="btn primary" onClick={() => (last ? nav('/welcome') : setI(i + 1))}>
          {last ? t('getStarted') : t('next')} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
