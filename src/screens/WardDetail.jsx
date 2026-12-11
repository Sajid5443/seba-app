import { Navigate, useParams } from 'react-router-dom'
import { Map as MapIcon, MapPin, Phone, User, Check, CheckCircle2, Building2 } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, ConfirmNote, CallMap, Note, useToast } from '../ui.jsx'
import { getWard, electionOfficesForWard, zoneInfo, corpHotline, thanaName, mapsLink } from '../lib.js'
import { corpNames } from '../data/wards.js'

function KV({ icon: Icon, k, children }) {
  return (
    <div className="kv">
      <span className="ico"><Icon size={18} /></span>
      <span className="col" style={{ gap: 2 }}><span className="k">{k}</span><span className="v">{children}</span></span>
    </div>
  )
}

// Figma SB-4.3 · Ward office
export default function WardDetail() {
  const { id } = useParams()
  const { t, o, L, lang, num, area, set } = useStore()
  const [toast, showToast] = useToast()
  const ward = getWard(id)
  if (!ward) return <Navigate to="/area" replace />
  const zone = zoneInfo(ward)
  const elections = electionOfficesForWard(ward)
  const thanas = ward.thanas.map((x) => thanaName(x, lang)).join(', ')
  const isMine = area === ward.id
  const corpName = corpNames[ward.corp][lang]
  const mapQuery = zone?.address ? zone.address.en.replace(/^Zone \d+ office: /, '') : `${corpNames[ward.corp].en} ward ${ward.n}`

  return (
    <>
      <TopBar title={t('yourOffice')} />
      <div className="page">
        <a className="map-preview" href={mapsLink(mapQuery)} target="_blank" rel="noreferrer">
          <span><MapIcon size={36} strokeWidth={1.6} />{t('openMap')}</span>
        </a>
        <div className="col" style={{ gap: 6 }}>
          <span className="chip" style={{ alignSelf: 'flex-start', color: 'var(--green-dark)' }}>
            {t('ward', { n: num(ward.n) }).toUpperCase()} · {thanas}
          </span>
          <h1 style={{ fontSize: '1.625em', fontWeight: 700, lineHeight: 1.25 }}>{t('wardOffice')}</h1>
          <p className="muted" style={{ fontSize: '0.9375em' }}>{o('wardOffice')} · {corpName}</p>
          {isMine ? (
            <span className="chip amber" style={{ alignSelf: 'flex-start' }}><CheckCircle2 size={14} />{t('yourArea')}</span>
          ) : (
            <button className="btn secondary small" style={{ alignSelf: 'flex-start' }} onClick={() => { set({ area: ward.id }); showToast(t('saved')) }}>{t('useThis')}</button>
          )}
        </div>

        <div className="card col" style={{ gap: 16 }}>
          <KV icon={MapPin} k={t('address')}>{zone?.address ? L(zone.address) : t('askZone')}</KV>
          {ward.secretary && <KV icon={User} k={t('wardSecretary')}>{ward.secretary}</KV>}
          <KV icon={Phone} k={t('hotline')}>{corpHotline(ward.corp)}</KV>
        </div>

        <div className="card col" style={{ gap: 10 }}>
          <h2 className="h3">{t('areasCovered')}</h2>
          {ward.areas ? <p style={{ fontSize: '0.9375em' }}>{L(ward.areas)}</p> : <p className="muted" style={{ fontSize: '0.9375em' }}>{t('areasThanaOnly', { t: thanas })}</p>}
        </div>

        <div className="card col" style={{ gap: 10 }}>
          <h2 className="h3">{t('whatHere')}</h2>
          <ul className="tick-list"><li><Check size={18} />{t('here1')}</li><li><Check size={18} />{t('here2')}</li><li><Check size={18} />{t('here3')}</li></ul>
        </div>

        <Note soft>{t('councillorNote')}</Note>
        <ConfirmNote />
        <CallMap phone={ward.secretary || zone?.phone || corpHotline(ward.corp)} query={mapQuery} />

        <strong style={{ marginTop: 8 }}>{t('electionForWard')}</strong>
        {elections.map((x) => (
          <div key={x.key} className="card col" style={{ gap: 12 }}>
            <div className="row" style={{ gap: 14, alignItems: 'flex-start' }}>
              <span className="ico"><Building2 size={22} /></span>
              <span className="col" style={{ gap: 4, flex: 1 }}>
                <span className="chip" style={{ alignSelf: 'flex-start' }}>{elections.length > 1 ? t('oneOfThese') : t('likelyOffice')}</span>
                <strong>{L(x.name)}</strong>
                <span className="sub">{L(x.address)}</span>
                {x.phone && <span className="sub">{x.phone}</span>}
              </span>
            </div>
            <CallMap phone={x.phone} query={x.address.en} />
          </div>
        ))}
      </div>
      {toast}
    </>
  )
}
