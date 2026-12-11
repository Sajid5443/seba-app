import { ExternalLink } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, ConfirmNote } from '../ui.jsx'
import { sources } from '../data/sources.js'

export default function Sources() {
  const { t, L } = useStore()
  return (
    <>
      <TopBar title={t('sources')} />
      <div className="page">
        <span className="chip" style={{ alignSelf: 'flex-start' }}>{t('lastChecked')}</span>
        <div className="list">
          {sources.map((s) => (
            <a key={s.title.en} className="list-item" href={s.url} target="_blank" rel="noreferrer" style={{ alignItems: 'flex-start' }}>
              <span className="col" style={{ gap: 2, flex: 1 }}>
                <strong className="small">{L(s.title)}</strong>
                <span className="muted small">{L(s.used)}</span>
              </span>
              <ExternalLink size={16} className="muted" />
            </a>
          ))}
        </div>
        <ConfirmNote />
      </div>
    </>
  )
}
