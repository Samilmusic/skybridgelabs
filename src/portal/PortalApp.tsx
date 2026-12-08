import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { AlertTriangle, Building2, FileText, FolderKanban, Inbox, LifeBuoy, Loader2, LogOut, Receipt, Settings, Upload, Download, Plus, Lock, ClipboardList, LayoutDashboard } from 'lucide-react'
import { supabase, portalConfigured } from './supabase'
import { company } from '../lib/company'
import { LogoMark } from '../components/Logo'

type Org = { id: string; name: string; role: string | null }
type Profile = { id: string; email: string; full_name: string | null; is_staff: boolean }
type Ctx = { session: Session; profile: Profile; orgs: Org[]; org: Org; setOrgId: (id: string) => void }

const fmtDate = (s: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(s))
const label = (s: string) => s.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

/* ----------------------------------------------------------------------------- */
function Shell({ children }: { children: ReactNode }) {
  return <div className="on-light min-h-[calc(100vh-var(--header-h))] bg-[#F4EFEB]">{children}</div>
}

function NotConnected() {
  return (
    <Shell>
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <LogoMark className="h-12 w-12" tone="dark" />
          <h1 className="display-md mt-8 text-burgundy-deep">Client portal</h1>
          <p className="mt-4 text-ink/70">The secure portal where Sky Bridge Labs clients view projects, raise service requests and support tickets, exchange documents and access invoices.</p>
          <ul className="mt-6 space-y-2 text-[0.95rem] text-ink/75">
            {['Projects and status', 'Service requests', 'Support tickets with message history', 'Document exchange', 'Invoice records', 'Account settings'].map((t) => <li key={t} className="flex gap-2.5"><Lock className="mt-1 h-4 w-4 text-burgundy" aria-hidden />{t}</li>)}
          </ul>
        </div>
        <div className="rounded-[1.75rem] bg-white p-8 ring-1 ring-burgundy/10">
          <AlertTriangle className="h-6 w-6 text-amber-600" aria-hidden />
          <h2 className="mt-4 font-display text-2xl text-burgundy-deep">Sign-in is not available yet</h2>
          <p className="mt-3 text-ink/70">The portal’s authentication service has not been connected to this website. Portal accounts are issued to clients by invitation once their engagement begins.</p>
          <p className="mt-3 text-ink/70">If you are a client and need access or support now, e-mail <a href={`mailto:${company.email}`} className="text-burgundy underline">{company.email}</a>.</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link to="/contact" className="btn-primary">Contact us</Link><Link to="/demo" className="btn-ghost-light">View the platform demo</Link></div>
        </div>
      </div>
    </Shell>
  )
}

function Centered({ children }: { children: ReactNode }) {
  return <Shell><div className="flex min-h-[60vh] items-center justify-center px-5 py-16">{children}</div></Shell>
}

function SignIn() {
  const [mode, setMode] = useState<'password' | 'link' | 'reset'>('password')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'error' | 'info'; text: string } | null>(null)
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg({ kind: 'error', text: 'Enter the e-mail address your invitation was sent to.' }); return }
    setBusy(true); setMsg(null)
    const redirectTo = `${window.location.origin}/portal`
    if (mode === 'password') {
      if (!password) { setBusy(false); setMsg({ kind: 'error', text: 'Enter your password.' }); return }
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMsg({ kind: 'error', text: error.message === 'Invalid login credentials' ? 'The e-mail or password is incorrect.' : error.message })
    } else if (mode === 'link') {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo, shouldCreateUser: false } })
      setMsg(error ? { kind: 'error', text: 'We could not send a sign-in link. Check the address or contact us.' } : { kind: 'info', text: `If ${email} has a portal account, a sign-in link is on its way.` })
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${redirectTo}/settings` })
      setMsg(error ? { kind: 'error', text: error.message } : { kind: 'info', text: `If ${email} has a portal account, a password reset link is on its way.` })
    }
    setBusy(false)
  }
  return (
    <Centered>
      <div className="w-full max-w-md">
        <div className="rounded-[1.75rem] bg-white p-8 ring-1 ring-burgundy/10 sm:p-10">
          <LogoMark className="h-10 w-10" tone="dark" />
          <h1 className="mt-6 font-display text-3xl text-burgundy-deep">{mode === 'reset' ? 'Reset password' : 'Sign in to the client portal'}</h1>
          <p className="mt-2 text-sm text-ink/70">Access is by invitation for Sky Bridge Labs clients.</p>
          <form onSubmit={submit} noValidate className="mt-8 space-y-5">
            <div><label htmlFor="p-email" className="label">E-mail</label><input id="p-email" type="email" autoComplete="email" className="field mt-2" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            {mode === 'password' && <div><label htmlFor="p-pass" className="label">Password</label><input id="p-pass" type="password" autoComplete="current-password" className="field mt-2" value={password} onChange={(e) => setPassword(e.target.value)} /></div>}
            {msg && <p role={msg.kind === 'error' ? 'alert' : 'status'} className={`rounded-xl p-3 text-sm ${msg.kind === 'error' ? 'bg-red-50 text-red-900' : 'bg-emerald-50 text-emerald-900'}`}>{msg.text}</p>}
            <button type="submit" disabled={busy} className="btn-primary w-full justify-center disabled:opacity-60">{busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}{mode === 'password' ? 'Sign in' : mode === 'link' ? 'E-mail me a sign-in link' : 'Send reset link'}</button>
          </form>
          <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm">
            {mode !== 'password' && <button type="button" className="text-burgundy underline" onClick={() => { setMode('password'); setMsg(null) }}>Sign in with password</button>}
            {mode !== 'link' && <button type="button" className="text-burgundy underline" onClick={() => { setMode('link'); setMsg(null) }}>Use a sign-in link</button>}
            {mode !== 'reset' && <button type="button" className="text-burgundy underline" onClick={() => { setMode('reset'); setMsg(null) }}>Forgot password?</button>}
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-ink/65">Not a client yet? <Link to="/contact" className="text-burgundy underline">Start a project</Link></p>
      </div>
    </Centered>
  )
}

/* ---------- data hook with loading / error / empty states ---------- */
function useQuery<T>(fn: () => PromiseLike<{ data: T[] | null; error: { message: string } | null }>, deps: unknown[]) {
  const [state, setState] = useState<{ loading: boolean; error: string | null; data: T[] }>({ loading: true, error: null, data: [] })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let live = true
    setState((s) => ({ ...s, loading: true, error: null }))
    Promise.resolve(fn()).then(({ data, error }) => { if (live) setState({ loading: false, error: error?.message ?? null, data: data ?? [] }) }, (e: Error) => { if (live) setState({ loading: false, error: e.message, data: [] }) })
    return () => { live = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick])
  return { ...state, reload: () => setTick((t) => t + 1) }
}

function States({ loading, error, empty, emptyText, reload, children }: { loading: boolean; error: string | null; empty: boolean; emptyText: ReactNode; reload: () => void; children: ReactNode }) {
  if (loading) return <div className="flex items-center gap-2 rounded-2xl bg-white p-8 text-sm text-ink/70 ring-1 ring-burgundy/10" role="status"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Loading…</div>
  if (error) return <div role="alert" className="rounded-2xl bg-red-50 p-6 text-sm text-red-900 ring-1 ring-red-700/15"><p className="font-medium">This information could not be loaded.</p><p className="mt-1">{error}</p><button type="button" onClick={reload} className="mt-3 underline">Try again</button></div>
  if (empty) return <div className="flex flex-col items-center gap-2 rounded-2xl bg-white px-6 py-14 text-center ring-1 ring-burgundy/10"><Inbox className="h-8 w-8 text-ink/25" aria-hidden /><div className="text-sm text-ink/70">{emptyText}</div></div>
  return <>{children}</>
}

const H = ({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-display text-[2rem] text-burgundy-deep">{title}</h1><p className="mt-1 text-[0.95rem] text-ink/70">{desc}</p></div>{action}</div>
)
const Pill = ({ s }: { s: string }) => <span className="inline-flex rounded-full bg-burgundy/[0.07] px-2.5 py-0.5 text-xs font-medium text-burgundy ring-1 ring-inset ring-burgundy/15">{label(s)}</span>

/* ---------- pages ---------- */
type Project = { id: string; name: string; description: string | null; status: string; start_date: string | null; target_date: string | null; updated_at: string }
type Req = { id: string; title: string; description: string; category: string; status: string; created_at: string }
type Ticket = { id: string; subject: string; description: string; priority: string; status: string; created_at: string; updated_at: string }
type Msg = { id: string; body: string; created_at: string; author_id: string; profiles: { full_name: string | null; email: string } | null }
type Doc = { id: string; name: string; storage_path: string; size_bytes: number; created_at: string }
type Invoice = { id: string; number: string; issued_on: string; due_on: string; amount_cents: number; currency: string; status: string; pdf_path: string | null }

function Overview({ ctx }: { ctx: Ctx }) {
  const p = useQuery<Project>(() => supabase!.from('projects').select('id,name,status,updated_at,description,start_date,target_date').eq('org_id', ctx.org.id).order('updated_at', { ascending: false }).limit(5), [ctx.org.id])
  const t = useQuery<Ticket>(() => supabase!.from('tickets').select('id,subject,status,priority,created_at,updated_at,description').eq('org_id', ctx.org.id).in('status', ['open', 'in_progress', 'waiting_on_client']).order('updated_at', { ascending: false }).limit(5), [ctx.org.id])
  return (
    <>
      <H title={`Welcome${ctx.profile.full_name ? ', ' + ctx.profile.full_name.split(' ')[0] : ''}`} desc={`${ctx.org.name} — summary of active work.`} />
      <div className="grid gap-6 lg:grid-cols-2">
        <section><h2 className="mb-3 font-sans text-sm font-semibold">Recent projects</h2><States {...p} empty={!p.data.length} emptyText="No projects yet. Projects appear here once an engagement starts."><ul className="divide-y divide-burgundy/10 rounded-2xl bg-white ring-1 ring-burgundy/10">{p.data.map((x) => <li key={x.id} className="flex items-center justify-between gap-3 p-4"><span className="font-medium">{x.name}</span><Pill s={x.status} /></li>)}</ul></States></section>
        <section><h2 className="mb-3 font-sans text-sm font-semibold">Open tickets</h2><States {...t} empty={!t.data.length} emptyText={<>No open tickets. <Link to="/portal/tickets" className="text-burgundy underline">Raise a ticket</Link></>}><ul className="divide-y divide-burgundy/10 rounded-2xl bg-white ring-1 ring-burgundy/10">{t.data.map((x) => <li key={x.id} className="flex items-center justify-between gap-3 p-4"><span>{x.subject}</span><Pill s={x.status} /></li>)}</ul></States></section>
      </div>
    </>
  )
}

function Projects({ ctx }: { ctx: Ctx }) {
  const q = useQuery<Project>(() => supabase!.from('projects').select('*').eq('org_id', ctx.org.id).order('updated_at', { ascending: false }), [ctx.org.id])
  const setStatus = async (id: string, status: string) => { await supabase!.from('projects').update({ status }).eq('id', id); q.reload() }
  return (
    <>
      <H title="Projects" desc="Engagements in progress and completed, with target dates." />
      <States {...q} empty={!q.data.length} emptyText="No projects yet.">
        <ul className="grid gap-4 md:grid-cols-2">{q.data.map((x) => (
          <li key={x.id} className="rounded-2xl bg-white p-6 ring-1 ring-burgundy/10">
            <div className="flex items-start justify-between gap-3"><h2 className="font-display text-xl text-burgundy-deep">{x.name}</h2>
              {ctx.profile.is_staff ? <label><span className="sr-only">Status</span><select value={x.status} onChange={(e) => setStatus(x.id, e.target.value)} className="rounded-lg border border-burgundy/15 px-2 py-1 text-xs">{['planning', 'in_progress', 'in_review', 'on_hold', 'completed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}</select></label> : <Pill s={x.status} />}
            </div>
            {x.description && <p className="mt-2 text-sm text-ink/70">{x.description}</p>}
            <p className="mt-4 text-xs text-ink/65">{x.start_date && <>Started {fmtDate(x.start_date)} · </>}{x.target_date && <>Target {fmtDate(x.target_date)} · </>}Updated {fmtDate(x.updated_at)}</p>
          </li>
        ))}</ul>
      </States>
    </>
  )
}

function Requests({ ctx }: { ctx: Ctx }) {
  const q = useQuery<Req>(() => supabase!.from('service_requests').select('*').eq('org_id', ctx.org.id).order('created_at', { ascending: false }), [ctx.org.id])
  const [f, setF] = useState({ title: '', description: '', category: 'new_feature' })
  const [err, setErr] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (f.title.trim().length < 5) return setErr('Enter a title of at least 5 characters.')
    if (f.description.trim().length < 10) return setErr('Describe the request in at least 10 characters.')
    setBusy(true); setErr(null)
    const { error } = await supabase!.from('service_requests').insert({ org_id: ctx.org.id, created_by: ctx.profile.id, title: f.title.trim(), description: f.description.trim(), category: f.category })
    setBusy(false)
    if (error) return setErr(error.message)
    setF({ title: '', description: '', category: 'new_feature' }); q.reload()
  }
  return (
    <>
      <H title="Service requests" desc="Ask for new work, access changes or a consultation. Requests are reviewed before scheduling." />
      <div className="grid gap-6 lg:grid-cols-5">
        <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl bg-white p-6 ring-1 ring-burgundy/10 lg:col-span-2">
          <h2 className="font-display text-xl text-burgundy-deep">New request</h2>
          <div><label htmlFor="r-t" className="label">Title</label><input id="r-t" className="field mt-2" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} maxLength={200} /></div>
          <div><label htmlFor="r-c" className="label">Category</label><select id="r-c" className="field mt-2" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{['new_feature', 'access', 'change', 'consultation', 'other'].map((c) => <option key={c} value={c}>{label(c)}</option>)}</select></div>
          <div><label htmlFor="r-d" className="label">Description</label><textarea id="r-d" rows={5} className="field mt-2" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} maxLength={5000} /></div>
          {err && <p role="alert" className="text-sm text-red-800">{err}</p>}
          <button className="btn-primary" disabled={busy}>{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}Submit request</button>
        </form>
        <div className="lg:col-span-3"><States {...q} empty={!q.data.length} emptyText="No service requests yet."><ul className="divide-y divide-burgundy/10 rounded-2xl bg-white ring-1 ring-burgundy/10">{q.data.map((x) => <li key={x.id} className="p-5"><div className="flex items-start justify-between gap-3"><p className="font-medium">{x.title}</p><Pill s={x.status} /></div><p className="mt-1 line-clamp-2 text-sm text-ink/65">{x.description}</p><p className="mt-2 text-xs text-ink/65">{label(x.category)} · {fmtDate(x.created_at)}</p></li>)}</ul></States></div>
      </div>
    </>
  )
}

function Tickets({ ctx }: { ctx: Ctx }) {
  const q = useQuery<Ticket>(() => supabase!.from('tickets').select('*').eq('org_id', ctx.org.id).order('updated_at', { ascending: false }), [ctx.org.id])
  const [sel, setSel] = useState<Ticket | null>(null)
  const [creating, setCreating] = useState(false)
  const [f, setF] = useState({ subject: '', description: '', priority: 'p3' })
  const [err, setErr] = useState<string | null>(null)
  const msgs = useQuery<Msg>(() => sel ? supabase!.from('ticket_messages').select('id,body,created_at,author_id,profiles(full_name,email)').eq('ticket_id', sel.id).order('created_at') as unknown as PromiseLike<{ data: Msg[] | null; error: { message: string } | null }> : Promise.resolve({ data: [], error: null }), [sel?.id])
  const [reply, setReply] = useState('')
  const create = async (e: React.FormEvent) => {
    e.preventDefault()
    if (f.subject.trim().length < 5 || f.description.trim().length < 10) return setErr('Enter a subject (5+ characters) and a description (10+ characters).')
    const { error } = await supabase!.from('tickets').insert({ org_id: ctx.org.id, created_by: ctx.profile.id, subject: f.subject.trim(), description: f.description.trim(), priority: f.priority })
    if (error) return setErr(error.message)
    setCreating(false); setF({ subject: '', description: '', priority: 'p3' }); setErr(null); q.reload()
  }
  const send = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sel || !reply.trim()) return
    const { error } = await supabase!.from('ticket_messages').insert({ ticket_id: sel.id, author_id: ctx.profile.id, body: reply.trim() })
    if (!error) { setReply(''); msgs.reload() }
  }
  const setStatus = async (status: string) => { if (!sel) return; await supabase!.from('tickets').update({ status }).eq('id', sel.id); setSel({ ...sel, status }); q.reload() }
  return (
    <>
      <H title="Support tickets" desc="Report incidents and ask questions. Response targets follow your service agreement." action={<button type="button" className="btn-primary" onClick={() => setCreating(true)}><Plus className="h-4 w-4" aria-hidden />New ticket</button>} />
      {creating && (
        <form onSubmit={create} noValidate className="mb-6 grid gap-4 rounded-2xl bg-white p-6 ring-1 ring-burgundy/10 md:grid-cols-4">
          <div className="md:col-span-3"><label htmlFor="t-s" className="label">Subject</label><input id="t-s" className="field mt-2" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} /></div>
          <div><label htmlFor="t-p" className="label">Priority</label><select id="t-p" className="field mt-2" value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })}><option value="p1">P1 — critical outage</option><option value="p2">P2 — major impact</option><option value="p3">P3 — normal</option><option value="p4">P4 — low</option></select></div>
          <div className="md:col-span-4"><label htmlFor="t-d" className="label">Description</label><textarea id="t-d" rows={4} className="field mt-2" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
          {err && <p role="alert" className="text-sm text-red-800 md:col-span-4">{err}</p>}
          <div className="flex gap-2 md:col-span-4"><button className="btn-primary">Create ticket</button><button type="button" className="btn-ghost-light" onClick={() => setCreating(false)}>Cancel</button></div>
        </form>
      )}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2"><States {...q} empty={!q.data.length} emptyText="No tickets yet."><ul className="divide-y divide-burgundy/10 rounded-2xl bg-white ring-1 ring-burgundy/10">{q.data.map((x) => <li key={x.id}><button type="button" aria-pressed={sel?.id === x.id} onClick={() => setSel(x)} className={`w-full p-4 text-left ${sel?.id === x.id ? 'bg-burgundy/[0.05]' : 'hover:bg-burgundy/[0.03]'}`}><div className="flex items-start justify-between gap-2"><span className="font-medium">{x.subject}</span><Pill s={x.status} /></div><span className="mt-1 block text-xs text-ink/65">{x.priority.toUpperCase()} · updated {fmtDate(x.updated_at)}</span></button></li>)}</ul></States></div>
        <div className="lg:col-span-3">
          {!sel ? <div className="rounded-2xl bg-white p-10 text-center text-sm text-ink/65 ring-1 ring-burgundy/10">Select a ticket to see its history.</div> : (
            <div className="rounded-2xl bg-white ring-1 ring-burgundy/10">
              <div className="border-b hairline p-5"><div className="flex flex-wrap items-start justify-between gap-3"><h2 className="font-display text-xl text-burgundy-deep">{sel.subject}</h2>{ctx.profile.is_staff ? <select aria-label="Ticket status" value={sel.status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-burgundy/15 px-2 py-1 text-xs">{['open', 'in_progress', 'waiting_on_client', 'resolved', 'closed'].map((s) => <option key={s} value={s}>{label(s)}</option>)}</select> : <Pill s={sel.status} />}</div><p className="mt-2 whitespace-pre-wrap text-sm text-ink/70">{sel.description}</p></div>
              <div className="p-5"><States {...msgs} empty={!msgs.data.length} emptyText="No replies yet."><ol className="space-y-4">{msgs.data.map((m) => <li key={m.id} className="text-sm"><p className="font-medium">{m.profiles?.full_name ?? m.profiles?.email ?? 'User'} <span className="font-normal text-ink/65">· {fmtDate(m.created_at)}</span></p><p className="mt-1 whitespace-pre-wrap text-ink/75">{m.body}</p></li>)}</ol></States>
                <form onSubmit={send} className="mt-5 flex gap-2"><label htmlFor="reply" className="sr-only">Reply</label><input id="reply" className="field" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply…" /><button className="btn-primary">Send</button></form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function Documents({ ctx }: { ctx: Ctx }) {
  const q = useQuery<Doc>(() => supabase!.from('documents').select('id,name,storage_path,size_bytes,created_at').eq('org_id', ctx.org.id).order('created_at', { ascending: false }), [ctx.org.id])
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const upload = async (file: File) => {
    if (file.size > 50 * 1024 * 1024) return setErr('Files must be 50 MB or smaller.')
    setBusy(true); setErr(null)
    const safe = file.name.replace(/[^\w.\- ]+/g, '_').slice(0, 120)
    const path = `${ctx.org.id}/${crypto.randomUUID()}-${safe}`
    const up = await supabase!.storage.from('client-documents').upload(path, file, { contentType: file.type || 'application/octet-stream' })
    if (up.error) { setBusy(false); return setErr(up.error.message) }
    const { error } = await supabase!.from('documents').insert({ org_id: ctx.org.id, name: file.name.slice(0, 255), storage_path: path, size_bytes: file.size, uploaded_by: ctx.profile.id })
    setBusy(false)
    if (error) { await supabase!.storage.from('client-documents').remove([path]); return setErr(error.message) }
    q.reload()
  }
  const download = async (d: Doc) => {
    const { data, error } = await supabase!.storage.from('client-documents').createSignedUrl(d.storage_path, 60)
    if (error || !data) return setErr('The download link could not be created. Try again.')
    window.open(data.signedUrl, '_blank', 'noopener')
  }
  return (
    <>
      <H title="Documents" desc="Files shared between your organisation and Sky Bridge Labs. Links expire after 60 seconds." action={
        <label className={`btn-primary cursor-pointer ${busy ? 'opacity-60' : ''}`}>{busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Upload className="h-4 w-4" aria-hidden />}Upload file<input type="file" className="sr-only" disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); e.target.value = '' }} /></label>
      } />
      {err && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-900">{err}</p>}
      <States {...q} empty={!q.data.length} emptyText="No documents yet. Upload a file to share it with our team.">
        <ul className="divide-y divide-burgundy/10 rounded-2xl bg-white ring-1 ring-burgundy/10">{q.data.map((d) => <li key={d.id} className="flex items-center justify-between gap-3 p-4"><span className="flex min-w-0 items-center gap-3"><FileText className="h-5 w-5 shrink-0 text-burgundy" aria-hidden /><span className="truncate">{d.name}</span><span className="shrink-0 text-xs text-ink/65">{(d.size_bytes / 1024 / 1024).toFixed(2)} MB · {fmtDate(d.created_at)}</span></span><button type="button" onClick={() => download(d)} className="btn-ghost-light !px-3 !py-1.5 text-sm"><Download className="h-4 w-4" aria-hidden />Download</button></li>)}</ul>
      </States>
    </>
  )
}

function Invoices({ ctx }: { ctx: Ctx }) {
  const q = useQuery<Invoice>(() => supabase!.from('invoices').select('*').eq('org_id', ctx.org.id).neq('status', 'draft').order('issued_on', { ascending: false }), [ctx.org.id])
  const open = async (i: Invoice) => { if (!i.pdf_path) return; const { data } = await supabase!.storage.from('client-documents').createSignedUrl(i.pdf_path, 60); if (data) window.open(data.signedUrl, '_blank', 'noopener') }
  return (
    <>
      <H title="Invoices" desc="Issued invoices and their payment status." />
      <States {...q} empty={!q.data.length} emptyText="No invoices have been issued.">
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-burgundy/10"><table className="w-full text-left text-sm"><caption className="sr-only">Invoices</caption><thead className="text-ink/65"><tr className="border-b hairline"><th scope="col" className="px-4 py-3 font-medium">Number</th><th scope="col" className="px-4 py-3 font-medium">Issued</th><th scope="col" className="px-4 py-3 font-medium">Due</th><th scope="col" className="px-4 py-3 font-medium">Amount</th><th scope="col" className="px-4 py-3 font-medium">Status</th><th scope="col" className="px-4 py-3"><span className="sr-only">PDF</span></th></tr></thead>
          <tbody className="divide-y divide-burgundy/10">{q.data.map((i) => <tr key={i.id}><td className="px-4 py-3 font-medium">{i.number}</td><td className="px-4 py-3">{fmtDate(i.issued_on)}</td><td className="px-4 py-3">{fmtDate(i.due_on)}</td><td className="px-4 py-3">{new Intl.NumberFormat('en-US', { style: 'currency', currency: i.currency }).format(i.amount_cents / 100)}</td><td className="px-4 py-3"><Pill s={i.status} /></td><td className="px-4 py-3 text-right">{i.pdf_path && <button type="button" onClick={() => open(i)} className="text-burgundy underline">PDF</button>}</td></tr>)}</tbody></table></div>
      </States>
    </>
  )
}

function AccountSettings({ ctx, onProfile }: { ctx: Ctx; onProfile: (p: Profile) => void }) {
  const [name, setName] = useState(ctx.profile.full_name ?? '')
  const [pw, setPw] = useState('')
  const [msg, setMsg] = useState<{ k: 'ok' | 'err'; t: string } | null>(null)
  const saveName = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase!.from('profiles').update({ full_name: name.trim() || null }).eq('id', ctx.profile.id)
    if (error) setMsg({ k: 'err', t: error.message }); else { setMsg({ k: 'ok', t: 'Name updated.' }); onProfile({ ...ctx.profile, full_name: name.trim() || null }) }
  }
  const savePw = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pw.length < 12) return setMsg({ k: 'err', t: 'Use a password of at least 12 characters.' })
    const { error } = await supabase!.auth.updateUser({ password: pw })
    setMsg(error ? { k: 'err', t: error.message } : { k: 'ok', t: 'Password changed.' }); setPw('')
  }
  return (
    <>
      <H title="Account settings" desc={`Signed in as ${ctx.profile.email}`} />
      {msg && <p role={msg.k === 'err' ? 'alert' : 'status'} className={`mb-4 rounded-xl p-3 text-sm ${msg.k === 'err' ? 'bg-red-50 text-red-900' : 'bg-emerald-50 text-emerald-900'}`}>{msg.t}</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={saveName} className="space-y-4 rounded-2xl bg-white p-6 ring-1 ring-burgundy/10"><h2 className="font-display text-xl text-burgundy-deep">Profile</h2><div><label htmlFor="a-n" className="label">Full name</label><input id="a-n" className="field mt-2" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} /></div><button className="btn-primary">Save name</button></form>
        <form onSubmit={savePw} className="space-y-4 rounded-2xl bg-white p-6 ring-1 ring-burgundy/10"><h2 className="font-display text-xl text-burgundy-deep">Password</h2><div><label htmlFor="a-p" className="label">New password</label><input id="a-p" type="password" autoComplete="new-password" className="field mt-2" value={pw} onChange={(e) => setPw(e.target.value)} /></div><button className="btn-primary">Change password</button></form>
        <div className="rounded-2xl bg-white p-6 ring-1 ring-burgundy/10 lg:col-span-2"><h2 className="font-display text-xl text-burgundy-deep">Organisations</h2><ul className="mt-3 space-y-1 text-sm">{ctx.orgs.map((o) => <li key={o.id}>{o.name} <span className="text-ink/65">· {o.role ? label(o.role) : 'Staff access'}</span></li>)}</ul></div>
      </div>
    </>
  )
}

/* ---------- authenticated layout ---------- */
function Authed({ session }: { session: Session }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [orgs, setOrgs] = useState<Org[] | null>(null)
  const [orgId, setOrgId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const load = useCallback(async () => {
    setError(null)
    const { data: p, error: pe } = await supabase!.from('profiles').select('id,email,full_name,is_staff').eq('id', session.user.id).single()
    if (pe || !p) { setError('Your profile could not be loaded. Contact us if this continues.'); return }
    setProfile(p as Profile)
    const { data: m, error: me } = (p as Profile).is_staff
      ? await supabase!.from('organisations').select('id,name').order('name')
      : await supabase!.from('organisation_members').select('role, organisations(id,name)').eq('user_id', session.user.id)
    if (me) { setError(me.message); return }
    const list: Org[] = (p as Profile).is_staff
      ? ((m ?? []) as { id: string; name: string }[]).map((o) => ({ ...o, role: null }))
      : ((m ?? []) as unknown as { role: string; organisations: { id: string; name: string } | null }[]).filter((x) => x.organisations).map((x) => ({ id: x.organisations!.id, name: x.organisations!.name, role: x.role }))
    setOrgs(list)
    setOrgId((cur) => cur ?? list[0]?.id ?? null)
  }, [session.user.id])
  useEffect(() => { load() }, [load])

  const org = useMemo(() => orgs?.find((o) => o.id === orgId) ?? null, [orgs, orgId])
  const signOut = async () => { await supabase!.auth.signOut(); navigate('/portal') }

  if (error) return <Centered><div role="alert" className="max-w-md rounded-2xl bg-white p-8 ring-1 ring-burgundy/10"><AlertTriangle className="h-6 w-6 text-red-600" aria-hidden /><p className="mt-3 font-medium">{error}</p><div className="mt-5 flex gap-2"><button type="button" onClick={load} className="btn-primary">Try again</button><button type="button" onClick={signOut} className="btn-ghost-light">Sign out</button></div></div></Centered>
  if (!profile || !orgs) return <Centered><p role="status" className="flex items-center gap-2 text-ink/70"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Loading your account…</p></Centered>
  if (!org) return <Centered><div className="max-w-md rounded-2xl bg-white p-8 text-center ring-1 ring-burgundy/10"><Building2 className="mx-auto h-8 w-8 text-burgundy" aria-hidden /><h1 className="mt-4 font-display text-2xl text-burgundy-deep">No organisation linked yet</h1><p className="mt-3 text-sm text-ink/65">Your account ({profile.email}) is active but has not been added to a client organisation. We will link it when your engagement is set up. Questions: <a className="text-burgundy underline" href={`mailto:${company.email}`}>{company.email}</a>.</p><button type="button" onClick={signOut} className="btn-ghost-light mt-6">Sign out</button></div></Centered>

  const ctx: Ctx = { session, profile, orgs, org, setOrgId }
  const nav = [
    { to: '/portal', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/portal/projects', label: 'Projects', icon: FolderKanban },
    { to: '/portal/requests', label: 'Service requests', icon: ClipboardList },
    { to: '/portal/tickets', label: 'Support tickets', icon: LifeBuoy },
    { to: '/portal/documents', label: 'Documents', icon: FileText },
    { to: '/portal/invoices', label: 'Invoices', icon: Receipt },
    { to: '/portal/settings', label: 'Settings', icon: Settings },
  ]
  return (
    <Shell>
      <div className="flex flex-col lg:flex-row">
        <aside className="bg-night text-ivory lg:sticky lg:top-[var(--header-h)] lg:h-[calc(100vh-var(--header-h))] lg:w-64 lg:shrink-0" aria-label="Portal navigation">
          <div className="border-b border-white/5 p-4">
            {orgs.length > 1 ? (
              <label className="block text-xs text-ivory/65">Organisation<select value={org.id} onChange={(e) => setOrgId(e.target.value)} className="mt-1 w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-ivory">{orgs.map((o) => <option key={o.id} value={o.id} className="text-ink">{o.name}</option>)}</select></label>
            ) : <p className="text-sm font-medium">{org.name}</p>}
            {profile.is_staff && <p className="mt-2 text-xs text-rose-soft">Administrator access</p>}
          </div>
          <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-col">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-burgundy text-ivory' : 'text-ivory/65 hover:bg-white/5 hover:text-ivory'}`}><n.icon className="h-4 w-4" aria-hidden />{n.label}</NavLink>)}
            <button type="button" onClick={signOut} className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm text-ivory/65 hover:bg-white/5 hover:text-ivory lg:mt-4"><LogOut className="h-4 w-4" aria-hidden />Sign out</button>
          </nav>
        </aside>
        <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
          <Routes>
            <Route index element={<Overview ctx={ctx} />} />
            <Route path="projects" element={<Projects ctx={ctx} />} />
            <Route path="requests" element={<Requests ctx={ctx} />} />
            <Route path="tickets" element={<Tickets ctx={ctx} />} />
            <Route path="documents" element={<Documents ctx={ctx} />} />
            <Route path="invoices" element={<Invoices ctx={ctx} />} />
            <Route path="settings" element={<AccountSettings ctx={ctx} onProfile={setProfile} />} />
            <Route path="*" element={<Navigate to="/portal" replace />} />
          </Routes>
        </div>
      </div>
    </Shell>
  )
}

export default function PortalApp() {
  const [state, setState] = useState<{ ready: boolean; session: Session | null }>({ ready: false, session: null })
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setState({ ready: true, session: data.session }))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setState({ ready: true, session }))
    return () => sub.subscription.unsubscribe()
  }, [])
  if (!portalConfigured) return <NotConnected />
  if (!state.ready) return <Centered><p role="status" className="flex items-center gap-2 text-ink/70"><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Checking your session…</p></Centered>
  if (!state.session) return <SignIn />
  return <Authed session={state.session} />
}
