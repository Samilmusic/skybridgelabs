import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search, X, Inbox } from 'lucide-react'
import { DEMO_TODAY } from './data'

export const usd = (n: number, digits = 0) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n)
export const num = (n: number) => new Intl.NumberFormat('en-US').format(n)
export const date = (s: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(s))
export const dateTime = (s: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(new Date(s)) + ' UTC'
export function ago(s: string) {
  const diff = (DEMO_TODAY.getTime() - new Date(s).getTime()) / 1000
  if (diff < 0) { const d = Math.round(-diff / 86400); return d <= 1 ? 'tomorrow' : `in ${d} days` }
  if (diff < 3600) return `${Math.max(1, Math.round(diff / 60))} min ago`
  if (diff < 86400) return `${Math.round(diff / 3600)} h ago`
  const d = Math.round(diff / 86400)
  return d === 1 ? 'yesterday' : `${d} days ago`
}

const tones: Record<string, string> = {
  green: 'bg-emerald-50 text-emerald-800 ring-emerald-700/15',
  amber: 'bg-amber-50 text-amber-800 ring-amber-700/20',
  red: 'bg-red-50 text-red-800 ring-red-700/15',
  rose: 'bg-burgundy/[0.07] text-burgundy ring-burgundy/15',
  grey: 'bg-platinum/50 text-ink/70 ring-ink/10',
  blue: 'bg-sky-50 text-sky-800 ring-sky-700/15',
}
const toneFor: Record<string, keyof typeof tones> = {
  Active: 'green', Healthy: 'green', Production: 'green', Paid: 'green', Completed: 'green', Resolved: 'green', info: 'grey',
  Pilot: 'blue', Invited: 'blue', 'In progress': 'blue', New: 'rose', Due: 'amber', Draft: 'grey', Closed: 'grey', Disabled: 'grey',
  Warning: 'amber', Degraded: 'amber', 'Under review': 'amber', 'Waiting on client': 'amber', 'Awaiting approval': 'amber', Escalated: 'amber', warning: 'amber', P2: 'amber',
  Critical: 'red', Failing: 'red', Failed: 'red', Overdue: 'red', Suspended: 'red', Paused: 'grey', Cancelling: 'red', error: 'red', P1: 'red', P3: 'grey', P4: 'grey',
}
export function Badge({ children, tone }: { children: string; tone?: keyof typeof tones }) {
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${tones[tone ?? toneFor[children] ?? 'grey']}`}>{children}</span>
}

export function PageHead({ title, desc, actions }: { title: string; desc: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[2rem] leading-tight text-burgundy-deep">{title}</h1>
        <p className="mt-1 max-w-2xl text-[0.95rem] text-ink/70">{desc}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function Panel({ title, children, action, className = '' }: { title?: string; children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-white ring-1 ring-burgundy/10 ${className}`}>
      {title && <div className="flex items-center justify-between gap-3 border-b hairline px-5 py-3.5"><h2 className="font-sans text-[0.95rem] font-semibold text-ink">{title}</h2>{action}</div>}
      <div className="p-5">{children}</div>
    </section>
  )
}

export function Stats({ items }: { items: { label: string; value: string; note?: string; tone?: 'up' | 'down' | 'warn' }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-burgundy/10 ring-1 ring-burgundy/10 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="bg-white p-5">
          <dt className="text-sm text-ink/65">{s.label}</dt>
          <dd className="mt-1.5 font-display text-[1.75rem] leading-none text-burgundy-deep">{s.value}</dd>
          {s.note && <dd className={`mt-2 text-xs ${s.tone === 'warn' ? 'text-amber-700' : s.tone === 'down' ? 'text-red-700' : 'text-ink/65'}`}>{s.note}</dd>}
        </div>
      ))}
    </dl>
  )
}

export type Column<T> = { key: string; header: string; render: (row: T) => ReactNode; sort?: (row: T) => string | number; className?: string; hideBelow?: 'sm' | 'md' | 'lg' }
export type Filter<T> = { key: string; label: string; options: string[]; get: (row: T) => string }

export function DataTable<T extends { id: string }>({ rows, columns, search, filters = [], onOpen, caption, pageSize = 12, initialSort, toolbar }: {
  rows: T[]; columns: Column<T>[]; search: (row: T) => string; filters?: Filter<T>[]; onOpen?: (row: T) => void; caption: string; pageSize?: number; initialSort?: { key: string; dir: 'asc' | 'desc' }; toolbar?: ReactNode
}) {
  const [q, setQ] = useState('')
  const [f, setF] = useState<Record<string, string>>({})
  const [sort, setSort] = useState(initialSort ?? null)
  const [page, setPage] = useState(0)
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    let out = rows.filter((r) => (!needle || search(r).toLowerCase().includes(needle)) && filters.every((fl) => !f[fl.key] || fl.get(r) === f[fl.key]))
    if (sort) {
      const col = columns.find((c) => c.key === sort.key)
      if (col?.sort) out = [...out].sort((a, b) => { const x = col.sort!(a), y = col.sort!(b); return (x < y ? -1 : x > y ? 1 : 0) * (sort.dir === 'asc' ? 1 : -1) })
    }
    return out
  }, [rows, q, f, sort, columns, filters, search])
  useEffect(() => setPage(0), [q, f, sort])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice(page * pageSize, page * pageSize + pageSize)
  const hide = { sm: 'hidden sm:table-cell', md: 'hidden md:table-cell', lg: 'hidden lg:table-cell' }
  const active = Object.values(f).filter(Boolean).length + (q ? 1 : 0)

  return (
    <div className="rounded-2xl bg-white ring-1 ring-burgundy/10">
      <div className="flex flex-wrap items-center gap-2 border-b hairline p-3 sm:p-4">
        <label className="relative min-w-[12rem] flex-1">
          <span className="sr-only">Search {caption}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/65" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="w-full rounded-xl border border-burgundy/15 bg-ivory/60 py-2 pl-9 pr-3 text-sm focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15" />
        </label>
        {filters.map((fl) => (
          <label key={fl.key} className="text-sm">
            <span className="sr-only">{fl.label}</span>
            <select value={f[fl.key] ?? ''} onChange={(e) => setF((p) => ({ ...p, [fl.key]: e.target.value }))} className="rounded-xl border border-burgundy/15 bg-white py-2 pl-3 pr-8 text-sm focus:border-burgundy focus:outline-none">
              <option value="">{fl.label}: all</option>
              {fl.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </label>
        ))}
        {active > 0 && <button type="button" onClick={() => { setQ(''); setF({}) }} className="rounded-xl px-3 py-2 text-sm text-burgundy hover:bg-burgundy/5">Clear filters</button>}
        {toolbar}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{caption} — demonstration data</caption>
          <thead className="text-ink/65">
            <tr className="border-b hairline">
              {columns.map((c) => (
                <th key={c.key} scope="col" aria-sort={sort?.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined} className={`whitespace-nowrap px-4 py-3 font-medium ${c.hideBelow ? hide[c.hideBelow] : ''} ${c.className ?? ''}`}>
                  {c.sort ? (
                    <button type="button" onClick={() => setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key: c.key, dir: 'asc' }))} className="inline-flex items-center gap-1 hover:text-ink">
                      {c.header}{sort?.key === c.key && (sort.dir === 'asc' ? <ArrowUp className="h-3 w-3" aria-hidden /> : <ArrowDown className="h-3 w-3" aria-hidden />)}
                    </button>
                  ) : c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-burgundy/[0.07]">
            {visible.map((row) => (
              <tr key={row.id} onClick={onOpen ? () => onOpen(row) : undefined} className={onOpen ? 'cursor-pointer transition-colors hover:bg-burgundy/[0.03]' : ''}>
                {columns.map((c, ci) => (
                  <td key={c.key} className={`px-4 py-3 align-middle ${c.hideBelow ? hide[c.hideBelow] : ''} ${c.className ?? ''}`}>
                    {ci === 0 && onOpen ? <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(row) }} className="text-left font-medium text-ink hover:text-burgundy hover:underline">{c.render(row)}</button> : c.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
            <Inbox className="h-8 w-8 text-ink/25" aria-hidden />
            <p className="font-medium text-ink">No records match these filters</p>
            <p className="text-sm text-ink/65">Change the search text or clear the filters to see all {rows.length} records.</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-t hairline px-4 py-3 text-sm text-ink/65">
        <span aria-live="polite">{filtered.length === 0 ? 'No results' : `${page * pageSize + 1}–${Math.min(filtered.length, (page + 1) * pageSize)} of ${filtered.length}`}</span>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="rounded-lg p-1.5 hover:bg-burgundy/5 disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
          <span>Page {page + 1} of {pages}</span>
          <button type="button" aria-label="Next page" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)} className="rounded-lg p-1.5 hover:bg-burgundy/5 disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  )
}

export function Drawer({ open, onClose, title, subtitle, children }: { open: boolean; onClose: () => void; title: string; subtitle?: ReactNode; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<Element | null>(null)
  useEffect(() => {
    if (!open) return
    returnTo.current = document.activeElement
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); (returnTo.current as HTMLElement | null)?.focus?.() }
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-night/40 backdrop-blur-[2px]" onClick={onClose} />
          <motion.aside role="dialog" aria-modal="true" aria-labelledby="drawer-title" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 32, stiffness: 320 }} className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-ivory shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b hairline bg-white px-6 py-5">
              <div>
                <h2 id="drawer-title" className="font-display text-2xl text-burgundy-deep">{title}</h2>
                {subtitle && <div className="mt-1 text-sm text-ink/65">{subtitle}</div>}
              </div>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="rounded-full p-2 hover:bg-burgundy/5"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
            <p className="border-t hairline bg-white px-6 py-3 text-xs text-ink/65">Demonstration record — fictional data. Changes are not saved.</p>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export function Fields({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-burgundy/10 rounded-xl bg-white ring-1 ring-burgundy/10">
      {items.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-3 text-sm"><dt className="text-ink/65">{k}</dt><dd className="text-ink">{v}</dd></div>)}
    </dl>
  )
}

export function Bar({ value, max, tone = 'burgundy' }: { value: number; max: number; tone?: 'burgundy' | 'amber' | 'red' }) {
  const pct = Math.min(100, (value / max) * 100)
  const c = tone === 'red' ? 'bg-red-600' : tone === 'amber' ? 'bg-amber-500' : 'bg-burgundy'
  return <div className="h-1.5 w-full overflow-hidden rounded-full bg-burgundy/10" role="presentation"><div className={`h-full rounded-full ${c}`} style={{ width: `${pct}%` }} /></div>
}

/** Accessible SVG line/area chart with hover readout */
export function LineChart({ series, labels, height = 220, format = (n: number) => num(n), title }: { series: { name: string; values: number[]; color: string }[]; labels: string[]; height?: number; format?: (n: number) => string; title: string }) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 640, H = height, P = { l: 48, r: 12, t: 12, b: 26 }
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.1 || 1
  const x = (i: number) => P.l + (i / Math.max(1, labels.length - 1)) * (W - P.l - P.r)
  const y = (v: number) => P.t + (1 - v / max) * (H - P.t - P.b)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => max * t)
  const step = Math.ceil(labels.length / 8)
  return (
    <figure>
      <figcaption className="sr-only">{title}</figcaption>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${title}. ${series.map((s) => `${s.name}: latest ${format(s.values[s.values.length - 1])}`).join('; ')}`}
          onMouseLeave={() => setHover(null)}
          onMouseMove={(e) => { const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W; setHover(Math.max(0, Math.min(labels.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (labels.length - 1))))) }}>
          {ticks.map((t) => <g key={t}><line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="rgba(104,29,56,.08)" /><text x={P.l - 8} y={y(t) + 4} textAnchor="end" fontSize="10" fill="rgba(42,24,32,.5)">{format(Math.round(t))}</text></g>)}
          {labels.map((l, i) => i % step === 0 && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="10" fill="rgba(42,24,32,.5)">{l}</text>)}
          {series.map((s, si) => {
            const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')
            return <g key={s.name}>
              {si === 0 && <path d={`${d} L${x(s.values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill={s.color} opacity=".08" />}
              <path d={d} fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round" />
            </g>
          })}
          {hover !== null && <g><line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="rgba(104,29,56,.25)" />{series.map((s) => <circle key={s.name} cx={x(hover)} cy={y(s.values[hover])} r="4" fill="#fff" stroke={s.color} strokeWidth="2" />)}</g>}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-2 rounded-lg bg-night px-3 py-2 text-xs text-ivory shadow-lg" style={{ left: `${(x(hover) / W) * 100}%`, transform: `translateX(${hover > labels.length / 2 ? '-105%' : '5%'})` }}>
            <p className="font-medium">{labels[hover]}</p>
            {series.map((s) => <p key={s.name} className="mt-0.5 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.name}: {format(s.values[hover])}</p>)}
          </div>
        )}
      </div>
      {series.length > 1 && <div className="mt-2 flex flex-wrap gap-4 text-xs text-ink/70">{series.map((s) => <span key={s.name} className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-full" style={{ background: s.color }} />{s.name}</span>)}</div>}
    </figure>
  )
}

export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => { if (!message) return; const id = setTimeout(onDone, 3200); return () => clearTimeout(id) }, [message, onDone])
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2">
      <AnimatePresence>{message && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-full bg-night px-5 py-3 text-sm text-ivory shadow-xl">{message}</motion.div>}</AnimatePresence>
    </div>
  )
}

export function Btn({ children, onClick, variant = 'primary', type = 'button' }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'ghost'; type?: 'button' | 'submit' }) {
  return <button type={type} onClick={onClick} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${variant === 'primary' ? 'bg-burgundy text-ivory hover:bg-burgundy-500' : 'bg-white text-burgundy ring-1 ring-burgundy/20 hover:bg-burgundy/5'}`}>{children}</button>
}
