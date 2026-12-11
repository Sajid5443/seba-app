import { Link, useNavigate } from 'react-router-dom'
import { Search as SearchIcon, IdCard, Baby, Plane, ListChecks, MapPin, FileBadge, Building2, AlertTriangle, ChevronRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { LangToggle } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'

export function useProgress() {
  const { steps: done, docs } = useStore()
  const doneSteps = steps.filter((s) => done[s.id]).length
  const nextIndex = steps.findIndex((s) => !done[s.id])
  const required = documents.filter((d) => !d.optional)
  const readyDocs = required.filter((d) => docs[d.id]).length
  return { doneSteps, nextIndex, readyDocs, totalDocs: required.length }
}

export default function Home() {
  const nav = useNavigate()
  const { t, name, num, area } = useStore()
  const { doneSteps, nextIndex, readyDocs, totalDocs } = useProgress()
  const started = doneSteps > 0 || readyDocs > 0
  const pct = Math.round((doneSteps / steps.length) * 100)
  const current = nextIndex === -1 ? steps.length : nextIndex + 1

  return (
    <div className="page with-tabs" style={{ paddingTop: 16 }}>
      <div className="row">
        <div className="logo sm">স</div>
        <div className="col" style={{ gap: 0, flex: 1 }}>
          <strong>{name ? t('hello', { name }) : t('helloAnon')}</strong>
          <span className="muted small">{t('helpToday')}</span>
        </div>
        <LangToggle />
      </div>

      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get('q'); nav(`/search?q=${encodeURIComponent(q)}`) }}>
        <SearchIcon size={20} className="muted" />
        <input name="q" type="search" placeholder={t('searchPh')} aria-label={t('searchPh')} onFocus={() => nav('/search')} />
      </form>

      <Link to={nextIndex === -1 ? '/nid' : `/nid/${steps[nextIndex].id}`} className="card green" style={{ textDecoration: 'none' }}>
        <div className="col">
          <span className="eyebrow">{t('yourProgress')}</span>
          <div className="row">
            <strong className="h2" style={{ flex: 1 }}>{nextIndex === -1 ? t('allStepsDone') : t('stepOf', { a: num(current), b: num(steps.length) })}</strong>
            <span className="h2">{num(pct)}%</span>
          </div>
          <div className="progress"><div style={{ width: `${pct}%` }} /></div>
          <span className="small" style={{ opacity: 0.9 }}>{t('papersReady', { a: num(readyDocs), b: num(totalDocs) })}</span>
          <span className="btn white small" style={{ marginTop: 6, alignSelf: 'flex-start' }}>
            {started ? t('continueWhere') : t('startNid')} <ChevronRight size={16} />
          </span>
        </div>
      </Link>

      <h2 className="section-title">{t('services')}</h2>
      <div className="grid2">
        <Link to="/nid" className="tile">
          <span className="ico"><IdCard size={22} /></span>
          <strong>{t('nidApp')}</strong>
          <span className="muted small">{t('nidSub')}</span>
        </Link>
        <Link to="/soon/birth" className="tile disabled">
          <span className="ico grey"><Baby size={22} /></span>
          <strong>{t('birthCert')}</strong>
          <span className="chip grey" style={{ alignSelf: 'flex-start' }}>{t('comingSoon')}</span>
        </Link>
        <Link to="/soon/passport" className="tile disabled">
          <span className="ico grey"><Plane size={22} /></span>
          <strong>{t('passport')}</strong>
          <span className="chip grey" style={{ alignSelf: 'flex-start' }}>{t('comingSoon')}</span>
        </Link>
      </div>

      <h2 className="section-title">{t('quickHelp')}</h2>
      <div className="list">
        <Link className="list-item" to="/checklist"><span className="ico sm"><ListChecks size={18} /></span><span style={{ flex: 1 }}>{t('qhChecklist')}</span><ChevronRight size={18} className="muted" /></Link>
        <Link className="list-item" to="/offices"><span className="ico sm"><MapPin size={18} /></span><span style={{ flex: 1 }}>{t('qhOffice')}</span><ChevronRight size={18} className="muted" /></Link>
        <Link className="list-item" to="/citizenship"><span className="ico sm"><FileBadge size={18} /></span><span style={{ flex: 1 }}>{t('qhCitizen')}</span><ChevronRight size={18} className="muted" /></Link>
        <Link className="list-item" to={area ? `/ward/${area}` : '/area'}><span className="ico sm"><Building2 size={18} /></span><span style={{ flex: 1 }}>{t('qhWard')}</span><ChevronRight size={18} className="muted" /></Link>
      </div>

      <div className="card amber note">
        <AlertTriangle size={18} />
        <div className="col" style={{ gap: 4 }}>
          <strong>{t('hardestTitle')}</strong>
          <span>{t('hardestText')}</span>
          <Link to="/citizenship" style={{ color: 'var(--amber-ink)', fontWeight: 700 }}>{t('seeWhere')} →</Link>
        </div>
      </div>
    </div>
  )
}
