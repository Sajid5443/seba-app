import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { StoreProvider, useStore } from './store.jsx'
import { TabBar } from './ui.jsx'
import Splash from './screens/Splash.jsx'
import Onboarding from './screens/Onboarding.jsx'
import Welcome from './screens/Welcome.jsx'
import Home from './screens/Home.jsx'
import Search from './screens/Search.jsx'
import NidGuide from './screens/NidGuide.jsx'
import StepDetail from './screens/StepDetail.jsx'
import AllSet from './screens/AllSet.jsx'
import Checklist from './screens/Checklist.jsx'
import Citizenship from './screens/Citizenship.jsx'
import Offices from './screens/Offices.jsx'
import FindArea from './screens/FindArea.jsx'
import WardDetail from './screens/WardDetail.jsx'
import SettingsScreen from './screens/Settings.jsx'
import Sources from './screens/Sources.jsx'
import About from './screens/About.jsx'
import ComingSoon from './screens/ComingSoon.jsx'

const TAB_PAGES = ['/home', '/checklist', '/offices', '/settings']

function Layout() {
  const { pathname } = useLocation()
  const { onboarded } = useStore()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const showTabs = TAB_PAGES.includes(pathname)
  const needsOnboarding = !onboarded && !['/', '/onboarding', '/welcome'].includes(pathname)

  if (needsOnboarding) return <Navigate to="/onboarding" replace />

  return (
    <div className="shell">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/nid" element={<NidGuide />} />
        <Route path="/nid/done" element={<AllSet />} />
        <Route path="/nid/:stepId" element={<StepDetail />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/citizenship" element={<Citizenship />} />
        <Route path="/offices" element={<Offices />} />
        <Route path="/area" element={<FindArea />} />
        <Route path="/ward/:id" element={<WardDetail />} />
        <Route path="/settings" element={<SettingsScreen />} />
        <Route path="/settings/sources" element={<Sources />} />
        <Route path="/settings/about" element={<About />} />
        <Route path="/soon/:service" element={<ComingSoon />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      {showTabs && <TabBar />}
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </StoreProvider>
  )
}
