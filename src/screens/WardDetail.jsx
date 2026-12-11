import { Navigate, useParams } from 'react-router-dom'
import { Building2, MapPin, Phone, User, CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, ConfirmNote, CallMap, useToast } from '../ui.jsx'
import { getWard, electionOfficesForWard, zoneInfo, corpHotline, thanaName } from '../lib.js'
import { corpNames } from '../data/wards.js'

export default function WardDetail() {
  const { id } = useParams()
  const { t, L, lang, num, area, set } = useStore()
  const [toast, showToast] = useToast()
  const ward = getWard(id)
  if (!ward) return <Navigate to="/area" replace />
  const zone = zoneInfo(ward)
  const elections = electionOfficesForWard(ward)
  const thanas = ward.thanas.map((x) => thanaName(x, lang)).join(', ')
  const isMine = area === ward.id
  const corpName = corpNames[ward.corp][lang]

  return (
    <>
      <TopBar title={t('ward', { n: num(ward.n) })} />
      <div className="page">
        <div className="card green col">
          <span className="eyebrow">{corpName}</span>
          <strong className="h1">{t('ward', { n: num(ward.n) })}</strong>
          <span style={{ opacity: 0.9 }}>{ward.zone ? t('zone', { n: num(ward.zone) }) + ' · ' : ''}{t('thana')}: {thanas}</span>
          {isMine ? (
            <span className="chip" style={{ alignSelf: 'flex-start', background: '#fff' }}><CheckCircle2 size={14} />{t('yourArea')}</span>
          ) : (
            <button className="btn white small" style={{ alignSelf: 'flex-start' }} onClick={() => { set({ area: ward.id }); showToast(t('saved')) }}>{t('useThis')}</button>
          )}
        </div>

        <div className="card col">
          <h2 className="h3">{t('areasCovered')}</h2>
          {ward.areas ? <p>{L(ward.areas)}</p> : <p className="muted">{t('areasThanaOnly', { t: thanas })}</p>}
        </div>

        <h2 className="section-title">{t('wardOffice')}</h2>
        <div className="card col">
          <div className="row"><span className="ico"><Building2 size={22} /></span>
            <div className="col" style={{ gap: 0 }}><strong>{t('wardOffice')} · {t('ward', { n: num(ward.n) })}</strong><span className="muted small">{corpName}</span></div></div>
          {ward.secretary && (
            <>
              <div className="kv"><User size={16} /><span>{t('wardSecretary')}: <strong>{ward.secretary}</strong></span></div>
              <CallMap phone={ward.secretary} />
            </>
          )}
          <div className="col small">
            <strong>{t('whatHere')}</strong>
            <ul className="clean"><li>{t('here1')}</li><li>{t('here2')}</li><li>{t('here3')}</li></ul>
          </div>
        </div>

        {zone && (
          <div className="card col">
            <strong>{t('zoneOffice')} · {t('zone', { n: num(ward.zone) })}</strong>
            {zone.address && <div className="kv small"><MapPin size={16} /><span>{L(zone.address)}</span></div>}
            {zone.phone && <div className="kv small"><Phone size={16} /><span>{zone.phone}</span></div>}
            <CallMap phone={zone.phone} query={zone.address ? zone.address.en.replace(/^Zone \d+ office: /, '') : null} />
          </div>
        )}
        <div className="card row small"><Phone size={16} color="var(--green)" /><span style={{ flex: 1 }}>{t('hotline')}: <strong>{corpHotline(ward.corp)}</strong></span>
          <a className="btn ghost small" href={`tel:${corpHotline(ward.corp)}`}>{t('call')}</a></div>
        <div className="card soft note"><Info size={18} color="var(--green)" /><span>{t('councillorNote')}</span></div>

        <h2 className="section-title">{t('electionForWard')}</h2>
        {elections.map((o) => (
          <div key={o.key} className="card col">
            <span className="chip" style={{ alignSelf: 'flex-start' }}>{elections.length > 1 ? t('oneOfThese') : t('likelyOffice')}</span>
            <strong>{L(o.name)}</strong>
            <div className="kv small"><MapPin size={16} /><span>{L(o.address)}</span></div>
            <div className="kv small"><Phone size={16} /><span>{o.phone}</span></div>
            <CallMap phone={o.phone} query={o.address.en} />
          </div>
        ))}
        <ConfirmNote />
      </div>
      {toast}
    </>
  )
}
