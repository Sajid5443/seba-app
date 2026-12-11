import { Link } from 'react-router-dom'
import { Building2, Check, MapPin, ChevronRight, ArrowRight } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, Note } from '../ui.jsx'
import { citizenshipGuide } from '../data/nid.js'

// Figma SB-4.1 · Where to get – Nagorikotto Sonod
export default function Citizenship() {
  const { t, L, num, area } = useStore()
  return (
    <>
      <TopBar title={t('whereTitle')} />
      <div className="page">
        <div className="col" style={{ gap: 6 }}>
          <span className="chip amber" style={{ alignSelf: 'flex-start', fontSize: '0.75em' }}>{t('hardestChip')}</span>
          <h1 style={{ fontSize: '1.625em', fontWeight: 700, lineHeight: 1.25 }}>{t('citizenTitle')}</h1>
          <p className="muted" style={{ fontSize: '0.9375em' }}><span className="bn">নাগরিকত্ব সনদ</span> · <span className="en">Citizenship certificate</span></p>
        </div>
        <div className="card col" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 14 }}>
            <span className="ico"><Building2 size={22} /></span>
            <div className="col" style={{ gap: 0 }}>
              <span className="sub" style={{ fontWeight: 600 }}>{t('whoGives')}</span>
              <strong>{t('wardOfficeZone')}</strong>
            </div>
          </div>
          <p className="muted" style={{ fontSize: '0.875em', lineHeight: 1.5 }}>{t('whoGivesText')}</p>
          <p className="muted" style={{ fontSize: '0.875em', lineHeight: 1.5 }}>{t('outsideDhaka')}</p>
        </div>
        <div className="card col" style={{ gap: 10 }}>
          <h2 className="h3">{t('whatBring')}</h2>
          <ul className="tick-list">{L(citizenshipGuide.bring).map((x) => <li key={x}><Check size={18} />{x}</li>)}</ul>
        </div>
        <div className="card col" style={{ gap: 14 }}>
          <h2 className="h3">{t('howWorks')}</h2>
          <ol className="num-list">{L(citizenshipGuide.how).map((x, k) => <li key={x}><span className="n">{num(k + 1)}</span><span>{x}</span></li>)}</ol>
        </div>
        <Note soft>{t('councillorNote')}</Note>
        <Link to="/area" className="card green row" style={{ textDecoration: 'none', padding: '18px 20px' }}>
          <MapPin size={22} />
          <span className="col" style={{ gap: 0, flex: 1 }}>
            <strong>{t('dontKnowWard')}</strong>
            <span style={{ color: 'var(--line)', fontSize: '0.8125em' }}>{t('findFromArea')}</span>
          </span>
          <ChevronRight size={20} />
        </Link>
        <Link className="btn primary" to={area ? `/ward/${area}` : '/area'}>{area ? t('seeMyWard') : t('findMyWard')} <ArrowRight size={18} /></Link>
      </div>
    </>
  )
}
