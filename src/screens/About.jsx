import { useStore } from '../store.jsx'
import { TopBar, Logo, Note } from '../ui.jsx'

export default function About() {
  const { t } = useStore()
  return (
    <>
      <TopBar title={t('aboutSeba')} />
      <div className="page">
        <div className="lockup">
          <Logo size={48} />
          <div className="col" style={{ gap: 0 }}><span className="word">Seba</span><span className="word-bn">সেবা</span></div>
        </div>
        <p style={{ lineHeight: 1.6 }}>{t('aboutText')}</p>
        <Note warn>{t('disclaimer')}</Note>
        <Note soft>{t('offlineNote')}</Note>
        <p className="muted tiny">v1.1 · {t('lastChecked')}</p>
      </div>
    </>
  )
}
