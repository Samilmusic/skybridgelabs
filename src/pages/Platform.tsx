import { Link } from 'react-router-dom'
import { Gauge, Sparkles, Users, ShieldCheck, Bot, Workflow, Cloud, Boxes, LineChart, Wallet, Receipt, LifeBuoy, ScrollText, Settings2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'

const groups = [
  { name: 'Intelligence', modules: [
    { icon: Sparkles, t: 'AI workspaces', b: 'Workspaces per department with approved models, data connections, seat allocation and usage limits.' },
    { icon: Bot, t: 'AI agent management', b: 'Inventory of agents with status, autonomy level, run history, approval queues and evaluation scores.' },
    { icon: Workflow, t: 'Automation workflows', b: 'Every automation with its trigger, owner, success rate, last run and exception queue.' },
  ] },
  { name: 'Operations', modules: [
    { icon: Cloud, t: 'Cloud infrastructure', b: 'Environments, resources, health checks and cost by account, application and team.' },
    { icon: Boxes, t: 'Software & subscriptions', b: 'Register of SaaS tools with owners, renewal dates, seats assigned and seats used.' },
    { icon: LifeBuoy, t: 'Support tickets', b: 'Requests and incidents with priority, status, assignee and service-level timers.' },
  ] },
  { name: 'Governance', modules: [
    { icon: Users, t: 'Team management', b: 'People, departments and their access to workspaces and applications.' },
    { icon: ShieldCheck, t: 'User permissions', b: 'Role-based permission matrix with audit of every change.' },
    { icon: ScrollText, t: 'Activity logs', b: 'Searchable log of administrative, agent and automation events.' },
    { icon: Settings2, t: 'Organisation settings', b: 'Identity provider, security policies, data residency and notification preferences.' },
  ] },
  { name: 'Finance', modules: [
    { icon: Gauge, t: 'Executive overview', b: 'One screen for leadership: adoption, spend, service health and items needing a decision.' },
    { icon: LineChart, t: 'Usage analytics', b: 'Adoption and usage trends for AI, software and automation by team.' },
    { icon: Wallet, t: 'Expense & budget management', b: 'Budgets by category and department, with forecasts and alerts.' },
    { icon: Receipt, t: 'Billing & invoices', b: 'Invoices, payment status and line-item detail for services and pass-through costs.' },
  ] },
]

export default function Platform() {
  return (
    <>
      <PageHero
        crumbs={[{ to: '/platform', label: 'Platform' }]}
        title="Every system we run for you, in one operational view."
        lede="As organisations adopt more AI tools, agents, automations and SaaS, the hardest question becomes simple to ask and difficult to answer: what are we running, who uses it, what does it cost, and is it working? The Sky Bridge Labs operations platform is designed to answer it."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/demo" className="btn-ivory">Open the interactive demo</Link>
          <Link to="/solutions/managed-technology" className="btn-ghost-dark">Managed technology services</Link>
        </div>
      </PageHero>

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 className="display-lg text-burgundy-deep lg:col-span-6">Fourteen modules, four concerns.</h2>
            <p className="text-ink/70 lg:col-span-5 lg:col-start-8 lg:pt-3">Each module in the demonstration is fully navigable, with searchable tables, filters and record detail views.</p>
          </div>
          <div className="mt-14 space-y-12">
            {groups.map((g) => (
              <div key={g.name} className="grid gap-6 border-t hairline pt-8 lg:grid-cols-12">
                <h3 className="font-display text-2xl text-burgundy lg:col-span-3">{g.name}</h3>
                <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-9">
                  {g.modules.map((m) => (
                    <li key={m.t} className="flex gap-4">
                      <m.icon className="mt-1 h-5 w-5 shrink-0 text-burgundy" aria-hidden />
                      <div><p className="font-medium text-ink">{m.t}</p><p className="mt-1 text-[0.95rem] text-ink/65">{m.b}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display-md lg:col-span-5">Operational services and illustrative demonstration — clearly separated.</h2>
          <div className="space-y-5 text-ivory/70 lg:col-span-6 lg:col-start-7">
            <p><strong className="text-ivory">The interactive demo</strong> is a working prototype that runs entirely in your browser. Every organisation, person, amount and record in it is fictional demonstration data. Nothing you do in it is saved or sent anywhere.</p>
            <p><strong className="text-ivory">Operational services</strong> — the work we deliver to clients — are defined in written agreements. Reporting and visibility for a managed-service client are configured as part of that agreement, using the platform modules and the client’s own systems as appropriate.</p>
            <p><strong className="text-ivory">The client portal</strong> is the secure area where clients sign in to view their projects, service requests, support tickets, documents and invoices.</p>
            <div className="flex flex-wrap gap-3 pt-2"><Link to="/demo" className="btn-ivory">Explore the demo</Link><Link to="/portal" className="btn-ghost-dark">Client portal sign-in</Link></div>
          </div>
        </div>
      </section>
      <CtaBand title="Want this visibility over your own estate?" />
    </>
  )
}
