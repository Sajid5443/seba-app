import { useNavigate } from 'react-router-dom'
import { ArrowRight, Check, User } from 'lucide-react'
import { useStore } from '../store.jsx'
import { Logo } from '../ui.jsx'

// Figma SB-0.4 · Welcome – Name & Language
export default function Welcome() {
  const nav = useNavigate()
  const { t, o, name, lang, set } = useStore()
  const langs = [
    ['bn', 'বাংলা', 'Bangla'],
    ['en', 'English', 'ইংরেজি'],
  ]
  return (
    <form
      className="page"
      style={{ paddingTop: 56, gap: 22, minHeight: '100dvh' }}
      onSubmit={(e) => { e.preventDefault(); set({ onboarded: true, name: name.trim() }); nav('/home', { replace: true }) }}
    >
      <div className="lockup">
        <Logo size={48} />
        <div className="col" style={{ gap: 0 }}><span className="word">Seba</span><span className="word-bn">সেবা</span></div>
      </div>
      <div className="col" style={{ gap: 6 }}>
        <h1 className="h1">{t('letsStart')}</h1>
        <p className="muted" style={{ fontSize: '1.0625em' }}>{o('letsStart')}</p>
      </div>
      <label className="col">
        <span className="field-label">{t('whatName')}</span>
        <span className="input-wrap">
          <User size={20} />
          <input value={name} maxLength={40} autoComplete="given-name" placeholder={t('namePh')} onChange={(e) => set({ name: e.target.value })} />
        </span>
      </label>
      <div className="col" style={{ gap: 10 }}>
        <span className="field-label"><span className="en">Choose your language</span> · <span className="bn">ভাষা বেছে নিন</span></span>
        <div className="lang-cards">
          {langs.map(([code, label, sub]) => (
            <button type="button" key={code} className={`lang-card ${lang === code ? 'on' : ''}`} onClick={() => set({ lang: code })} aria-pressed={lang === code}>
              <span className={`big ${code}`}>{label}{lang === code && <span className="tick"><Check size={14} strokeWidth={3} /></span>}</span>
              <span className={`sub ${code === 'bn' ? 'en' : 'bn'}`}>{sub}</span>
            </button>
          ))}
        </div>
        <p className="sub" style={{ lineHeight: 1.5 }}>{t('langNote')}</p>
      </div>
      <span className="spacer" />
      <button className="btn primary" type="submit">{t('continue')} <ArrowRight size={18} /></button>
      <p className="tiny muted" style={{ textAlign: 'center' }}>{t('notOfficial')}</p>
    </form>
  )
}
