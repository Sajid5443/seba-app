import { Link } from 'react-router-dom'
import { Pencil, Type, MapPin, Info, BookOpen, Flag, RotateCcw, ChevronRight, Languages, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../store.jsx'
import { TopBar, useToast } from '../ui.jsx'
import { getWard, wardLabel } from '../lib.js'

const REPORT_URL = 'https://github.com/Sajid5443/seba-app/issues/new'

export default function Settings() {
  const { t, name, set, lang, textSize, area, num, resetProgress } = useStore()
  const [editing, setEditing] = useState(false)
  const [toast, showToast] = useToast()
  const ward = area ? getWard(area) : null
  const report = `${REPORT_URL}?title=${encodeURIComponent('Wrong information')}&body=${encodeURIComponent('Page / ward:\nWhat is wrong:\nCorrect information (and source):\n')}`

  return (
    <>
      <TopBar title={t('settings')} back={false} />
      <div className="page with-tabs">
        <div className="card row">
          <div className="logo sm" style={{ background: 'var(--green)', color: '#fff' }}>{(name || 'স').slice(0, 1).toUpperCase()}</div>
          {editing ? (
            <form className="row" style={{ flex: 1 }} onSubmit={(e) => { e.preventDefault(); setEditing(false) }}>
              <input className="input" autoFocus value={name} maxLength={40} onChange={(e) => set({ name: e.target.value })} aria-label={t('editName')} />
              <button className="btn primary small" type="submit">OK</button>
            </form>
          ) : (
            <>
              <div className="col" style={{ gap: 0, flex: 1 }}><strong>{name || t('helloAnon')}</strong></div>
              <button className="icon-btn" aria-label={t('editName')} onClick={() => setEditing(true)}><Pencil size={18} /></button>
            </>
          )}
        </div>

        <span className="eyebrow">{t('app')}</span>
        <div className="card col">
          <div className="row"><span className="ico sm"><Languages size={18} /></span><strong style={{ flex: 1 }}>{t('language')}</strong></div>
          <div className="seg">
            <button className={lang === 'bn' ? 'on' : ''} onClick={() => set({ lang: 'bn' })}>বাংলা</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => set({ lang: 'en' })}>English</button>
          </div>
        </div>
        <div className="card col">
          <div className="row"><span className="ico sm"><Type size={18} /></span><strong style={{ flex: 1 }}>{t('textSize')}</strong></div>
          <div className="seg">
            <button className={textSize === 'normal' ? 'on' : ''} onClick={() => set({ textSize: 'normal' })}>{t('normal')}</button>
            <button className={textSize === 'large' ? 'on' : ''} onClick={() => set({ textSize: 'large' })} style={{ fontSize: '1.15em' }}>{t('large')}</button>
          </div>
        </div>
        <div className="list">
          <Link className="list-item" to="/area"><span className="ico sm"><MapPin size={18} /></span>
            <span className="col" style={{ gap: 0, flex: 1 }}><strong>{t('myArea')}</strong><span className="muted small">{ward ? wardLabel(ward, lang, num) : t('notSet')}</span></span>
            <ChevronRight size={18} className="muted" /></Link>
          <button className="list-item" onClick={() => { if (window.confirm(t('resetConfirm'))) { resetProgress(); showToast('✓') } }}>
            <span className="ico sm amber"><RotateCcw size={18} /></span><strong style={{ flex: 1 }}>{t('resetProgress')}</strong></button>
        </div>

        <span className="eyebrow">{t('about')}</span>
        <div className="list">
          <Link className="list-item" to="/settings/about"><span className="ico sm"><Info size={18} /></span><strong style={{ flex: 1 }}>{t('aboutSeba')}</strong><ChevronRight size={18} className="muted" /></Link>
          <Link className="list-item" to="/settings/sources"><span className="ico sm"><BookOpen size={18} /></span><strong style={{ flex: 1 }}>{t('sources')}</strong><ChevronRight size={18} className="muted" /></Link>
          <a className="list-item" href={report} target="_blank" rel="noreferrer"><span className="ico sm"><Flag size={18} /></span><strong style={{ flex: 1 }}>{t('report')}</strong><ChevronRight size={18} className="muted" /></a>
        </div>
        <div className="card soft note"><WifiOff size={18} color="var(--green)" /><span>{t('offlineNote')}</span></div>
        <p className="muted tiny" style={{ textAlign: 'center' }}>{t('disclaimer')}</p>
      </div>
      {toast}
    </>
  )
}
