import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, LayoutDashboard, Layers, Compass, Lock } from 'lucide-react'
import Logo from './Logo'
import { services } from '../data/services'

const primary = [
  { to: '/industries', label: 'Industries' },
  { to: '/platform', label: 'Platform' },
  { to: '/pricing', label: 'Engagement' },
  { to: '/about', label: 'Company' },
]

export default function Header() {
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const megaRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number>()
  const hoverOpenedAt = useRef(0)

  useEffect(() => { setMega(false); setMobile(false) }, [location.pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!mega && !mobile) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMega(false); setMobile(false); triggerRef.current?.focus() }
    }
    const onClick = (e: MouseEvent) => {
      if (mega && megaRef.current && !megaRef.current.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) setMega(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [mega, mobile])
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobile])

  const inApp = location.pathname.startsWith('/demo') || location.pathname.startsWith('/portal')
  const openSoon = () => { window.clearTimeout(closeTimer.current); if (!mega) hoverOpenedAt.current = Date.now(); setMega(true) }
  const closeSoon = () => { closeTimer.current = window.setTimeout(() => setMega(false), 160) }
  const navCls = ({ isActive }: { isActive: boolean }) => `rounded-full px-3.5 py-2 text-[0.94rem] transition-colors ${isActive ? 'text-ivory bg-white/10' : 'text-ivory/75 hover:text-ivory'}`

  return (
    <header className={`sticky top-0 z-50 transition-[background,box-shadow] duration-300 ${scrolled || mega || inApp ? 'bg-night/85 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl' : 'bg-night'}`}>
      <div className={`${inApp ? 'px-4 sm:px-6' : 'wrap'} flex h-[var(--header-h)] items-center justify-between gap-6`}>
        <Link to="/" aria-label="Sky Bridge Labs home" className="shrink-0 rounded-lg"><Logo /></Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <div onMouseEnter={openSoon} onMouseLeave={closeSoon}>
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={mega}
              aria-controls="solutions-menu"
              onClick={() => {
                // A mouse click right after hover-open should not immediately close the menu
                if (Date.now() - hoverOpenedAt.current < 400) { setMega(true); return }
                setMega((v) => !v)
              }}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.94rem] transition-colors ${mega || location.pathname.startsWith('/solutions') ? 'bg-white/10 text-ivory' : 'text-ivory/75 hover:text-ivory'}`}
            >
              Solutions <ChevronDown className={`h-4 w-4 transition-transform ${mega ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </div>
          {primary.map((p) => <NavLink key={p.to} to={p.to} className={navCls}>{p.label}</NavLink>)}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/portal" className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.94rem] text-ivory/75 hover:text-ivory"><Lock className="h-3.5 w-3.5" aria-hidden />Client portal</Link>
          <Link to="/contact" className="btn-ivory !py-2.5">Start a project</Link>
        </div>

        <button type="button" className="rounded-full p-2 text-ivory lg:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((v) => !v)}>
          {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div
            id="solutions-menu"
            ref={megaRef}
            onMouseEnter={openSoon}
            onMouseLeave={closeSoon}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-t border-white/5 bg-night/95 backdrop-blur-2xl lg:block"
          >
            <div className="wrap grid grid-cols-12 gap-10 py-10">
              <div className="col-span-8">
                <p className="mb-5 text-sm text-ivory/65">Services</p>
                <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/solutions/${s.slug}`} className="group flex gap-4 rounded-2xl p-3.5 transition-colors hover:bg-white/[0.05]">
                        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-burgundy/60 text-rose-soft ring-1 ring-inset ring-white/10"><s.icon className="h-5 w-5" aria-hidden /></span>
                        <span>
                          <span className="block font-medium text-ivory">{s.name}</span>
                          <span className="mt-0.5 block text-sm leading-snug text-ivory/65">{s.summary}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/solutions#consulting" className="group flex gap-4 rounded-2xl p-3.5 transition-colors hover:bg-white/[0.05]">
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-burgundy/60 text-rose-soft ring-1 ring-inset ring-white/10"><Compass className="h-5 w-5" aria-hidden /></span>
                      <span>
                        <span className="block font-medium text-ivory">Consulting & transformation</span>
                        <span className="mt-0.5 block text-sm leading-snug text-ivory/65">Technology strategy, assessments and transformation roadmaps.</span>
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-4 flex flex-col gap-3 border-l border-white/5 pl-10">
                <p className="mb-2 text-sm text-ivory/65">See it working</p>
                <Link to="/demo" className="glass group block rounded-2xl p-5">
                  <LayoutDashboard className="h-5 w-5 text-rose" aria-hidden />
                  <span className="mt-3 block font-display text-xl text-ivory">Interactive platform demo</span>
                  <span className="mt-1 block text-sm text-ivory/60">Explore workspaces, agents, automations, spend and support in a working demonstration.</span>
                </Link>
                <Link to="/solutions" className="flex items-center gap-3 rounded-2xl p-4 text-ivory/80 hover:bg-white/[0.05] hover:text-ivory"><Layers className="h-4 w-4" aria-hidden />All solutions overview</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-night lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap flex flex-col pb-12 pt-4">
              <p className="mt-2 text-sm text-ivory/60">Services</p>
              <ul className="mt-2 divide-y divide-white/5">
                {services.map((s) => (
                  <li key={s.slug}><Link to={`/solutions/${s.slug}`} className="flex items-center gap-3 py-3.5 text-lg text-ivory"><s.icon className="h-5 w-5 text-rose" aria-hidden />{s.name}</Link></li>
                ))}
                <li><Link to="/solutions" className="flex items-center gap-3 py-3.5 text-lg text-ivory"><Layers className="h-5 w-5 text-rose" aria-hidden />All solutions</Link></li>
              </ul>
              <p className="mt-8 text-sm text-ivory/60">Company</p>
              <ul className="mt-2 divide-y divide-white/5">
                {[...primary, { to: '/demo', label: 'Interactive demo' }, { to: '/security', label: 'Security' }, { to: '/portal', label: 'Client portal' }, { to: '/contact', label: 'Contact' }].map((p) => (
                  <li key={p.to}><Link to={p.to} className="block py-3.5 text-lg text-ivory">{p.label}</Link></li>
                ))}
              </ul>
              <Link to="/contact" className="btn-ivory mt-8 justify-center">Start a project</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
