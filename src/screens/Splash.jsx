import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store.jsx'
import { Logo } from '../ui.jsx'

// Figma SB-0.0 · Splash
export default function Splash() {
  const nav = useNavigate()
  const { onboarded, t } = useStore()
  useEffect(() => {
    const id = setTimeout(() => nav(onboarded ? '/home' : '/onboarding', { replace: true }), 1600)
    return () => clearTimeout(id)
  }, [nav, onboarded])
  return (
    <div className="splash" onClick={() => nav(onboarded ? '/home' : '/onboarding', { replace: true })}>
      <span style={{ height: 24 }} />
      <div className="brand">
        <Logo variant="white" size={104} />
        <div className="words">
          <span className="word">Seba</span>
          <span className="word-bn">সেবা</span>
        </div>
        <p className="tag">{t('appTagline')}</p>
      </div>
      <div className="foot">
        <div className="load-dots" aria-hidden="true"><span /><span /><span /></div>
        <p>{t('notOfficial')}</p>
      </div>
    </div>
  )
}
