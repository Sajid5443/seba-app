import { Link, useNavigate } from 'react-router-dom'
import { Search as SearchIcon, IdCard, Baby, BookUser, ListChecks, MapPin, FileText, Building2, AlertTriangle, ChevronRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { LangToggle, SectionHead, Note } from '../ui.jsx'
import { steps, documents } from '../data/nid.js'

export function useProgress() {
  const { steps: done, docs } = useStore()
  const doneSteps = steps.filter((s) => done[s.id]).length
  const nextIndex = steps.findIndex((s) => !done[s.id])
  const required = documents.filter((d) => !d.optional)
  const readyDocs = required.filter((d) => docs[d.id]).length
  return { doneSteps, nextIndex, readyDocs, totalDocs: required.length, citizenMissing: !docs.citizen }
}

// Figma SB-1.1 · Home
export default function Home() {
  const nav = useNavigate()
  const { t, o, other, L, name, num, area } = useStore()
  const { doneSteps, nextIndex, readyDocs, totalDocs, citizenMissing } = useProgress()
  const started = doneSteps > 0 || readyDocs > 0
  const pct = Math.round((doneSteps / steps.length) * 100)
  const allDone = nextIndex === -1
  const current = allDone ? steps.length : nextIndex + 1

  const quick = [
    ['/checklist', ListChecks, 'qhChecklist'],
    ['/offices', MapPin, 'qhOffice'],
    ['/citizenship', FileText, 'qhCitizen'],
    [area ? `/ward/${area}` : '/area', Building2, 'qhWard'],
  ]

  return (
    <div className="page with-tabs" style={{ paddingTop: 24, gap: 22 }}>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="col" style={{ gap: 2, flex: 1 }}>
          <strong style={{ fontSize: '1.5em', lineHeight: 1.4 }}>{name ? t('hello', { name }) : t('helloAnon')}</strong>
          <span className="sub" style={{ fontSize: '0.875em' }}>{t('helpToday')}<br /><span className={other}>{o('helpToday')}</span></span>
        </div>
        <LangToggle />
      </div>

      <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get('q'); nav(`/search?q=${encodeURIComponent(q)}`) }}>
        <SearchIcon size={20} />
        <input name="q" type="search" placeholder={t('searchPh')} aria-label={t('searchPh')} onFocus={() => nav('/search')} />
      </form>

      <Link to={allDone ? '/nid' : `/nid/${steps[nextIndex].id}`} className="card green col" style={{ textDecoration: 'none', gap: 12 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="eyebrow">{t('yourProgress')}</span>
          <span className="chip amber" style={{ fontSize: '0.75em' }}>{allDone ? t('allStepsDone') : t('stepOf', { a: num(current), b: num(steps.length) })}</span>
        </div>
        <strong style={{ fontSize: '1.25em', lineHeight: 1.4 }}>{allDone ? t('allStepsDone') : L(steps[nextIndex].title)}</strong>
        <span style={{ color: 'var(--line)', fontSize: '0.875em', lineHeight: 1.5 }}>
          {t('papersReady', { a: num(readyDocs), b: num(totalDocs) })}{other === 'en' ? '।' : '.'}{citizenMissing ? ' ' + t('citizenMissing') : ''}
        </span>
        <div className="progress"><div style={{ width: `${Math.max(pct, 4)}%` }} /></div>
        <span className="row" style={{ gap: 6, fontWeight: 600, fontSize: '0.9375em' }}>
          {started ? t('continueWhere') : t('startNid')} <ChevronRight size={18} />
        </span>
      </Link>

      <SectionHead k="services" />
      <Link to="/nid" className="service">
        <span className="ico"><IdCard size={24} /></span>
        <span className="col" style={{ gap: 2, flex: 1 }}>
          <strong>{t('nidApp')}</strong>
          <span className="sub">{o('nidApp')} · {t('nidSub')}</span>
        </span>
        <ChevronRight size={20} color="var(--green)" />
      </Link>
      <Link to="/soon/birth" className="service soon">
        <span className="ico amber"><Baby size={24} /></span>
        <span className="col" style={{ gap: 2, flex: 1 }}><strong>{t('birthCert')}</strong><span className="sub">{o('birthCert')}</span></span>
        <span className="chip grey">{t('comingSoon')}</span>
      </Link>
      <Link to="/soon/passport" className="service soon">
        <span className="ico line"><BookUser size={24} /></span>
        <span className="col" style={{ gap: 2, flex: 1 }}><strong>{t('passport')}</strong><span className="sub">{o('passport')}</span></span>
        <span className="chip grey">{t('comingSoon')}</span>
      </Link>

      <SectionHead k="quickHelp" />
      <div className="grid2">
        {quick.map(([to, Icon, k]) => (
          <Link key={k} to={to} className="tile">
            <span className="ico sm"><Icon size={20} /></span>
            <strong>{t(k)}</strong>
            <span className="sub">{o(k)}</span>
          </Link>
        ))}
      </div>

      <div className="card amber col" style={{ gap: 10 }}>
        <div className="row amber-text" style={{ gap: 8 }}>
          <AlertTriangle size={18} />
          <strong style={{ fontSize: '0.875em' }}>{t('hardestTitle')}</strong>
        </div>
        <p style={{ fontSize: '0.875em', lineHeight: 1.5 }}>{t('hardestText')}</p>
        <Link to="/citizenship" className="link-row">{t('seeWhere')} <ChevronRight size={16} /></Link>
      </div>

      <Note soft>{t('sebaExplains')}</Note>
    </div>
  )
}
