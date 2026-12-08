import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import { metaFor } from './data/meta'
import { applyHead } from './lib/head'

const Home = lazy(() => import('./pages/Home'))
const Solutions = lazy(() => import('./pages/Solutions'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const Industries = lazy(() => import('./pages/Industries'))
const Platform = lazy(() => import('./pages/Platform'))
const Demo = lazy(() => import('./demo/DemoApp'))
const Pricing = lazy(() => import('./pages/Pricing'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Security = lazy(() => import('./pages/Security'))
const Portal = lazy(() => import('./portal/PortalApp'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageLoading() {
  return (
    <div className="min-h-[70vh] bg-night" role="status" aria-live="polite">
      <div className="h-0.5 w-full overflow-hidden bg-white/5"><div className="h-full w-1/3 animate-pulse bg-rose" /></div>
      <span className="sr-only">Loading page</span>
    </div>
  )
}

function RouteEffects() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    applyHead(metaFor(pathname), pathname)
    if (first.current) { first.current = false; return }
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { el.scrollIntoView(); return }
    }
    if (!pathname.startsWith('/demo/') && !pathname.startsWith('/portal/')) window.scrollTo(0, 0)
    // Move focus to main content for screen-reader users after navigation
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash])
  return null
}

export default function App() {
  const location = useLocation()
  const firstRender = useRef(true)
  useEffect(() => { firstRender.current = false }, [])
  const section = location.pathname.split('/')[1] || 'home'
  const isApp = section === 'demo' || section === 'portal'
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-burgundy-deep">Skip to content</a>
      <RouteEffects />
      <Header />
      <motion.main
        id="main"
        tabIndex={-1}
        key={section === 'demo' || section === 'portal' ? section : location.pathname}
        initial={firstRender.current ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="outline-none"
      >
        <Suspense fallback={<PageLoading />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/solutions/:slug" element={<ServicePage />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/demo/*" element={<Demo />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/security" element={<Security />} />
            <Route path="/portal/*" element={<Portal />} />
            <Route path="/legal/:doc" element={<Legal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.main>
      {!isApp && <Footer />}
    </MotionConfig>
  )
}
