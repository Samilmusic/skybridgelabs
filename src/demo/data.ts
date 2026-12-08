// Fictional demonstration data. Deterministic (seeded) so server and browser render identical markup.
// No record here describes a real organisation, person, product or transaction.

export const DEMO_ORG = 'Meridian Arc Holdings'
export const DEMO_TODAY = new Date('2026-12-08T09:00:00Z')

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const r = rng(20261208)
const pick = <T,>(a: readonly T[]) => a[Math.floor(r() * a.length)]
const int = (min: number, max: number) => Math.floor(min + r() * (max - min + 1))
const daysAgo = (d: number, h = 0) => new Date(DEMO_TODAY.getTime() - d * 86400000 - h * 3600000)
export const iso = (d: Date) => d.toISOString()

const first = ['Aisha', 'Omar', 'Lena', 'Marco', 'Priya', 'Daniel', 'Yuki', 'Sofia', 'Karim', 'Hannah', 'Ravi', 'Elena', 'Tomás', 'Mei', 'Jonas', 'Fatima', 'Lucas', 'Nadia', 'Ethan', 'Amara', 'Felix', 'Zara', 'Mateo', 'Ingrid', 'Samir', 'Chloe', 'Arjun', 'Leila', 'Noah', 'Rania']
const last = ['Haddad', 'Lindqvist', 'Moreau', 'Kapoor', 'Okafor', 'Tanaka', 'Rossi', 'Mansour', 'Becker', 'Iyer', 'Novak', 'Alvarez', 'Chen', 'Weber', 'Rahman', 'Silva', 'Petrov', 'Nakamura', 'Duarte', 'Khalil', 'Fischer', 'Osei', 'Varga', 'Ibrahim']
export const departments = ['Executive', 'Finance', 'Operations', 'Sales', 'Customer Service', 'Legal', 'People', 'Engineering', 'Marketing'] as const
export type Dept = (typeof departments)[number]
export const roles = ['Organisation admin', 'Workspace admin', 'Finance viewer', 'Member', 'Auditor'] as const

export type Person = { id: string; name: string; email: string; dept: Dept; role: (typeof roles)[number]; status: 'Active' | 'Invited' | 'Suspended'; lastActive: string; mfa: boolean; title: string }
const titles: Record<Dept, string[]> = {
  Executive: ['Chief Executive Officer', 'Chief Operating Officer', 'Chief Financial Officer'],
  Finance: ['Financial Controller', 'Accounts Payable Lead', 'Financial Analyst'],
  Operations: ['Operations Manager', 'Process Analyst', 'Logistics Coordinator'],
  Sales: ['Sales Director', 'Account Executive', 'Sales Operations Analyst'],
  'Customer Service': ['Service Desk Lead', 'Customer Support Specialist'],
  Legal: ['General Counsel', 'Contracts Manager', 'Paralegal'],
  People: ['Head of People', 'HR Business Partner'],
  Engineering: ['Engineering Manager', 'Software Engineer', 'Data Engineer'],
  Marketing: ['Marketing Lead', 'Content Strategist'],
}
export const people: Person[] = Array.from({ length: 64 }, (_, i) => {
  const fn = first[i % first.length], ln = last[(i * 7) % last.length]
  const dept = departments[i < 3 ? 0 : (i * 5) % departments.length]
  const status = i % 23 === 7 ? 'Invited' : i % 31 === 11 ? 'Suspended' : 'Active'
  return {
    id: `USR-${String(1000 + i)}`,
    name: `${fn} ${ln}`,
    email: `${fn.toLowerCase().replace(/[^a-z]/g, '')}.${ln.toLowerCase()}@meridianarc.example`,
    dept,
    role: i === 0 || i === 4 ? 'Organisation admin' : i % 9 === 2 ? 'Workspace admin' : dept === 'Finance' && i % 2 ? 'Finance viewer' : i % 17 === 5 ? 'Auditor' : 'Member',
    status,
    lastActive: iso(daysAgo(status === 'Invited' ? 30 : int(0, 12), int(0, 20))),
    mfa: status !== 'Invited' && i % 13 !== 6,
    title: pick(titles[dept]),
  }
})

export type Workspace = { id: string; name: string; dept: Dept | 'All staff'; models: string[]; seats: number; activeSeats: number; requests30d: number; budget: number; spend: number; status: 'Active' | 'Pilot' | 'Paused'; retention: string; sources: string[] }
export const workspaces: Workspace[] = [
  { id: 'WS-01', name: 'Company assistant', dept: 'All staff', models: ['General model (large)', 'General model (fast)'], seats: 220, activeSeats: 187, requests30d: 48210, budget: 4200, spend: 3610, status: 'Active', retention: '30 days', sources: ['Intranet', 'Policy library'] },
  { id: 'WS-02', name: 'Finance analysis', dept: 'Finance', models: ['General model (large)'], seats: 24, activeSeats: 21, requests30d: 6120, budget: 900, spend: 812, status: 'Active', retention: '90 days', sources: ['Management accounts', 'Supplier contracts'] },
  { id: 'WS-03', name: 'Contract review', dept: 'Legal', models: ['Long-context model'], seats: 12, activeSeats: 11, requests30d: 2380, budget: 1100, spend: 1190, status: 'Active', retention: '1 year', sources: ['Contract repository', 'Clause playbook'] },
  { id: 'WS-04', name: 'Service desk copilot', dept: 'Customer Service', models: ['General model (fast)'], seats: 46, activeSeats: 44, requests30d: 19870, budget: 1500, spend: 1288, status: 'Active', retention: '30 days', sources: ['Knowledge base', 'Ticket history'] },
  { id: 'WS-05', name: 'Engineering assistant', dept: 'Engineering', models: ['Code model', 'General model (large)'], seats: 38, activeSeats: 35, requests30d: 27430, budget: 2200, spend: 2051, status: 'Active', retention: '30 days', sources: ['Code repositories', 'Architecture docs'] },
  { id: 'WS-06', name: 'Sales research', dept: 'Sales', models: ['General model (large)', 'Web search tool'], seats: 30, activeSeats: 12, requests30d: 1940, budget: 600, spend: 214, status: 'Pilot', retention: '30 days', sources: ['CRM', 'Product sheets'] },
]

export type Agent = { id: string; name: string; purpose: string; autonomy: 'Approval on every action' | 'Approval for consequential actions' | 'Autonomous (low risk)'; status: 'Production' | 'Pilot' | 'Paused'; runs7d: number; success: number; avgCost: number; evalScore: number; owner: string; tools: string[]; pending: number }
export const agents: Agent[] = [
  { id: 'AG-101', name: 'Support triage', purpose: 'Classifies inbound tickets, gathers account context and drafts first responses.', autonomy: 'Approval for consequential actions', status: 'Production', runs7d: 1204, success: 97.4, avgCost: 0.041, evalScore: 94, owner: people[12].name, tools: ['Ticketing (read/write)', 'Knowledge search', 'CRM (read)'], pending: 2 },
  { id: 'AG-102', name: 'Invoice matching', purpose: 'Matches supplier invoices to purchase orders and prepares exceptions.', autonomy: 'Approval for consequential actions', status: 'Production', runs7d: 862, success: 96.1, avgCost: 0.028, evalScore: 92, owner: people[5].name, tools: ['ERP (read)', 'Document extraction', 'AP queue (write)'], pending: 5 },
  { id: 'AG-103', name: 'Lead research', purpose: 'Researches inbound companies from approved sources and fills CRM fields with citations.', autonomy: 'Approval on every action', status: 'Pilot', runs7d: 143, success: 89.5, avgCost: 0.112, evalScore: 86, owner: people[21].name, tools: ['Web search (approved domains)', 'CRM (write, draft)'], pending: 9 },
  { id: 'AG-104', name: 'Contract intake', purpose: 'Extracts parties, dates and obligations from new contracts into the repository.', autonomy: 'Approval on every action', status: 'Pilot', runs7d: 61, success: 91.8, avgCost: 0.19, evalScore: 91, owner: people[16].name, tools: ['Document extraction', 'Contract repository (draft)'], pending: 3 },
  { id: 'AG-105', name: 'Joiner provisioning', purpose: 'Prepares accounts, groups and checklists for new starters across systems.', autonomy: 'Approval for consequential actions', status: 'Production', runs7d: 9, success: 100, avgCost: 0.064, evalScore: 97, owner: people[24].name, tools: ['Identity provider (write)', 'HR system (read)', 'Ticketing'], pending: 1 },
  { id: 'AG-106', name: 'Bank reconciliation', purpose: 'Matches bank lines to ledger entries and proposes journal adjustments.', autonomy: 'Approval on every action', status: 'Production', runs7d: 35, success: 93.2, avgCost: 0.087, evalScore: 93, owner: people[5].name, tools: ['Bank feed (read)', 'General ledger (draft)'], pending: 4 },
  { id: 'AG-107', name: 'Knowledge-base gardener', purpose: 'Flags outdated articles and proposes edits based on resolved tickets.', autonomy: 'Autonomous (low risk)', status: 'Production', runs7d: 28, success: 98.9, avgCost: 0.033, evalScore: 95, owner: people[12].name, tools: ['Knowledge base (suggest)', 'Ticket history (read)'], pending: 0 },
  { id: 'AG-108', name: 'Renewal reminder', purpose: 'Reviews upcoming subscription renewals and prepares owner review tasks.', autonomy: 'Autonomous (low risk)', status: 'Production', runs7d: 7, success: 100, avgCost: 0.012, evalScore: 98, owner: people[4].name, tools: ['Subscription register (read)', 'Task manager (write)'], pending: 0 },
  { id: 'AG-109', name: 'Customer refund review', purpose: 'Assesses refund requests against policy and prepares a recommendation.', autonomy: 'Approval on every action', status: 'Paused', runs7d: 0, success: 84.0, avgCost: 0.058, evalScore: 79, owner: people[30].name, tools: ['Order system (read)', 'Payments (none)'], pending: 0 },
]

export type AgentRun = { id: string; agent: string; started: string; durationS: number; outcome: 'Completed' | 'Awaiting approval' | 'Escalated' | 'Failed'; steps: number; cost: number }
const pendingRuns: AgentRun[] = agents.flatMap((a, ai) => Array.from({ length: a.pending }, (_, k) => ({ id: `RUN-${48300 - ai * 10 - k}`, agent: a.name, started: iso(daysAgo(0, 0.4 + k * 1.3 + ai * 0.2)), durationS: int(20, 180), outcome: 'Awaiting approval' as const, steps: int(4, 12), cost: +(a.avgCost * (0.7 + r() * 0.6)).toFixed(3) })))
export const agentRuns: AgentRun[] = [
  ...pendingRuns,
  ...Array.from({ length: 80 }, (_, i) => {
    const a = agents[i % 8]
    const o: AgentRun['outcome'] = i % 19 === 3 ? 'Failed' : i % 7 === 2 ? 'Escalated' : 'Completed'
    return { id: `RUN-${48210 - i}`, agent: a.name, started: iso(daysAgo(0, 2 + i * 1.7)), durationS: int(8, 240), outcome: o, steps: int(3, 14), cost: +(a.avgCost * (0.6 + r() * 0.9)).toFixed(3) }
  }),
]

const systems = ['ERP', 'CRM', 'Ticketing', 'E-mail', 'Accounting', 'HR system', 'Identity provider', 'Data warehouse', 'Document store', 'E-commerce', 'Warehouse system', 'Payments']
const autoNames = ['New order to ERP sales order', 'Supplier invoice capture', 'Closed-won deal to project setup', 'Leaver access removal', 'Joiner account request', 'Monthly management pack', 'Stock level alert', 'Overdue invoice reminder', 'Expense report approval', 'Contract renewal notice', 'Ticket escalation to on-call', 'Customer onboarding checklist', 'Daily cash position report', 'Purchase order approval', 'Timesheet reminder', 'Lead assignment', 'Returns authorisation', 'Shipment delay notification', 'Vendor onboarding', 'Credit-limit review', 'Weekly KPI digest', 'Access review campaign', 'Backup verification report', 'Licence reclamation']
export type Automation = { id: string; name: string; trigger: 'Event' | 'Schedule' | 'Webhook' | 'Manual'; from: string; to: string; owner: string; runs30d: number; success: number; lastRun: string; status: 'Healthy' | 'Degraded' | 'Failing' | 'Disabled'; exceptions: number }
export const automations: Automation[] = autoNames.map((n, i) => {
  const status = i === 6 ? 'Failing' : i % 8 === 3 ? 'Degraded' : i === 19 ? 'Disabled' : 'Healthy'
  return { id: `AUT-${300 + i}`, name: n, trigger: pick(['Event', 'Event', 'Schedule', 'Webhook', 'Manual'] as const), from: pick(systems), to: pick(systems), owner: people[(i * 3 + 4) % people.length].name, runs30d: status === 'Disabled' ? 0 : int(20, 4800), success: status === 'Failing' ? 61.3 : status === 'Degraded' ? +(88 + r() * 6).toFixed(1) : +(98 + r() * 2).toFixed(1), lastRun: iso(daysAgo(0, int(0, 30))), status, exceptions: status === 'Healthy' ? int(0, 2) : int(4, 26) }
})

const resTypes = ['Container service', 'Managed database', 'Object storage', 'Serverless functions', 'Load balancer', 'Virtual machine', 'Cache cluster', 'Message queue', 'Data warehouse', 'CDN distribution'] as const
export type CloudResource = { id: string; name: string; type: (typeof resTypes)[number]; env: 'Production' | 'Staging' | 'Development'; account: string; region: string; monthlyCost: number; health: 'Healthy' | 'Warning' | 'Critical'; utilisation: number; app: string }
const apps = ['Customer portal', 'Order platform', 'Data platform', 'Internal tools', 'AI gateway', 'Shared services']
export const cloudResources: CloudResource[] = Array.from({ length: 36 }, (_, i) => {
  const env = (['Production', 'Production', 'Staging', 'Development'] as const)[i % 4]
  const type = resTypes[(i * 3) % resTypes.length]
  const app = apps[i % apps.length]
  return { id: `RES-${700 + i}`, name: `${app.toLowerCase().replace(/ /g, '-')}-${type.split(' ')[0].toLowerCase()}-${env.slice(0, 4).toLowerCase()}-${i % 3 + 1}`, type, env, account: env === 'Production' ? 'Production account' : env === 'Staging' ? 'Staging account' : 'Sandbox account', region: pick(['Middle East (Central)', 'EU (West)', 'US (East)']), monthlyCost: Math.round((env === 'Production' ? 900 : 180) * (0.3 + r() * 2.2)), health: i === 9 ? 'Critical' : i % 11 === 4 ? 'Warning' : 'Healthy', utilisation: int(env === 'Development' ? 3 : 18, 92), app }
})

const vendors = ['Chatwell', 'Ledgerline', 'Docuvault', 'Pipewise', 'Formstack One', 'Brightdesk', 'Notably', 'Shiftboard', 'Quillnote', 'Northlight CRM', 'Cobalt HR', 'Vantage BI', 'Signflow', 'Mailcraft', 'Taskloom', 'Securepass', 'Meetly', 'Designhaus', 'Codebay', 'Trackpoint', 'Payroll Plus', 'Expensa', 'Archivio', 'Linguo', 'Datadyne', 'Plannery', 'Surveyo', 'Helpwave']
const cats = ['Collaboration', 'Finance', 'Document management', 'Sales', 'Forms', 'Support', 'Knowledge', 'Workforce', 'Productivity', 'Sales', 'HR', 'Analytics', 'Legal', 'Marketing', 'Project management', 'Security', 'Collaboration', 'Design', 'Engineering', 'Analytics', 'HR', 'Finance', 'Document management', 'Productivity', 'Engineering', 'Project management', 'Marketing', 'Support']
export type Subscription = { id: string; vendor: string; category: string; owner: string; seats: number; used: number; monthly: number; billing: 'Monthly' | 'Annual'; renewal: string; status: 'Active' | 'Under review' | 'Cancelling' }
export const subscriptions: Subscription[] = vendors.map((v, i) => {
  const seats = pick([5, 10, 15, 25, 40, 60, 120, 220])
  const used = Math.max(1, Math.round(seats * (0.45 + r() * 0.55)))
  return { id: `SUB-${500 + i}`, vendor: v, category: cats[i], owner: people[(i * 5 + 1) % people.length].name, seats, used, monthly: Math.round(seats * pick([6, 9, 12, 15, 22, 35, 48])), billing: i % 3 === 0 ? 'Monthly' : 'Annual', renewal: iso(daysAgo(-int(4, 330))), status: used / seats < 0.6 ? 'Under review' : i === 17 ? 'Cancelling' : 'Active' }
})

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const budgetLines = [
  { category: 'Software subscriptions', budget: 34000, actual: [29800, 30120, 30410, 30900, 31050, 31200, 31380, 31420, 31600, 31750, 31420, 31420] },
  { category: 'AI model usage', budget: 10000, actual: [3100, 3600, 4400, 5200, 5900, 6400, 7100, 7600, 8100, 8600, 8960, 9165] },
  { category: 'Cloud infrastructure', budget: 24000, actual: [19800, 20100, 20900, 21400, 21000, 21600, 22300, 22800, 22100, 22400, 22105, 22380] },
  { category: 'Managed services', budget: 18500, actual: [18500, 18500, 18500, 18500, 18500, 18500, 18500, 18500, 18500, 18500, 18500, 18500] },
  { category: 'Project delivery', budget: 22000, actual: [12000, 24000, 26000, 18000, 9000, 22000, 31000, 16000, 14000, 21000, 19500, 8000] },
]
export const deptSpend = departments.map((d, i) => ({ dept: d, budget: [9000, 14000, 16000, 12000, 11000, 7000, 5000, 21000, 8000][i], actual: [8100, 12900, 17300, 10400, 10950, 7600, 3900, 19800, 6100][i] }))

export type Invoice = { id: string; period: string; issued: string; due: string; amount: number; status: 'Paid' | 'Due' | 'Overdue' | 'Draft'; lines: { desc: string; amount: number }[] }
export const invoices: Invoice[] = Array.from({ length: 12 }, (_, i) => {
  const m = 11 - i
  const lines = [
    { desc: 'Managed technology services — monthly fee', amount: 18500 },
    { desc: 'AI model usage (pass-through at cost)', amount: budgetLines[1].actual[m] },
    { desc: 'Project delivery — statement of work milestones', amount: budgetLines[4].actual[m] },
  ]
  const amount = lines.reduce((s, l) => s + l.amount, 0)
  return { id: `DEMO-INV-2026-${String(m + 1).padStart(2, '0')}`, period: `${months[m]} 2026`, issued: iso(new Date(Date.UTC(2026, m, 1))), due: iso(new Date(Date.UTC(2026, m, 31))), amount, status: i === 0 ? 'Draft' : i === 1 ? 'Due' : i === 2 ? 'Overdue' : 'Paid', lines }
})

const subjects = ['Cannot access contract review workspace', 'Automation “Stock level alert” failing since 06:00', 'Request: new AI workspace for Marketing', 'Licence request for Vantage BI', 'Invoice extraction missing VAT field', 'Slow response from customer portal', 'Add approver to purchase order workflow', 'MFA reset for travelling user', 'Agent drafted reply in wrong language', 'Increase AI budget for Finance analysis', 'Offboard leaver — access removal', 'New joiner starting Monday', 'Report: weekly KPI digest shows blank chart', 'Question about model data retention', 'Staging database at 91% storage', 'Request: connect HR system to identity provider', 'Change renewal owner for Docuvault', 'Unable to upload document to portal', 'Evaluate new contract-intake rules', 'Security alert: unusual sign-in location']
export type Ticket = { id: string; subject: string; category: 'Incident' | 'Service request' | 'Change' | 'Question'; priority: 'P1' | 'P2' | 'P3' | 'P4'; status: 'New' | 'In progress' | 'Waiting on client' | 'Resolved' | 'Closed'; requester: string; assignee: string; created: string; slaDue: string; updated: string }
export const tickets: Ticket[] = Array.from({ length: 46 }, (_, i) => {
  const subject = subjects[i % subjects.length]
  const category = /fail|slow|alert|Cannot|Unable|blank|wrong|missing|91%/.test(subject) ? 'Incident' : /Request|request|New joiner|Offboard|Licence|Add approver|Increase/.test(subject) ? 'Service request' : /Change|Evaluate/.test(subject) ? 'Change' : 'Question'
  const priority = /Security|failing|Cannot access/.test(subject) ? 'P1' : category === 'Incident' ? 'P2' : i % 3 ? 'P3' : 'P4'
  const age = i * 0.9
  const status = i < 6 ? (i % 2 ? 'New' : 'In progress') : i < 14 ? pick(['In progress', 'Waiting on client'] as const) : i < 40 ? 'Resolved' : 'Closed'
  const createdAt = daysAgo(age, int(0, 8))
  return { id: `TCK-${8200 - i}`, subject, category, priority, status, requester: people[(i * 7 + 3) % people.length].name, assignee: pick(['Service desk', 'Cloud operations', 'AI operations', 'Automation team', 'Identity & access']), created: iso(createdAt), slaDue: iso(new Date(createdAt.getTime() + ({ P1: 4, P2: 8, P3: 24, P4: 72 } as const)[priority] * 3600000)), updated: iso(daysAgo(Math.max(0, age - 0.5), 1)) }
})

const actions = [
  ['user', 'signed in', 'Client portal'], ['user', 'changed role', 'User permissions'], ['agent', 'completed run', 'Support triage'], ['agent', 'requested approval', 'Invoice matching'], ['automation', 'run succeeded', 'New order to ERP sales order'],
  ['automation', 'run failed', 'Stock level alert'], ['system', 'renewal reminder sent', 'Docuvault'], ['user', 'created workspace', 'Sales research'], ['user', 'approved action', 'Bank reconciliation'], ['system', 'budget threshold reached', 'AI model usage'],
  ['user', 'invited user', 'Team management'], ['agent', 'escalated to human', 'Lead research'], ['system', 'deployment completed', 'Customer portal'], ['user', 'exported report', 'Usage analytics'], ['user', 'updated setting', 'Data retention'],
] as const
export type LogEntry = { id: string; at: string; actorType: 'user' | 'agent' | 'automation' | 'system'; actor: string; action: string; target: string; ip: string; severity: 'info' | 'warning' | 'error' }
export const activity: LogEntry[] = Array.from({ length: 140 }, (_, i) => {
  const [t, action, target] = actions[(i * 7) % actions.length]
  return { id: `EVT-${990000 - i}`, at: iso(daysAgo(0, i * 0.55)), actorType: t, actor: t === 'user' ? people[(i * 11) % people.length].name : t === 'agent' ? 'Agent ' + agents[i % agents.length].id : t === 'automation' ? 'Automation engine' : 'Platform', action, target, ip: t === 'user' ? `203.0.113.${int(2, 250)}` : '—', severity: /failed/.test(action) ? 'error' : /threshold|escalated/.test(action) ? 'warning' : 'info' }
})

export const permissionsList = [
  { key: 'org.manage', label: 'Manage organisation settings', group: 'Organisation' },
  { key: 'users.manage', label: 'Invite and remove users', group: 'Organisation' },
  { key: 'roles.assign', label: 'Assign roles', group: 'Organisation' },
  { key: 'ws.create', label: 'Create AI workspaces', group: 'AI' },
  { key: 'ws.use', label: 'Use assigned AI workspaces', group: 'AI' },
  { key: 'agents.approve', label: 'Approve agent actions', group: 'AI' },
  { key: 'agents.configure', label: 'Configure agents', group: 'AI' },
  { key: 'auto.manage', label: 'Manage automations', group: 'Operations' },
  { key: 'tickets.create', label: 'Create support tickets', group: 'Operations' },
  { key: 'billing.view', label: 'View invoices and spend', group: 'Finance' },
  { key: 'budget.edit', label: 'Edit budgets', group: 'Finance' },
  { key: 'logs.view', label: 'View activity logs', group: 'Governance' },
]
export const defaultMatrix: Record<string, string[]> = {
  'Organisation admin': permissionsList.map((p) => p.key),
  'Workspace admin': ['ws.create', 'ws.use', 'agents.approve', 'agents.configure', 'tickets.create', 'logs.view'],
  'Finance viewer': ['ws.use', 'tickets.create', 'billing.view'],
  Member: ['ws.use', 'tickets.create'],
  Auditor: ['billing.view', 'logs.view'],
}

export const usageDaily = Array.from({ length: 30 }, (_, i) => {
  const d = daysAgo(29 - i)
  const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6
  return { date: iso(d), activeUsers: weekend ? int(40, 70) : int(260, 330), aiRequests: weekend ? int(500, 900) : int(3400, 4300), automationRuns: weekend ? int(900, 1300) : int(2600, 3400) }
})
