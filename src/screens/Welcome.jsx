import { useNavigate } from 'react-router-dom'
import { useStore } from '../store.jsx'

export default function Welcome() {
  const nav = useNavigate()
  const { t, name, lang, set } = useStore()
  const langs = [
    ['bn', 'বাংলা', 'Bangla'],
    ['en', 'English', 'ইংরেজি'],
  ]
  return (
    <form
      className="page"
      style={{ paddingTop: 24 }}
      onSubmit={(e) => { e.preventDefault(); set({ onboarded: true, name: name.trim() }); nav('/home', { replace: true }) }}
    >
      <div className="logo sm">স</div>
      <h1 className="h1">{t('letsStart')}</h1>
      <label className="col">
        <span className="h3">{t('whatName')}</span>
        <input className="input" value={name} maxLength={40} autoComplete="given-name"
          placeholder={t('namePh')} onChange={(e) => set({ name: e.target.value })} />
      </label>
      <div className="col">
        <span className="h3">{t('chooseLang')}</span>
        {langs.map(([code, label, sub]) => (
          <button type="button" key={code} className={`lang-opt ${lang === code ? 'on' : ''}`} onClick={() => set({ lang: code })} aria-pressed={lang === code}>
            <span className="radio" />
            <span className="col" style={{ gap: 0 }}>
              <strong>{label}</strong>
              <span className="muted small">{sub}</span>
            </span>
          </button>
        ))}
        <p className="muted small">{t('langNote')}</p>
      </div>
      <span className="spacer" />
      <button className="btn primary" type="submit">{t('continue')}</button>
    </form>
  )
}
