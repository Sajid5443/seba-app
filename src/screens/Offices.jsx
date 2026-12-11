import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Building2, Phone, CheckCircle2, ChevronRight, Search as SearchIcon } from 'lucide-react'
import { useStore } from '../store.jsx'
import { TopBar, ConfirmNote, CallMap } from '../ui.jsx'
import { electionOffices, districtElectionOffice, zoneOffices, zonePhones, hotlines } from '../data/offices.js'
import { getWard, electionOfficesForWard, wardLabel, corpHotline } from '../lib.js'
import { corpNames } from '../data/wards.js'

function OfficeCard({ o, highlight, id }) {
  const { L, t } = useStore()
  return (
    <div className="card col" id={id} style={highlight ? { borderColor: 'var(--green)', borderWidth: 2 } : undefined}>
      {highlight && <span className="chip" style={{ alignSelf: 'flex-start' }}><CheckCircle2 size={14} />{t('likelyOffice')}</span>}
      <strong>{L(o.name)}</strong>
      <div className="kv small"><MapPin size={16} /><span>{L(o.address)}</span></div>
      {o.phone && <div className="kv small"><Phone size={16} /><span>{o.phone}</span></div>}
      <CallMap phone={o.phone} query={o.address.en} />
    </div>
  )
}

export default function Offices() {
  const { hash } = useLocation()
  const [tab, setTab] = useState('election')
  const { t, L, lang, num, area } = useStore()
  const ward = area ? getWard(area) : null
  const mine = ward ? electionOfficesForWard(ward) : []
  const mineKeys = mine.map((o) => o.key)
  const focus = hash.slice(1)
  useEffect(() => {
    if (focus) setTimeout(() => document.getElementById(focus)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }, [focus])

  return (
    <>
      <TopBar title={t('offices')} back={false} />
      <div className="page with-tabs">
        <div className="seg" role="tablist">
          <button role="tab" aria-selected={tab === 'election'} className={tab === 'election' ? 'on' : ''} onClick={() => setTab('election')}>{t('electionTab')}</button>
          <button role="tab" aria-selected={tab === 'ward'} className={tab === 'ward' ? 'on' : ''} onClick={() => setTab('ward')}>{t('wardTab')}</button>
        </div>

        <Link to="/area" className="search" style={{ textDecoration: 'none', color: 'var(--muted)' }}>
          <SearchIcon size={20} /><span>{t('searchArea')}</span>
        </Link>

        <div className="card soft row">
          <span className="ico" style={{ background: '#fff' }}><MapPin size={20} /></span>
          <div className="col" style={{ gap: 0, flex: 1 }}>
            <span className="eyebrow">{t('yourArea')}</span>
            <strong>{ward ? wardLabel(ward, lang, num) : t('noAreaYet')}</strong>
          </div>
          <Link className="btn ghost small" to="/area">{ward ? t('changeArea') : t('setArea')}</Link>
        </div>

        {tab === 'election' ? (
          <>
            {mine.length > 1 && <p className="small muted">{t('oneOfThese')}</p>}
            {mine.map((o) => <OfficeCard key={o.key} o={o} highlight id={o.key} />)}
            <div className="card col">
              <strong className="h3">{t('onSubmission')}</strong>
              <ul className="clean small"><li>{t('sub1')}</li><li>{t('sub2')}</li><li>{t('sub3')}</li></ul>
            </div>
            <ConfirmNote />
            <h2 className="section-title">{t('allElection')}</h2>
            {Object.entries(electionOffices).filter(([k]) => !mineKeys.includes(k)).map(([k, o]) => (
              <OfficeCard key={k} o={{ key: k, ...o }} id={k} />
            ))}
            <OfficeCard o={districtElectionOffice} />
          </>
        ) : (
          <>
            {ward && (
              <Link to={`/ward/${ward.id}`} className="card col" style={{ textDecoration: 'none', color: 'inherit', borderColor: 'var(--green)', borderWidth: 2 }}>
                <div className="row"><span className="ico"><Building2 size={20} /></span>
                  <div className="col" style={{ gap: 0, flex: 1 }}><strong>{t('wardOffice')} · {t('ward', { n: num(ward.n) })}</strong>
                    <span className="muted small">{corpNames[ward.corp][lang]}</span></div>
                  <ChevronRight size={18} className="muted" /></div>
              </Link>
            )}
            <div className="card soft small">{t('councillorNote')}</div>
            {['DNCC', 'DSCC'].map((c) => (
              <div key={c} className="col">
                <h2 className="section-title">{corpNames[c][lang]}</h2>
                <div className="card row small"><Phone size={16} color="var(--green)" /><span style={{ flex: 1 }}>{t('hotline')}: <strong>{corpHotline(c)}</strong></span>
                  <a className="btn ghost small" href={`tel:${corpHotline(c)}`}>{t('call')}</a></div>
                <div className="list">
                  {Object.entries(zoneOffices[c]).map(([z, addr]) => (
                    <div key={z} className="list-item" style={{ alignItems: 'flex-start' }}>
                      <span className="ico sm"><Building2 size={16} /></span>
                      <span className="col" style={{ gap: 4, flex: 1 }}>
                        <strong className="small">{t('zone', { n: num(z) })}</strong>
                        <span className="muted small">{L(addr)}</span>
                        <CallMap phone={zonePhones[c]?.[z]} query={addr.en.replace(/^Zone \d+ office: /, '')} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="card small muted">NID: {hotlines.nid}</div>
            <ConfirmNote />
          </>
        )}
      </div>
    </>
  )
}
