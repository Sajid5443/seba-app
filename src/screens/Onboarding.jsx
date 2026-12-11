import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileCheck2, ListChecks, MapPinned } from 'lucide-react'
import { useStore } from '../store.jsx'
import { LangToggle } from '../ui.jsx'

const slides = [
  { icon: FileCheck2, title: 'ob1Title', text: 'ob1Text' },
  { icon: ListChecks, title: 'ob2Title', text: 'ob2Text' },
  { icon: MapPinned, title: 'ob3Title', text: 'ob3Text' },
]

export default function Onboarding() {
  const [i, setI] = useState(0)
  const nav = useNavigate()
  const { t, num } = useStore()
  const s = slides[i]
  const Icon = s.icon
  const last = i === slides.length - 1
  return (
    <div className="page" style={{ paddingTop: 16 }}>
      <div className="row">
        <span className="muted small">{t('ofN', { a: num(i + 1), b: num(slides.length) })}</span>
        <span className="spacer" />
        <LangToggle />
        <button className="btn ghost small" onClick={() => nav('/welcome')}>{t('skip')}</button>
      </div>
      <div className="illus" aria-hidden="true">
        <div style={{ width: 150, height: 150, borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center' }}>
          <Icon size={72} strokeWidth={1.6} />
        </div>
      </div>
      <div className="col" style={{ gap: 10, marginTop: 8 }}>
        <h2 className="h1">{t(s.title)}</h2>
        <p className="muted">{t(s.text)}</p>
      </div>
      <span className="spacer" />
      <div className="dots" aria-hidden="true">{slides.map((_, k) => <span key={k} className={k === i ? 'on' : ''} />)}</div>
      <button className="btn primary" onClick={() => (last ? nav('/welcome') : setI(i + 1))}>
        {last ? t('getStarted') : t('next')}
      </button>
    </div>
  )
}
