import { Link } from 'react-router-dom'
import { Building2, Info } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, ConfirmNote } from '../ui.jsx'
import { citizenshipGuide } from '../data/nid.js'

export default function Citizenship() {
  const { t, L, area, lang } = useStore()
  return (
    <>
      <TopBar title={t('whereTitle')} />
      <div className="page">
        <div className="col">
          <span className="chip amber" style={{ alignSelf: 'flex-start' }}>{t('hardestChip')}</span>
          <h1 className="h1">{t('citizenTitle')}</h1>
          {lang === 'bn' ? <p className="muted">Citizenship certificate</p> : <p className="muted">নাগরিকত্ব সনদ</p>}
        </div>
        <div className="card col">
          <div className="row"><span className="ico"><Building2 size={22} /></span><h2 className="h3">{t('whoGives')}</h2></div>
          <p>{t('whoGivesText')}</p>
          <p className="muted small">{t('outsideDhaka')}</p>
        </div>
        <div className="card col">
          <h2 className="h3">{t('whatBring')}</h2>
          <ul className="clean">{L(citizenshipGuide.bring).map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div className="card col">
          <h2 className="h3">{t('howWorks')}</h2>
          <ol className="clean">{L(citizenshipGuide.how).map((x) => <li key={x}>{x}</li>)}</ol>
        </div>
        <div className="card soft note"><Info size={18} color="var(--green)" /><span>{t('councillorNote')}</span></div>
        <ConfirmNote />
        <Link className="btn primary" to={area ? `/ward/${area}` : '/area'}>{area ? t('seeMyWard') : t('findMyWard')}</Link>
      </div>
    </>
  )
}
