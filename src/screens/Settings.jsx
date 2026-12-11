import { Link } from 'react-router-dom'
import { Type, MapPin, Info, FileText, AlertTriangle, RotateCcw, ChevronRight, Globe, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store.jsx'
import { PageTitle, Note, useToast } from '../ui.jsx'
import { getWard, wardLabel } from '../lib.js'

const REPORT_URL = 'https://github.com/Sajid5443/seba-app/issues/new'

// Figma SB-5.1 · Settings
export default function Settings() {
  const { t, name, set, lang, textSize, area, num, resetProgress } = useStore()
  const [editing, setEditing] = useState(false)
  const [toast, showToast] = useToast()
  const ward = area ? getWard(area) : null
  const report = `${REPORT_URL}?title=${encodeURIComponent('Wrong information')}&body=${encodeURIComponent('Page / ward:\nWhat is wrong:\nCorrect information (and source):\n')}`
  const chev = <ChevronRight size={18} color="var(--ink)" />

  return (
    <>
      <PageTitle>{t('settings')}</PageTitle>
      <div className="page with-tabs" style={{ paddingTop: 12 }}>
        <div className="card row" style={{ gap: 14 }}>
          <span className="avatar">{(name || 'S').slice(0, 1).toUpperCase()}</span>
          {editing ? (
            <form className="row" style={{ flex: 1, gap: 8 }} onSubmit={(e) => { e.preventDefault(); setEditing(false) }}>
              <input className="input" autoFocus value={name} maxLength={40} onChange={(e) => set({ name: e.target.value })} aria-label={t('editName')} />
              <button className="btn primary small" type="submit">OK</button>
            </form>
          ) : (
            <button className="col" style={{ gap: 0, flex: 1, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: 0 }} onClick={() => setEditing(true)}>
              <strong style={{ fontSize: '1.0625em' }}>{name || t('helloAnon')}</strong>
              <span style={{ color: 'var(--green)', fontWeight: 600, fontSize: '0.8125em' }}>{t('editName')}</span>
            </button>
          )}
        </div>

        <span className="eyebrow" style={{ marginBottom: -8 }}>{t('app')}</span>
        <div className="set-list">
          <button className="set-row" onClick={() => set({ lang: lang === 'bn' ? 'en' : 'bn' })}>
            <Globe size={20} /><span style={{ flex: 1 }}>{t('language')}</span>
            <span className={`val ${lang}`}>{lang === 'bn' ? 'বাংলা' : 'English'}</span>{chev}
          </button>
          <button className="set-row" onClick={() => set({ textSize: textSize === 'large' ? 'normal' : 'large' })}>
            <Type size={20} /><span style={{ flex: 1 }}>{t('textSize')}</span>
            <span className="val">{textSize === 'large' ? t('large') : t('normal')}</span>{chev}
          </button>
          <Link className="set-row" to="/area">
            <MapPin size={20} /><span style={{ flex: 1 }}>{t('myArea')}</span>
            <span className="val">{ward ? wardLabel(ward, lang, num) : t('notSet')}</span>{chev}
          </Link>
          <button className="set-row" onClick={() => { if (window.confirm(t('resetConfirm'))) { resetProgress(); showToast('✓') } }}>
            <RotateCcw size={20} /><span style={{ flex: 1 }}>{t('resetProgress')}</span>{chev}
          </button>
        </div>

        <span className="eyebrow" style={{ marginBottom: -8 }}>{t('about')}</span>
        <div className="set-list">
          <Link className="set-row" to="/settings/about"><Info size={20} /><span style={{ flex: 1 }}>{t('aboutSeba')}</span>{chev}</Link>
          <Link className="set-row" to="/settings/sources"><FileText size={20} /><span style={{ flex: 1 }}>{t('sources')}</span>{chev}</Link>
          <a className="set-row" href={report} target="_blank" rel="noreferrer"><AlertTriangle size={20} /><span style={{ flex: 1 }}>{t('report')}</span>{chev}</a>
        </div>
        <Note>{t('disclaimer')}</Note>
        <div className="card soft note"><WifiOff size={20} /><span>{t('offlineNote')}</span></div>
      </div>
      {toast}
    </>
  )
}
