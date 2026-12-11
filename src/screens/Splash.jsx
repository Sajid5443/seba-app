import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store.jsx'

export default function Splash() {
  const nav = useNavigate()
  const { onboarded, t } = useStore()
  useEffect(() => {
    const id = setTimeout(() => nav(onboarded ? '/home' : '/onboarding', { replace: true }), 1300)
    return () => clearTimeout(id)
  }, [nav, onboarded])
  return (
    <div className="splash" onClick={() => nav(onboarded ? '/home' : '/onboarding', { replace: true })}>
      <div className="logo">স</div>
      <div>
        <div className="h1" style={{ fontSize: '2.2em' }}>সেবা · Seba</div>
        <p style={{ opacity: 0.85 }}>{t('appTagline')}</p>
      </div>
      <p className="tiny" style={{ position: 'absolute', bottom: 32, opacity: 0.7 }}>{t('notOfficial')}</p>
    </div>
  )
}
