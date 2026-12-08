import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Gauge, Sparkles, Users, ShieldCheck, Bot, Workflow, Cloud as CloudIcon, Boxes, LineChart as LineIcon, Wallet, Receipt, LifeBuoy, ScrollText, Settings2, Info, Search, ChevronsUpDown } from 'lucide-react'
import { DEMO_ORG, people } from './data'
import * as M from './modules'

export const modules = [
  { path: '', label: 'Executive overview', icon: Gauge, el: <M.Overview />, group: 'Overview' },
  { path: 'workspaces', label: 'AI workspaces', icon: Sparkles, el: <M.Workspaces />, group: 'Intelligence' },
  { path: 'agents', label: 'AI agents', icon: Bot, el: <M.Agents />, group: 'Intelligence' },
  { path: 'automations', label: 'Automation workflows', icon: Workflow, el: <M.Automations />, group: 'Intelligence' },
  { path: 'cloud', label: 'Cloud infrastructure', icon: CloudIcon, el: <M.Cloud />, group: 'Operations' },
  { path: 'software', label: 'Software & subscriptions', icon: Boxes, el: <M.Software />, group: 'Operations' },
  { path: 'tickets', label: 'Support tickets', icon: LifeBuoy, el: <M.Tickets />, group: 'Operations' },
  { path: 'analytics', label: 'Usage analytics', icon: LineIcon, el: <M.Analytics />, group: 'Finance & insight' },
  { path: 'budget', label: 'Expense & budget', icon: Wallet, el: <M.Budget />, group: 'Finance & insight' },
  { path: 'billing', label: 'Billing & invoices', icon: Receipt, el: <M.Billing />, group: 'Finance & insight' },
  { path: 'team', label: 'Team management', icon: Users, el: <M.Team />, group: 'Governance' },
  { path: 'permissions', label: 'User permissions', icon: ShieldCheck, el: <M.Permissions />, group: 'Governance' },
  { path: 'activity', label: 'Activity logs', icon: ScrollText, el: <M.Activity />, group: 'Governance' },
  { path: 'settings', label: 'Organisation settings', icon: Settings2, el: <M.Settings />, group: 'Governance' },
]
const groups = Array.from(new Set(modules.map((m) => m.group)))

function CommandSearch() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  const results = q.trim() ? modules.filter((m) => m.label.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : []
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); inputRef.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="relative w-full max-w-sm">
      <label className="relative block">
        <span className="sr-only">Jump to a module</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65" aria-hidden />
        <input ref={inputRef} role="combobox" aria-expanded={open && results.length > 0} aria-controls="demo-cmd" aria-autocomplete="list" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true) }} onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) { nav(`/demo/${results[0].path}`); setQ(''); setOpen(false) } }}
          placeholder="Jump to module…" className="w-full rounded-xl border border-burgundy/15 bg-white py-2 pl-9 pr-14 text-sm focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15" />
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-burgundy/15 px-1.5 text-[0.7rem] text-ink/65 sm:block">Ctrl K</kbd>
      </label>
      {open && results.length > 0 && (
        <ul id="demo-cmd" role="listbox" className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl bg-white py-1 shadow-xl ring-1 ring-burgundy/10">
          {results.map((m) => <li key={m.path} role="option" aria-selected="false"><button type="button" onMouseDown={() => { nav(`/demo/${m.path}`); setQ(''); setOpen(false) }} className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-burgundy/5"><m.icon className="h-4 w-4 text-burgundy" aria-hidden />{m.label}</button></li>)}
        </ul>
      )}
    </div>
  )
}

export default function DemoApp() {
  const { pathname } = useLocation()
  const nav = useNavigate()
  const contentRef = useRef<HTMLDivElement>(null)
  const current = modules.find((m) => `/demo${m.path ? '/' + m.path : ''}` === pathname.replace(/\/$/, '')) ?? modules[0]
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  const admin = people[0]

  return (
    <div className="on-light flex min-h-[calc(100vh-var(--header-h))] bg-[#F4EFEB]">
      <aside className="sticky top-[var(--header-h)] hidden h-[calc(100vh-var(--header-h))] w-[16.5rem] shrink-0 flex-col overflow-y-auto bg-night text-ivory lg:flex" aria-label="Demo navigation">
        <div className="border-b border-white/5 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-burgundy font-display text-sm">MA</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{DEMO_ORG}</p><p className="text-xs text-ivory/60">Demonstration organisation</p></div>
            <ChevronsUpDown className="h-4 w-4 text-ivory/60" aria-hidden />
          </div>
        </div>
        <nav className="flex-1 space-y-5 p-3">
          {groups.map((g) => (
            <div key={g}>
              <p className="px-3 pb-1.5 text-xs text-ivory/60">{g}</p>
              <ul className="space-y-0.5">
                {modules.filter((m) => m.group === g).map((m) => (
                  <li key={m.path}>
                    <NavLink end to={`/demo${m.path ? '/' + m.path : ''}`} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-burgundy text-ivory' : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'}`}>
                      <m.icon className="h-4 w-4" aria-hidden />{m.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-white/5 p-4 text-xs text-ivory/60">Signed in as {admin.name} (fictional)</div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="sticky top-[var(--header-h)] z-20 border-b border-burgundy/10 bg-[#F4EFEB]/90 backdrop-blur">
          <div role="note" className="flex items-center gap-2 bg-burgundy px-4 py-2 text-xs text-ivory sm:px-6">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span><strong>Interactive demonstration.</strong> All organisations, people, figures and records are fictional. Nothing is saved or sent. <Link to="/platform" className="underline">About the platform</Link></span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
            <label className="lg:hidden">
              <span className="sr-only">Module</span>
              <select value={current.path} onChange={(e) => nav(`/demo${e.target.value ? '/' + e.target.value : ''}`)} className="rounded-xl border border-burgundy/15 bg-white py-2 pl-3 pr-8 text-sm font-medium">
                {groups.map((g) => <optgroup key={g} label={g}>{modules.filter((m) => m.group === g).map((m) => <option key={m.path} value={m.path}>{m.label}</option>)}</optgroup>)}
              </select>
            </label>
            <div className="hidden flex-1 sm:block"><CommandSearch /></div>
            <Link to="/contact" className="ml-auto whitespace-nowrap rounded-xl bg-burgundy px-4 py-2 text-sm font-medium text-ivory hover:bg-burgundy-500">Talk to us</Link>
          </div>
        </div>
        <div ref={contentRef} className="mx-auto max-w-[90rem] p-4 sm:p-6 lg:p-8">
          <Routes>
            {modules.map((m) => <Route key={m.path} index={m.path === ''} path={m.path || undefined} element={m.el} />)}
            <Route path="*" element={<div className="py-20 text-center"><p className="font-display text-2xl text-burgundy-deep">This module does not exist.</p><Link to="/demo" className="mt-4 inline-block text-burgundy underline">Return to the overview</Link></div>} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
