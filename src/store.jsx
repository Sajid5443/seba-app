import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { strings } from './i18n.js'
import { bnNum } from './data/wards.js'

const KEY = 'seba:v1'
const defaults = {
  onboarded: false,
  name: '',
  lang: 'bn',
  textSize: 'normal',
  area: null, // ward id, e.g. "DNCC-7"
  docs: {}, // document id -> true
  steps: {}, // step id -> true
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults
  } catch {
    return defaults
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode */ }
    document.documentElement.lang = state.lang
    document.documentElement.dataset.size = state.textSize
  }, [state])

  const api = useMemo(() => {
    const set = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }))
    const t = (key, vars) => {
      const entry = strings[key]
      let s = entry ? entry[state.lang] ?? entry.en : key
      if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.replaceAll(`{${k}}`, v) })
      return s
    }
    // o(): the same text in the other language, used for the small subtitle under headings (Figma style)
    const other = state.lang === 'bn' ? 'en' : 'bn'
    const o = (key, vars) => {
      const entry = strings[key]
      let s = entry ? entry[other] ?? entry.en : key
      if (vars) Object.entries(vars).forEach(([k, v]) => { s = s.replaceAll(`{${k}}`, v) })
      return s
    }
    const L = (obj) => (obj ? obj[state.lang] ?? obj.en : '')
    const num = (n) => (state.lang === 'bn' ? bnNum(n) : String(n))
    return {
      ...state,
      set,
      t,
      o,
      other,
      L,
      num,
      toggleDoc: (id) => set((s) => ({ docs: { ...s.docs, [id]: !s.docs[id] } })),
      toggleStep: (id) => set((s) => ({ steps: { ...s.steps, [id]: !s.steps[id] } })),
      resetProgress: () => set({ docs: {}, steps: {} }),
      resetAll: () => setState({ ...defaults }),
    }
  }, [state])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(Ctx)
