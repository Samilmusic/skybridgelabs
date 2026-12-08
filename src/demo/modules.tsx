import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Check, Download, Plus, ShieldCheck, Sparkles, X as XIcon } from 'lucide-react'
import * as D from './data'
import { ago, Badge, Bar, Btn, DataTable, date, dateTime, Drawer, Fields, LineChart, num, PageHead, Panel, Stats, Toast, usd, type Column } from './ui'

const uniq = <T,>(a: T[]) => Array.from(new Set(a))
function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const done = useCallback(() => setMsg(null), [])
  return { toast: setMsg, node: <Toast message={msg} onDone={done} /> }
}

/* ---------------- Executive overview ---------------- */
export function Overview() {
  const totalSpend = D.budgetLines.reduce((s, b) => s + b.actual[11], 0)
  const totalBudget = D.budgetLines.reduce((s, b) => s + b.budget, 0)
  const pending = D.agents.reduce((s, a) => s + a.pending, 0)
  const openTickets = D.tickets.filter((t) => !['Resolved', 'Closed'].includes(t.status))
  const unused = D.subscriptions.reduce((s, x) => s + (x.seats - x.used) * (x.monthly / x.seats), 0)
  const attention = [
    { tone: 'red', text: 'Automation “Stock level alert” is failing (61% success).', to: '/demo/automations' },
    { tone: 'red', text: `Invoice ${D.invoices[2].id} is overdue.`, to: '/demo/billing' },
    { tone: 'amber', text: `${pending} agent actions are waiting for approval.`, to: '/demo/agents' },
    { tone: 'amber', text: 'Contract review workspace is 8% over its monthly AI budget.', to: '/demo/workspaces' },
    { tone: 'amber', text: `${D.subscriptions.filter((s) => s.status === 'Under review').length} subscriptions are under-used and under review.`, to: '/demo/software' },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Executive overview" desc="Adoption, spend, service health and decisions waiting for you across the organisation." />
      <Stats items={[
        { label: 'Monthly technology spend', value: usd(totalSpend), note: `${Math.round((totalSpend / totalBudget) * 100)}% of ${usd(totalBudget)} budget` },
        { label: 'AI workspace seats in use', value: `${D.workspaces.reduce((s, w) => s + w.activeSeats, 0)} / ${D.workspaces.reduce((s, w) => s + w.seats, 0)}`, note: 'Across 6 workspaces' },
        { label: 'Agent runs (7 days)', value: num(D.agents.reduce((s, a) => s + a.runs7d, 0)), note: `${pending} awaiting approval`, tone: 'warn' },
        { label: 'Open support tickets', value: String(openTickets.length), note: `${openTickets.filter((t) => t.priority === 'P1').length} priority 1`, tone: 'warn' },
      ]} />
      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Needs attention" className="xl:col-span-1">
          <ul className="space-y-2">
            {attention.map((a) => (
              <li key={a.text}><Link to={a.to} className="flex gap-3 rounded-xl p-3 text-sm hover:bg-burgundy/[0.04]"><AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${a.tone === 'red' ? 'text-red-600' : 'text-amber-600'}`} aria-hidden /><span className="text-ink/80">{a.text}</span></Link></li>
            ))}
          </ul>
        </Panel>
        <Panel title="Technology spend, 2026" className="xl:col-span-2">
          <LineChart title="Monthly technology spend by category" labels={D.months} format={(n) => usd(n)} series={[
            { name: 'Total', values: D.months.map((_, i) => D.budgetLines.reduce((s, b) => s + b.actual[i], 0)), color: '#681D38' },
            { name: 'AI model usage', values: D.budgetLines[1].actual, color: '#C47B94' },
          ]} />
        </Panel>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="AI adoption by workspace">
          <ul className="space-y-4">{D.workspaces.map((w) => <li key={w.id}><div className="mb-1.5 flex justify-between text-sm"><span>{w.name}</span><span className="text-ink/65">{Math.round((w.activeSeats / w.seats) * 100)}%</span></div><Bar value={w.activeSeats} max={w.seats} /></li>)}</ul>
        </Panel>
        <Panel title="Service health">
          <ul className="space-y-3 text-sm">
            {[['Automations healthy', `${D.automations.filter((a) => a.status === 'Healthy').length} / ${D.automations.length}`], ['Cloud resources healthy', `${D.cloudResources.filter((c) => c.health === 'Healthy').length} / ${D.cloudResources.length}`], ['Agents in production', `${D.agents.filter((a) => a.status === 'Production').length} / ${D.agents.length}`], ['Tickets resolved within SLA (30 d)', '94%'], ['Users with MFA enabled', `${Math.round((D.people.filter((p) => p.mfa).length / D.people.length) * 100)}%`]].map(([k, v]) => <li key={k} className="flex justify-between border-b hairline pb-3 last:border-0"><span className="text-ink/70">{k}</span><span className="font-medium">{v}</span></li>)}
          </ul>
        </Panel>
        <Panel title="Savings opportunities">
          <p className="font-display text-3xl text-burgundy-deep">{usd(unused)}<span className="text-base text-ink/65"> / month</span></p>
          <p className="mt-2 text-sm text-ink/70">Estimated cost of assigned but unused software seats.</p>
          <Link to="/demo/software" className="mt-5 inline-block text-sm font-medium text-burgundy underline">Review subscriptions</Link>
        </Panel>
      </div>
    </div>
  )
}

/* ---------------- AI workspaces ---------------- */
export function Workspaces() {
  const [open, setOpen] = useState<D.Workspace | null>(null)
  const { toast, node } = useToast()
  const cols: Column<D.Workspace>[] = [
    { key: 'name', header: 'Workspace', render: (w) => w.name, sort: (w) => w.name },
    { key: 'dept', header: 'Department', render: (w) => w.dept, sort: (w) => w.dept, hideBelow: 'md' },
    { key: 'seats', header: 'Seats in use', render: (w) => <div className="w-32"><div className="mb-1 text-xs text-ink/70">{w.activeSeats} / {w.seats}</div><Bar value={w.activeSeats} max={w.seats} /></div>, sort: (w) => w.activeSeats / w.seats },
    { key: 'req', header: 'Requests (30 d)', render: (w) => num(w.requests30d), sort: (w) => w.requests30d, hideBelow: 'lg' },
    { key: 'spend', header: 'Spend vs budget', render: (w) => <span className={w.spend > w.budget ? 'text-red-700' : ''}>{usd(w.spend)} / {usd(w.budget)}</span>, sort: (w) => w.spend / w.budget, hideBelow: 'sm' },
    { key: 'status', header: 'Status', render: (w) => <Badge>{w.status}</Badge>, sort: (w) => w.status },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="AI workspaces" desc="Governed AI environments per team: approved models, connected knowledge, seat allocation and budgets." actions={<Btn onClick={() => toast('Demo: new workspaces are created by an administrator after approval.')}><Plus className="h-4 w-4" />New workspace</Btn>} />
      <Stats items={[{ label: 'Workspaces', value: String(D.workspaces.length) }, { label: 'Active seats', value: num(D.workspaces.reduce((s, w) => s + w.activeSeats, 0)) }, { label: 'Requests (30 d)', value: num(D.workspaces.reduce((s, w) => s + w.requests30d, 0)) }, { label: 'AI spend this month', value: usd(D.workspaces.reduce((s, w) => s + w.spend, 0)) }]} />
      <DataTable caption="AI workspaces" rows={D.workspaces} columns={cols} search={(w) => `${w.name} ${w.dept}`} filters={[{ key: 'status', label: 'Status', options: ['Active', 'Pilot', 'Paused'], get: (w) => w.status }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} subtitle={open && <>{open.id} · {open.dept}</>}>
        {open && <div className="space-y-6">
          <Fields items={[['Status', <Badge key="s">{open.status}</Badge>], ['Approved models', open.models.join(', ')], ['Knowledge sources', open.sources.join(', ')], ['Data retention', open.retention], ['Seats', `${open.activeSeats} active of ${open.seats}`], ['Monthly budget', usd(open.budget)], ['Spend this month', <span key="sp" className={open.spend > open.budget ? 'text-red-700' : ''}>{usd(open.spend)}</span>]]} />
          <Panel title="Usage policy"><ul className="space-y-2 text-sm text-ink/75">{['Single sign-on required', 'Prompts and responses logged for audit', 'Personal data redaction before model calls', 'Hard stop at 110% of monthly budget'].map((p) => <li key={p} className="flex gap-2"><ShieldCheck className="h-4 w-4 text-burgundy" aria-hidden />{p}</li>)}</ul></Panel>
          <div className="flex flex-wrap gap-2"><Btn onClick={() => toast(`Demo: seat request for “${open.name}” would be sent to the workspace admin.`)}>Request more seats</Btn><Btn variant="ghost" onClick={() => toast('Demo: budget change requires Finance approval.')}>Adjust budget</Btn></div>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Team management ---------------- */
export function Team() {
  const [open, setOpen] = useState<D.Person | null>(null)
  const { toast, node } = useToast()
  const cols: Column<D.Person>[] = [
    { key: 'name', header: 'Name', render: (p) => p.name, sort: (p) => p.name },
    { key: 'email', header: 'E-mail', render: (p) => <span className="text-ink/70">{p.email}</span>, hideBelow: 'lg' },
    { key: 'dept', header: 'Department', render: (p) => p.dept, sort: (p) => p.dept, hideBelow: 'sm' },
    { key: 'role', header: 'Role', render: (p) => p.role, sort: (p) => p.role, hideBelow: 'md' },
    { key: 'mfa', header: 'MFA', render: (p) => p.mfa ? <Check className="h-4 w-4 text-emerald-700" aria-label="Enabled" /> : <XIcon className="h-4 w-4 text-red-600" aria-label="Not enabled" />, sort: (p) => Number(p.mfa), hideBelow: 'md' },
    { key: 'last', header: 'Last active', render: (p) => <span className="text-ink/70">{p.status === 'Invited' ? '—' : ago(p.lastActive)}</span>, sort: (p) => p.lastActive, hideBelow: 'lg' },
    { key: 'status', header: 'Status', render: (p) => <Badge>{p.status}</Badge>, sort: (p) => p.status },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Team management" desc="People in the organisation, their departments, roles and security status." actions={<Btn onClick={() => toast('Demo: invitations are sent from the identity provider.')}><Plus className="h-4 w-4" />Invite user</Btn>} />
      <Stats items={[{ label: 'Users', value: String(D.people.length) }, { label: 'Active', value: String(D.people.filter((p) => p.status === 'Active').length) }, { label: 'Pending invitations', value: String(D.people.filter((p) => p.status === 'Invited').length) }, { label: 'Without MFA', value: String(D.people.filter((p) => !p.mfa).length), tone: 'warn', note: 'Enforcement scheduled' }]} />
      <DataTable caption="Users" rows={D.people} columns={cols} search={(p) => `${p.name} ${p.email} ${p.title}`} filters={[{ key: 'dept', label: 'Department', options: [...D.departments], get: (p) => p.dept }, { key: 'role', label: 'Role', options: [...D.roles], get: (p) => p.role }, { key: 'status', label: 'Status', options: ['Active', 'Invited', 'Suspended'], get: (p) => p.status }]} onOpen={setOpen} initialSort={{ key: 'name', dir: 'asc' }} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} subtitle={open?.title}>
        {open && <div className="space-y-6">
          <Fields items={[['User ID', open.id], ['E-mail', open.email], ['Department', open.dept], ['Role', open.role], ['Status', <Badge key="s">{open.status}</Badge>], ['MFA', open.mfa ? 'Enabled' : 'Not enabled'], ['Last active', open.status === 'Invited' ? 'Never signed in' : dateTime(open.lastActive)]]} />
          <Panel title="Workspace access"><ul className="flex flex-wrap gap-2">{D.workspaces.filter((w) => w.dept === 'All staff' || w.dept === open.dept).map((w) => <li key={w.id}><Badge tone="rose">{w.name}</Badge></li>)}</ul></Panel>
          <div className="flex flex-wrap gap-2"><Btn variant="ghost" onClick={() => toast(`Demo: password reset link would be sent to ${open.email}.`)}>Reset credentials</Btn><Btn variant="ghost" onClick={() => toast(`Demo: ${open.name} would be suspended and sessions revoked.`)}>Suspend user</Btn></div>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- User permissions ---------------- */
export function Permissions() {
  const [matrix, setMatrix] = useState(D.defaultMatrix)
  const [dirty, setDirty] = useState(false)
  const { toast, node } = useToast()
  const groups = uniq(D.permissionsList.map((p) => p.group))
  const toggle = (role: string, key: string) => {
    if (role === 'Organisation admin') { toast('Organisation admins always hold every permission.'); return }
    setMatrix((m) => ({ ...m, [role]: m[role].includes(key) ? m[role].filter((k) => k !== key) : [...m[role], key] })); setDirty(true)
  }
  return (
    <div className="space-y-6">
      <PageHead title="User permissions" desc="Role-based permissions applied across the platform. Every change is recorded in the activity log." actions={dirty ? <><Btn variant="ghost" onClick={() => { setMatrix(D.defaultMatrix); setDirty(false) }}>Discard</Btn><Btn onClick={() => { setDirty(false); toast('Demo: changes would be saved and logged. Nothing is stored.') }}>Save changes</Btn></> : undefined} />
      <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-burgundy/10">
        <table className="w-full min-w-[46rem] text-sm">
          <caption className="sr-only">Permission matrix by role — demonstration</caption>
          <thead><tr className="border-b hairline text-ink/70"><th scope="col" className="px-4 py-3 text-left font-medium">Permission</th>{D.roles.map((r) => <th key={r} scope="col" className="px-3 py-3 text-center font-medium">{r}<span className="block text-xs font-normal text-ink/65">{D.people.filter((p) => p.role === r).length} users</span></th>)}</tr></thead>
          <tbody>
            {groups.map((g) => [
              <tr key={g} className="bg-ivory/70"><th colSpan={D.roles.length + 1} scope="colgroup" className="px-4 py-2 text-left text-xs font-semibold text-burgundy">{g}</th></tr>,
              ...D.permissionsList.filter((p) => p.group === g).map((p) => (
                <tr key={p.key} className="border-t hairline">
                  <th scope="row" className="px-4 py-3 text-left font-normal text-ink/80">{p.label}</th>
                  {D.roles.map((r) => {
                    const on = matrix[r].includes(p.key)
                    return <td key={r} className="px-3 py-2 text-center"><button type="button" role="switch" aria-checked={on} aria-label={`${p.label} for ${r}`} onClick={() => toggle(r, p.key)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${on ? 'bg-burgundy' : 'bg-platinum'} ${r === 'Organisation admin' ? 'opacity-60' : ''}`}><span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition ${on ? 'translate-x-6' : 'translate-x-1'}`} /></button></td>
                  })}
                </tr>
              )),
            ])}
          </tbody>
        </table>
      </div>
      {node}
    </div>
  )
}

/* ---------------- AI agents ---------------- */
export function Agents() {
  const [open, setOpen] = useState<D.Agent | null>(null)
  const [approved, setApproved] = useState<Record<string, 'approved' | 'declined'>>({})
  const { toast, node } = useToast()
  const queue = D.agentRuns.filter((r) => r.outcome === 'Awaiting approval')
  const cols: Column<D.Agent>[] = [
    { key: 'name', header: 'Agent', render: (a) => a.name, sort: (a) => a.name },
    { key: 'aut', header: 'Autonomy', render: (a) => <span className="text-ink/70">{a.autonomy}</span>, hideBelow: 'lg' },
    { key: 'runs', header: 'Runs (7 d)', render: (a) => num(a.runs7d), sort: (a) => a.runs7d, hideBelow: 'sm' },
    { key: 'succ', header: 'Success', render: (a) => `${a.success}%`, sort: (a) => a.success, hideBelow: 'md' },
    { key: 'eval', header: 'Evaluation', render: (a) => <span className={a.evalScore < 85 ? 'text-red-700' : ''}>{a.evalScore} / 100</span>, sort: (a) => a.evalScore, hideBelow: 'md' },
    { key: 'pend', header: 'Pending', render: (a) => a.pending ? <Badge tone="amber">{`${a.pending} to approve`}</Badge> : <span className="text-ink/65">—</span>, sort: (a) => a.pending },
    { key: 'status', header: 'Status', render: (a) => <Badge>{a.status}</Badge>, sort: (a) => a.status },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="AI agent management" desc="Every agent, its permissions, autonomy level, performance and the actions waiting for a human decision." />
      <Panel title={`Approval queue (${queue.filter((q) => !approved[q.id]).length})`}>
        <ul className="max-h-80 divide-y divide-burgundy/10 overflow-y-auto pr-1" tabIndex={0} aria-label="Runs awaiting approval">
          {queue.map((q) => (
            <li key={q.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="text-sm"><p className="font-medium">{q.agent} <span className="font-normal text-ink/65">· {q.id}</span></p><p className="text-ink/65">Started {ago(q.started)} · {q.steps} steps · {usd(q.cost, 3)}</p></div>
              {approved[q.id] ? <Badge tone={approved[q.id] === 'approved' ? 'green' : 'grey'}>{approved[q.id] === 'approved' ? 'Approved' : 'Declined'}</Badge> : (
                <div className="flex gap-2"><Btn onClick={() => { setApproved((a) => ({ ...a, [q.id]: 'approved' })); toast(`Demo: ${q.id} approved — the agent would continue.`) }}>Approve</Btn><Btn variant="ghost" onClick={() => setApproved((a) => ({ ...a, [q.id]: 'declined' }))}>Decline</Btn></div>
              )}
            </li>
          ))}
        </ul>
      </Panel>
      <DataTable caption="Agents" rows={D.agents} columns={cols} search={(a) => `${a.name} ${a.purpose} ${a.owner}`} filters={[{ key: 'status', label: 'Status', options: ['Production', 'Pilot', 'Paused'], get: (a) => a.status }, { key: 'aut', label: 'Autonomy', options: uniq(D.agents.map((a) => a.autonomy)), get: (a) => a.autonomy }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} subtitle={open && `${open.id} · owned by ${open.owner}`}>
        {open && <div className="space-y-6">
          <p className="text-ink/75">{open.purpose}</p>
          <Fields items={[['Status', <Badge key="s">{open.status}</Badge>], ['Autonomy', open.autonomy], ['Tools', open.tools.join(', ')], ['Success rate', `${open.success}%`], ['Evaluation score', `${open.evalScore} / 100`], ['Average cost per run', usd(open.avgCost, 3)]]} />
          <Panel title="Recent runs">
            <ul className="divide-y divide-burgundy/10 text-sm">{D.agentRuns.filter((r) => r.agent === open.name).slice(0, 8).map((r) => <li key={r.id} className="flex items-center justify-between py-2.5"><span>{r.id}<span className="ml-2 text-ink/65">{ago(r.started)} · {r.durationS}s</span></span><Badge>{r.outcome}</Badge></li>)}{D.agentRuns.filter((r) => r.agent === open.name).length === 0 && <li className="py-2 text-ink/65">No runs in the last 7 days — agent is paused.</li>}</ul>
          </Panel>
          <div className="flex gap-2"><Btn variant="ghost" onClick={() => toast(open.status === 'Paused' ? 'Demo: agent would resume after evaluation passes.' : 'Demo: agent would be paused; queued runs cancelled.')}>{open.status === 'Paused' ? 'Resume agent' : 'Pause agent'}</Btn><Btn variant="ghost" onClick={() => toast('Demo: evaluation suite would run against the current configuration.')}>Run evaluation</Btn></div>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Automations ---------------- */
export function Automations() {
  const [open, setOpen] = useState<D.Automation | null>(null)
  const { toast, node } = useToast()
  const cols: Column<D.Automation>[] = [
    { key: 'name', header: 'Workflow', render: (a) => a.name, sort: (a) => a.name },
    { key: 'flow', header: 'Systems', render: (a) => <span className="text-ink/70">{a.from} → {a.to}</span>, hideBelow: 'lg' },
    { key: 'trig', header: 'Trigger', render: (a) => a.trigger, sort: (a) => a.trigger, hideBelow: 'md' },
    { key: 'runs', header: 'Runs (30 d)', render: (a) => num(a.runs30d), sort: (a) => a.runs30d, hideBelow: 'sm' },
    { key: 'succ', header: 'Success', render: (a) => a.runs30d ? `${a.success}%` : '—', sort: (a) => a.success },
    { key: 'exc', header: 'Exceptions', render: (a) => a.exceptions || <span className="text-ink/65">0</span>, sort: (a) => a.exceptions, hideBelow: 'md' },
    { key: 'status', header: 'Status', render: (a) => <Badge>{a.status}</Badge>, sort: (a) => a.status },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Automation workflows" desc="Workflows moving data and tasks between systems, with ownership, reliability and exception queues." />
      <Stats items={[{ label: 'Workflows', value: String(D.automations.length) }, { label: 'Runs (30 d)', value: num(D.automations.reduce((s, a) => s + a.runs30d, 0)) }, { label: 'Open exceptions', value: String(D.automations.reduce((s, a) => s + a.exceptions, 0)), tone: 'warn', note: 'Awaiting review' }, { label: 'Failing or degraded', value: String(D.automations.filter((a) => a.status === 'Failing' || a.status === 'Degraded').length), tone: 'down', note: 'See filters' }]} />
      <DataTable caption="Automation workflows" rows={D.automations} columns={cols} search={(a) => `${a.name} ${a.from} ${a.to} ${a.owner}`} filters={[{ key: 'status', label: 'Status', options: ['Healthy', 'Degraded', 'Failing', 'Disabled'], get: (a) => a.status }, { key: 'trigger', label: 'Trigger', options: ['Event', 'Schedule', 'Webhook', 'Manual'], get: (a) => a.trigger }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} subtitle={open?.id}>
        {open && <div className="space-y-6">
          <div className="flex items-center gap-3 rounded-xl bg-white p-4 text-sm ring-1 ring-burgundy/10"><Badge tone="rose">{open.trigger}</Badge><span>{open.from}</span><span aria-hidden>→</span><Badge tone="grey">Validate</Badge><span aria-hidden>→</span><span>{open.to}</span></div>
          <Fields items={[['Status', <Badge key="s">{open.status}</Badge>], ['Owner', open.owner], ['Runs (30 days)', num(open.runs30d)], ['Success rate', open.runs30d ? `${open.success}%` : '—'], ['Open exceptions', String(open.exceptions)], ['Last run', open.status === 'Disabled' ? 'Disabled' : dateTime(open.lastRun)]]} />
          {open.status === 'Failing' && <div className="rounded-xl bg-red-50 p-4 text-sm text-red-900 ring-1 ring-red-700/15"><p className="font-medium">Last error</p><p className="mt-1">Warehouse system API returned 401 Unauthorized. The integration credential expired at 06:00 UTC. Ticket TCK-8199 is open with Automation team.</p></div>}
          <div className="flex gap-2"><Btn onClick={() => toast('Demo: workflow would be re-run for failed items.')}>Retry failed items</Btn><Btn variant="ghost" onClick={() => toast('Demo: exception queue would open.')}>Review exceptions</Btn></div>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Cloud ---------------- */
export function Cloud() {
  const [open, setOpen] = useState<D.CloudResource | null>(null)
  const byEnv = ['Production', 'Staging', 'Development'].map((e) => ({ env: e, cost: D.cloudResources.filter((r) => r.env === e).reduce((s, r) => s + r.monthlyCost, 0) }))
  const total = byEnv.reduce((s, e) => s + e.cost, 0)
  const cols: Column<D.CloudResource>[] = [
    { key: 'name', header: 'Resource', render: (r) => <span className="font-mono text-[0.8rem]">{r.name}</span>, sort: (r) => r.name },
    { key: 'type', header: 'Type', render: (r) => r.type, sort: (r) => r.type, hideBelow: 'md' },
    { key: 'env', header: 'Environment', render: (r) => r.env, sort: (r) => r.env, hideBelow: 'sm' },
    { key: 'region', header: 'Region', render: (r) => <span className="text-ink/70">{r.region}</span>, hideBelow: 'lg' },
    { key: 'util', header: 'Utilisation', render: (r) => <div className="w-24"><div className="mb-1 text-xs text-ink/70">{r.utilisation}%</div><Bar value={r.utilisation} max={100} tone={r.utilisation > 85 ? 'amber' : 'burgundy'} /></div>, sort: (r) => r.utilisation, hideBelow: 'md' },
    { key: 'cost', header: 'Monthly cost', render: (r) => usd(r.monthlyCost), sort: (r) => r.monthlyCost },
    { key: 'health', header: 'Health', render: (r) => <Badge>{r.health}</Badge>, sort: (r) => r.health },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Cloud infrastructure" desc="Resources across environments with health, utilisation and cost attribution by application." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Cost by environment" className="lg:col-span-1">
          <ul className="space-y-4">{byEnv.map((e) => <li key={e.env}><div className="mb-1.5 flex justify-between text-sm"><span>{e.env}</span><span className="font-medium">{usd(e.cost)}</span></div><Bar value={e.cost} max={total} /></li>)}</ul>
          <p className="mt-5 border-t hairline pt-4 text-sm text-ink/70">Total {usd(total)} per month</p>
        </Panel>
        <div className="lg:col-span-2"><Stats items={[{ label: 'Resources', value: String(D.cloudResources.length) }, { label: 'Critical', value: String(D.cloudResources.filter((r) => r.health === 'Critical').length), tone: 'down', note: 'Investigating' }, { label: 'Warnings', value: String(D.cloudResources.filter((r) => r.health === 'Warning').length), tone: 'warn' }, { label: 'Low utilisation (<15%)', value: String(D.cloudResources.filter((r) => r.utilisation < 15).length), note: 'Right-size candidates' }]} /></div>
      </div>
      <DataTable caption="Cloud resources" rows={D.cloudResources} columns={cols} search={(r) => `${r.name} ${r.type} ${r.app}`} filters={[{ key: 'env', label: 'Environment', options: ['Production', 'Staging', 'Development'], get: (r) => r.env }, { key: 'health', label: 'Health', options: ['Healthy', 'Warning', 'Critical'], get: (r) => r.health }, { key: 'app', label: 'Application', options: uniq(D.cloudResources.map((r) => r.app)), get: (r) => r.app }]} onOpen={setOpen} initialSort={{ key: 'cost', dir: 'desc' }} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.name ?? ''} subtitle={open && `${open.id} · ${open.type}`}>
        {open && <Fields items={[['Application', open.app], ['Environment', open.env], ['Account', open.account], ['Region', open.region], ['Health', <Badge key="h">{open.health}</Badge>], ['Utilisation (7-day avg)', `${open.utilisation}%`], ['Monthly cost', usd(open.monthlyCost)], ['Managed by', 'Infrastructure as code — change via pull request']]} />}
      </Drawer>
    </div>
  )
}

/* ---------------- Software & subscriptions ---------------- */
export function Software() {
  const [open, setOpen] = useState<D.Subscription | null>(null)
  const { toast, node } = useToast()
  const cols: Column<D.Subscription>[] = [
    { key: 'vendor', header: 'Application', render: (s) => s.vendor, sort: (s) => s.vendor },
    { key: 'cat', header: 'Category', render: (s) => s.category, sort: (s) => s.category, hideBelow: 'md' },
    { key: 'seats', header: 'Seats used', render: (s) => <div className="w-28"><div className="mb-1 text-xs text-ink/70">{s.used} / {s.seats}</div><Bar value={s.used} max={s.seats} tone={s.used / s.seats < 0.6 ? 'amber' : 'burgundy'} /></div>, sort: (s) => s.used / s.seats },
    { key: 'cost', header: 'Monthly', render: (s) => usd(s.monthly), sort: (s) => s.monthly, hideBelow: 'sm' },
    { key: 'renew', header: 'Renews', render: (s) => <span className="text-ink/70">{date(s.renewal)}</span>, sort: (s) => s.renewal, hideBelow: 'lg' },
    { key: 'status', header: 'Status', render: (s) => <Badge>{s.status}</Badge>, sort: (s) => s.status },
  ]
  const soon = D.subscriptions.filter((s) => new Date(s.renewal).getTime() - D.DEMO_TODAY.getTime() < 45 * 86400000)
  return (
    <div className="space-y-6">
      <PageHead title="Software & subscriptions" desc="Every SaaS application with its owner, seat utilisation, cost and renewal date. Vendor names are fictional." />
      <Stats items={[{ label: 'Applications', value: String(D.subscriptions.length) }, { label: 'Monthly cost', value: usd(D.subscriptions.reduce((s, x) => s + x.monthly, 0)) }, { label: 'Unused seats', value: num(D.subscriptions.reduce((s, x) => s + x.seats - x.used, 0)), tone: 'warn' }, { label: 'Renewing in 45 days', value: String(soon.length), note: soon.map((s) => s.vendor).slice(0, 3).join(', ') }]} />
      <DataTable caption="Software subscriptions" rows={D.subscriptions} columns={cols} search={(s) => `${s.vendor} ${s.category} ${s.owner}`} filters={[{ key: 'cat', label: 'Category', options: uniq(D.subscriptions.map((s) => s.category)).sort(), get: (s) => s.category }, { key: 'status', label: 'Status', options: ['Active', 'Under review', 'Cancelling'], get: (s) => s.status }, { key: 'billing', label: 'Billing', options: ['Monthly', 'Annual'], get: (s) => s.billing }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.vendor ?? ''} subtitle={open && `${open.id} · ${open.category}`}>
        {open && <div className="space-y-6">
          <Fields items={[['Owner', open.owner], ['Billing', open.billing], ['Seats', `${open.used} used of ${open.seats}`], ['Monthly cost', usd(open.monthly)], ['Cost per used seat', usd(open.monthly / open.used, 2)], ['Renewal', date(open.renewal)], ['Status', <Badge key="s">{open.status}</Badge>]]} />
          {open.used / open.seats < 0.6 && <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-700/15">Reducing to {open.used + 2} seats would save about {usd((open.seats - open.used - 2) * (open.monthly / open.seats))} per month.</p>}
          <div className="flex gap-2"><Btn onClick={() => toast(`Demo: review task created for ${open.owner}.`)}>Request owner review</Btn><Btn variant="ghost" onClick={() => toast('Demo: unused seats would be reclaimed at next billing date.')}>Reclaim unused seats</Btn></div>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Usage analytics ---------------- */
export function Analytics() {
  const [metric, setMetric] = useState<'activeUsers' | 'aiRequests' | 'automationRuns'>('aiRequests')
  const labels = D.usageDaily.map((d) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(d.date)))
  const names = { activeUsers: 'Daily active users', aiRequests: 'AI requests', automationRuns: 'Automation runs' }
  const byDept = useMemo(() => D.departments.map((d, i) => ({ d, v: [1900, 6120, 8200, 3900, 19870, 2380, 900, 27430, 2100][i] })).sort((a, b) => b.v - a.v), [])
  return (
    <div className="space-y-6">
      <PageHead title="Usage analytics" desc="Adoption and usage across AI workspaces, agents and automations over the last 30 days." actions={<Btn variant="ghost" onClick={() => {}}><Download className="h-4 w-4" />Export CSV (demo)</Btn>} />
      <Panel title="Trend" action={
        <div role="radiogroup" aria-label="Metric" className="flex gap-1 rounded-xl bg-ivory p-1">
          {(Object.keys(names) as (keyof typeof names)[]).map((k) => <button key={k} type="button" role="radio" aria-checked={metric === k} onClick={() => setMetric(k)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${metric === k ? 'bg-white text-burgundy shadow-sm' : 'text-ink/70'}`}>{names[k]}</button>)}
        </div>
      }>
        <LineChart title={names[metric]} labels={labels} series={[{ name: names[metric], values: D.usageDaily.map((d) => d[metric]), color: '#681D38' }]} />
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="AI requests by department (30 d)">
          <ul className="space-y-3">{byDept.map((x) => <li key={x.d} className="grid grid-cols-[9rem_1fr_4rem] items-center gap-3 text-sm"><span>{x.d}</span><Bar value={x.v} max={byDept[0].v} /><span className="text-right text-ink/70">{num(x.v)}</span></li>)}</ul>
        </Panel>
        <Panel title="Most-used agents (7 d)">
          <ul className="space-y-3">{[...D.agents].sort((a, b) => b.runs7d - a.runs7d).slice(0, 6).map((a) => <li key={a.id} className="grid grid-cols-[9rem_1fr_4rem] items-center gap-3 text-sm"><span>{a.name}</span><Bar value={a.runs7d} max={1204} /><span className="text-right text-ink/70">{num(a.runs7d)}</span></li>)}</ul>
        </Panel>
      </div>
    </div>
  )
}

/* ---------------- Expense & budget ---------------- */
export function Budget() {
  const [month, setMonth] = useState(11)
  const total = D.budgetLines.reduce((s, b) => s + b.actual[month], 0)
  const budget = D.budgetLines.reduce((s, b) => s + b.budget, 0)
  const ytd = D.budgetLines.reduce((s, b) => s + b.actual.slice(0, month + 1).reduce((a, c) => a + c, 0), 0)
  return (
    <div className="space-y-6">
      <PageHead title="Expense & budget management" desc="Technology spend against budget by category and department, with month-by-month history." actions={
        <label className="text-sm"><span className="sr-only">Month</span><select value={month} onChange={(e) => setMonth(Number(e.target.value))} className="rounded-xl border border-burgundy/15 bg-white px-3 py-2">{D.months.map((m, i) => <option key={m} value={i}>{m} 2026</option>)}</select></label>
      } />
      <Stats items={[{ label: `${D.months[month]} spend`, value: usd(total) }, { label: 'Monthly budget', value: usd(budget) }, { label: 'Variance', value: usd(budget - total), note: total > budget ? 'Over budget' : 'Under budget', tone: total > budget ? 'down' : 'up' }, { label: 'Year to date', value: usd(ytd) }]} />
      <Panel title={`By category — ${D.months[month]} 2026`}>
        <table className="w-full text-sm">
          <caption className="sr-only">Spend by category</caption>
          <thead><tr className="text-left text-ink/65"><th scope="col" className="pb-3 font-medium">Category</th><th scope="col" className="pb-3 font-medium">Actual</th><th scope="col" className="hidden pb-3 font-medium sm:table-cell">Budget</th><th scope="col" className="w-1/3 pb-3 font-medium">Utilisation</th></tr></thead>
          <tbody className="divide-y divide-burgundy/10">{D.budgetLines.map((b) => { const a = b.actual[month]; const pct = a / b.budget; return <tr key={b.category}><th scope="row" className="py-3 text-left font-normal">{b.category}</th><td className="py-3">{usd(a)}</td><td className="hidden py-3 text-ink/70 sm:table-cell">{usd(b.budget)}</td><td className="py-3"><div className="flex items-center gap-3"><Bar value={a} max={b.budget} tone={pct > 1 ? 'red' : pct > 0.9 ? 'amber' : 'burgundy'} /><span className={`w-12 text-right text-xs ${pct > 1 ? 'text-red-700' : 'text-ink/70'}`}>{Math.round(pct * 100)}%</span></div></td></tr> })}</tbody>
        </table>
      </Panel>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="AI model usage vs budget"><LineChart title="AI model usage by month" labels={D.months} format={(n) => usd(n)} series={[{ name: 'Actual', values: D.budgetLines[1].actual, color: '#681D38' }, { name: 'Budget', values: D.months.map(() => D.budgetLines[1].budget), color: '#C47B94' }]} height={200} /></Panel>
        <Panel title="By department (this month)">
          <ul className="space-y-3">{D.deptSpend.map((d) => <li key={d.dept} className="grid grid-cols-[8.5rem_1fr_5.5rem] items-center gap-3 text-sm"><span>{d.dept}</span><Bar value={d.actual} max={d.budget} tone={d.actual > d.budget ? 'red' : 'burgundy'} /><span className={`text-right ${d.actual > d.budget ? 'text-red-700' : 'text-ink/70'}`}>{usd(d.actual)}</span></li>)}</ul>
        </Panel>
      </div>
    </div>
  )
}

/* ---------------- Billing ---------------- */
export function Billing() {
  const [open, setOpen] = useState<D.Invoice | null>(null)
  const { toast, node } = useToast()
  const cols: Column<D.Invoice>[] = [
    { key: 'id', header: 'Invoice', render: (i) => i.id, sort: (i) => i.id },
    { key: 'period', header: 'Period', render: (i) => i.period, hideBelow: 'sm' },
    { key: 'issued', header: 'Issued', render: (i) => <span className="text-ink/70">{date(i.issued)}</span>, sort: (i) => i.issued, hideBelow: 'md' },
    { key: 'due', header: 'Due', render: (i) => <span className="text-ink/70">{date(i.due)}</span>, sort: (i) => i.due, hideBelow: 'lg' },
    { key: 'amount', header: 'Amount', render: (i) => usd(i.amount), sort: (i) => i.amount },
    { key: 'status', header: 'Status', render: (i) => <Badge>{i.status}</Badge>, sort: (i) => i.status },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Billing & invoices" desc="Invoices for managed services, project milestones and pass-through usage. Invoice numbers are marked as demonstration records." />
      <Stats items={[{ label: 'Outstanding', value: usd(D.invoices.filter((i) => i.status === 'Due' || i.status === 'Overdue').reduce((s, i) => s + i.amount, 0)) }, { label: 'Overdue', value: usd(D.invoices.filter((i) => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0)), tone: 'down', note: '1 invoice' }, { label: 'Paid (2026)', value: usd(D.invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)) }, { label: 'Next invoice (draft)', value: usd(D.invoices[0].amount) }]} />
      <DataTable caption="Invoices" rows={D.invoices} columns={cols} search={(i) => `${i.id} ${i.period}`} filters={[{ key: 'status', label: 'Status', options: ['Paid', 'Due', 'Overdue', 'Draft'], get: (i) => i.status }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.id ?? ''} subtitle={open && `${open.period} · ${open.status}`}>
        {open && <div className="space-y-6">
          <Fields items={[['Billed to', D.DEMO_ORG], ['Issued', date(open.issued)], ['Due', date(open.due)], ['Status', <Badge key="s">{open.status}</Badge>]]} />
          <table className="w-full rounded-xl bg-white text-sm ring-1 ring-burgundy/10">
            <caption className="sr-only">Invoice lines</caption>
            <tbody className="divide-y divide-burgundy/10">{open.lines.map((l) => <tr key={l.desc}><th scope="row" className="px-4 py-3 text-left font-normal">{l.desc}</th><td className="px-4 py-3 text-right">{usd(l.amount)}</td></tr>)}<tr className="font-semibold"><th scope="row" className="px-4 py-3 text-left">Total</th><td className="px-4 py-3 text-right">{usd(open.amount)}</td></tr></tbody>
          </table>
          <Btn variant="ghost" onClick={() => toast('Demo: PDF download is disabled for demonstration invoices.')}><Download className="h-4 w-4" />Download PDF</Btn>
        </div>}
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Support tickets ---------------- */
export function Tickets() {
  const [rows, setRows] = useState(D.tickets)
  const [open, setOpen] = useState<D.Ticket | null>(null)
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState({ subject: '', priority: 'P3', category: 'Service request', body: '' })
  const [err, setErr] = useState('')
  const { toast, node } = useToast()
  const cols: Column<D.Ticket>[] = [
    { key: 'id', header: 'Ticket', render: (t) => <span><span className="text-ink/65">{t.id}</span> {t.subject}</span>, sort: (t) => t.id },
    { key: 'cat', header: 'Category', render: (t) => t.category, sort: (t) => t.category, hideBelow: 'lg' },
    { key: 'pri', header: 'Priority', render: (t) => <Badge>{t.priority}</Badge>, sort: (t) => t.priority },
    { key: 'assignee', header: 'Team', render: (t) => <span className="text-ink/70">{t.assignee}</span>, hideBelow: 'md' },
    { key: 'updated', header: 'Updated', render: (t) => <span className="text-ink/70">{ago(t.updated)}</span>, sort: (t) => t.updated, hideBelow: 'sm' },
    { key: 'status', header: 'Status', render: (t) => <Badge>{t.status}</Badge>, sort: (t) => t.status },
  ]
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (draft.subject.trim().length < 5) { setErr('Enter a subject of at least 5 characters.'); return }
    const t: D.Ticket = { id: `TCK-${8201 + rows.length - D.tickets.length}`, subject: draft.subject.trim(), category: draft.category as D.Ticket['category'], priority: draft.priority as D.Ticket['priority'], status: 'New', requester: D.people[0].name, assignee: 'Service desk', created: D.iso(D.DEMO_TODAY), slaDue: D.iso(D.DEMO_TODAY), updated: D.iso(D.DEMO_TODAY) }
    setRows((r) => [t, ...r]); setCreating(false); setDraft({ subject: '', priority: 'P3', category: 'Service request', body: '' }); setErr('')
    toast(`Ticket ${t.id} created (demo only — not sent).`)
  }
  return (
    <div className="space-y-6">
      <PageHead title="Support tickets" desc="Incidents, service requests and changes with priority, assignment and service-level timers." actions={<Btn onClick={() => setCreating(true)}><Plus className="h-4 w-4" />New ticket</Btn>} />
      <Stats items={[{ label: 'Open', value: String(rows.filter((t) => !['Resolved', 'Closed'].includes(t.status)).length) }, { label: 'Priority 1 open', value: String(rows.filter((t) => t.priority === 'P1' && !['Resolved', 'Closed'].includes(t.status)).length), tone: 'down' }, { label: 'Waiting on you', value: String(rows.filter((t) => t.status === 'Waiting on client').length), tone: 'warn' }, { label: 'Resolved within SLA (30 d)', value: '94%' }]} />
      <DataTable caption="Support tickets" rows={rows} columns={cols} search={(t) => `${t.id} ${t.subject} ${t.requester}`} filters={[{ key: 'status', label: 'Status', options: ['New', 'In progress', 'Waiting on client', 'Resolved', 'Closed'], get: (t) => t.status }, { key: 'pri', label: 'Priority', options: ['P1', 'P2', 'P3', 'P4'], get: (t) => t.priority }, { key: 'cat', label: 'Category', options: ['Incident', 'Service request', 'Change', 'Question'], get: (t) => t.category }]} onOpen={setOpen} />
      <Drawer open={!!open} onClose={() => setOpen(null)} title={open?.subject ?? ''} subtitle={open && `${open.id} · ${open.category}`}>
        {open && <div className="space-y-6">
          <Fields items={[['Status', <Badge key="s">{open.status}</Badge>], ['Priority', open.priority], ['Requester', open.requester], ['Assigned team', open.assignee], ['Created', dateTime(open.created)], ['Response due', dateTime(open.slaDue)]]} />
          <Panel title="Conversation">
            <ol className="space-y-4 text-sm">
              <li><p className="font-medium">{open.requester} <span className="font-normal text-ink/65">· {dateTime(open.created)}</span></p><p className="mt-1 text-ink/75">Raising this for {open.subject.toLowerCase()}. Please advise on next steps.</p></li>
              {open.status !== 'New' && <li><p className="font-medium">{open.assignee} <span className="font-normal text-ink/65">· {dateTime(open.updated)}</span></p><p className="mt-1 text-ink/75">{open.status === 'Waiting on client' ? 'We need confirmation of the affected users before proceeding. Could you reply with the list?' : open.status === 'In progress' ? 'Acknowledged — we are investigating and will update within the response target.' : 'Resolved. The change has been applied and verified. Reopen this ticket if the issue returns.'}</p></li>}
            </ol>
          </Panel>
          <Btn variant="ghost" onClick={() => toast('Demo: replies are not sent.')}>Add reply</Btn>
        </div>}
      </Drawer>
      <Drawer open={creating} onClose={() => setCreating(false)} title="New support ticket" subtitle="Demonstration form — nothing is sent.">
        <form onSubmit={submit} className="space-y-5" noValidate>
          <div><label htmlFor="t-subj" className="label">Subject</label><input id="t-subj" className={`field mt-2 ${err ? 'field-invalid' : ''}`} value={draft.subject} onChange={(e) => { setDraft({ ...draft, subject: e.target.value }); setErr('') }} aria-invalid={!!err || undefined} aria-describedby={err ? 't-err' : undefined} />{err && <p id="t-err" className="mt-1.5 text-sm text-red-800">{err}</p>}</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="t-cat" className="label">Category</label><select id="t-cat" className="field mt-2" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{['Incident', 'Service request', 'Change', 'Question'].map((o) => <option key={o}>{o}</option>)}</select></div>
            <div><label htmlFor="t-pri" className="label">Priority</label><select id="t-pri" className="field mt-2" value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: e.target.value })}>{['P1', 'P2', 'P3', 'P4'].map((o) => <option key={o}>{o}</option>)}</select></div>
          </div>
          <div><label htmlFor="t-body" className="label">Details</label><textarea id="t-body" rows={5} className="field mt-2" value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} /></div>
          <Btn type="submit">Create ticket</Btn>
        </form>
      </Drawer>
      {node}
    </div>
  )
}

/* ---------------- Activity logs ---------------- */
export function Activity() {
  const cols: Column<D.LogEntry>[] = [
    { key: 'at', header: 'Time', render: (l) => <span className="whitespace-nowrap text-ink/70">{dateTime(l.at)}</span>, sort: (l) => l.at },
    { key: 'actor', header: 'Actor', render: (l) => <span><Badge tone={l.actorType === 'user' ? 'rose' : l.actorType === 'agent' ? 'blue' : 'grey'}>{l.actorType}</Badge> <span className="ml-1">{l.actor}</span></span> },
    { key: 'action', header: 'Event', render: (l) => <span>{l.action} <span className="text-ink/65">· {l.target}</span></span> },
    { key: 'ip', header: 'IP address', render: (l) => <span className="font-mono text-xs text-ink/65">{l.ip}</span>, hideBelow: 'lg' },
    { key: 'sev', header: 'Severity', render: (l) => <Badge>{l.severity}</Badge>, sort: (l) => l.severity, hideBelow: 'sm' },
  ]
  return (
    <div className="space-y-6">
      <PageHead title="Activity logs" desc="An immutable record of administrative, agent, automation and system events. IP addresses use documentation ranges." />
      <DataTable caption="Activity log" rows={D.activity} columns={cols} pageSize={20} search={(l) => `${l.actor} ${l.action} ${l.target}`} filters={[{ key: 'type', label: 'Actor', options: ['user', 'agent', 'automation', 'system'], get: (l) => l.actorType }, { key: 'sev', label: 'Severity', options: ['info', 'warning', 'error'], get: (l) => l.severity }]} initialSort={{ key: 'at', dir: 'desc' }} />
    </div>
  )
}

/* ---------------- Settings ---------------- */
export function Settings() {
  const [s, setS] = useState({ orgName: D.DEMO_ORG, domain: 'meridianarc.example', sso: true, mfa: true, sessionHours: '12', residency: 'EU (West)', redact: true, retention: '90', notifyEmail: 'it-admin@meridianarc.example', weekly: true, budgetAlerts: true })
  const [saved, setSaved] = useState(false)
  const { toast, node } = useToast()
  const set = (k: keyof typeof s, v: string | boolean) => { setS({ ...s, [k]: v }); setSaved(false) }
  const toggle = (k: keyof typeof s, label: string, desc: string) => (
    <div key={k} className="flex items-start justify-between gap-6 py-4">
      <div><p className="font-medium text-ink" id={`lbl-${k}`}>{label}</p><p className="mt-0.5 text-sm text-ink/65">{desc}</p></div>
      <button type="button" role="switch" aria-checked={Boolean(s[k])} aria-labelledby={`lbl-${k}`} onClick={() => set(k, !s[k])} className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${s[k] ? 'bg-burgundy' : 'bg-platinum'}`}><span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition ${s[k] ? 'translate-x-6' : 'translate-x-1'}`} /></button>
    </div>
  )
  return (
    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSaved(true); toast('Demo: settings validated. Nothing is stored.') }}>
      <PageHead title="Organisation settings" desc="Identity, security, data and notification settings for the organisation." actions={<Btn type="submit">{saved ? <><Check className="h-4 w-4" />Saved (demo)</> : 'Save settings'}</Btn>} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Organisation">
          <div className="space-y-4">
            <div><label htmlFor="s-name" className="label">Organisation name</label><input id="s-name" className="field mt-2" value={s.orgName} onChange={(e) => set('orgName', e.target.value)} /></div>
            <div><label htmlFor="s-dom" className="label">Primary domain</label><input id="s-dom" className="field mt-2" value={s.domain} onChange={(e) => set('domain', e.target.value)} /></div>
            <div><label htmlFor="s-notify" className="label">Administrative notifications e-mail</label><input id="s-notify" type="email" className="field mt-2" value={s.notifyEmail} onChange={(e) => set('notifyEmail', e.target.value)} /></div>
          </div>
        </Panel>
        <Panel title="Security">
          <div className="divide-y divide-burgundy/10">
            {toggle('sso', 'Require single sign-on', 'Users must sign in through the organisation’s identity provider.')}
            {toggle('mfa', 'Enforce multi-factor authentication', 'Applies to all users, including administrators.')}
            <div className="py-4"><label htmlFor="s-sess" className="label">Session length</label><select id="s-sess" className="field mt-2" value={s.sessionHours} onChange={(e) => set('sessionHours', e.target.value)}>{['4', '8', '12', '24'].map((h) => <option key={h} value={h}>{h} hours</option>)}</select></div>
          </div>
        </Panel>
        <Panel title="AI data controls">
          <div className="divide-y divide-burgundy/10">
            {toggle('redact', 'Redact personal data before model calls', 'Names, e-mail addresses and identifiers are masked.')}
            <div className="py-4"><label htmlFor="s-res" className="label">Data residency</label><select id="s-res" className="field mt-2" value={s.residency} onChange={(e) => set('residency', e.target.value)}>{['EU (West)', 'Middle East (Central)', 'US (East)'].map((r) => <option key={r}>{r}</option>)}</select></div>
            <div className="py-4"><label htmlFor="s-ret" className="label">Prompt and response retention</label><select id="s-ret" className="field mt-2" value={s.retention} onChange={(e) => set('retention', e.target.value)}>{['0', '30', '90', '365'].map((d) => <option key={d} value={d}>{d === '0' ? 'Do not retain' : `${d} days`}</option>)}</select></div>
          </div>
        </Panel>
        <Panel title="Notifications">
          <div className="divide-y divide-burgundy/10">
            {toggle('weekly', 'Weekly executive digest', 'Summary of spend, adoption and incidents every Monday.')}
            {toggle('budgetAlerts', 'Budget alerts', 'Notify finance contacts at 80% and 100% of any budget.')}
          </div>
        </Panel>
      </div>
      <p className="flex items-center gap-2 text-sm text-ink/65"><Sparkles className="h-4 w-4" aria-hidden />Settings in this demonstration reset when you leave the page.</p>
      {node}
    </form>
  )
}
