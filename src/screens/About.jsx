import { useStore } from '../store.jsx'
import { TopBar } from '../ui.jsx'

export default function About() {
  const { t } = useStore()
  return (
    <>
      <TopBar title={t('aboutSeba')} />
      <div className="page">
        <div className="row"><div className="logo sm">স</div><strong className="h2">সেবা · Seba</strong></div>
        <p>{t('aboutText')}</p>
        <div className="card amber small">{t('disclaimer')}</div>
        <p className="muted small">{t('offlineNote')}</p>
        <p className="muted tiny">v1.0 · {t('lastChecked')}</p>
      </div>
    </>
  )
}
