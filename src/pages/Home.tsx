import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, ShieldCheck, KeyRound, FileSearch, ScrollText, GitBranch, Gauge, CircleDashed, UserCheck, Bot, Search, Database, Mail } from 'lucide-react'
import BridgeCanvas from '../components/BridgeCanvas'
import SystemDiagram from '../components/SystemDiagram'
import Faq from '../components/Faq'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { company } from '../lib/company'

const layers = [
  { name: 'Interfaces & software', body: 'Portals, internal tools, APIs and integrations people and systems use every day.', to: '/solutions/software-engineering' },
  { name: 'Intelligence', body: 'Enterprise AI and supervised agents grounded in your own knowledge and data.', to: '/solutions/enterprise-ai' },
  { name: 'Automation & data', body: 'Workflows that move work between systems, and analytics that measure the result.', to: '/solutions/business-automation' },
  { name: 'Infrastructure & operations', body: 'Cloud foundations and managed services that keep everything running.', to: '/solutions/cloud-infrastructure' },
]

function Hero() {
  const [active, setActive] = useState(1)
  const [pinned, setPinned] = useState(false)
  useEffect(() => {
    if (pinned) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % 4), 3600)
    return () => clearInterval(id)
  }, [pinned])
  return (
    <section className="relative overflow-hidden bg-night text-ivory grain">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(70rem 40rem at 75% 30%, rgba(104,29,56,.55), transparent 65%), radial-gradient(40rem 30rem at 10% 100%, rgba(53,13,32,.9), transparent 70%)' }} />
      <div className="relative">
        <div className="wrap relative z-10 pt-16 sm:pt-20 lg:pt-24">
          <div className="max-w-[54rem]">
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="display-xl">
              We engineer the systems your organisation runs on.
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.8 }} className="lede mt-8 max-w-2xl text-ivory/70">
              Sky Bridge Labs designs, builds and operates enterprise AI, custom software, business automation and cloud infrastructure — for growing businesses, mid-sized companies and large enterprises.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-ivory">Start a project</Link>
              <Link to="/demo" className="btn-ghost-dark">Explore the platform demo</Link>
            </motion.div>
          </div>
        </div>
        <div className="relative -mt-6 h-[22rem] sm:h-[28rem] lg:-mt-24 lg:h-[36rem]">
          <BridgeCanvas active={active} onPylonHover={(i) => { setPinned(true); setActive(i) }} />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
        </div>
        <div className="wrap relative z-10 -mt-16 pb-16 lg:-mt-24">
          <ul className="grid gap-px overflow-hidden rounded-[1.5rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4" aria-label="Capability layers">
            {layers.map((l, i) => (
              <li key={l.name} className="bg-night/90 backdrop-blur">
                <Link
                  to={l.to}
                  onMouseEnter={() => { setPinned(true); setActive(i) }}
                  onFocus={() => { setPinned(true); setActive(i) }}
                  className={`block h-full p-5 transition-colors lg:p-6 ${active === i ? 'bg-burgundy/40' : 'hover:bg-white/[0.03]'}`}
                >
                  <span className="flex items-center justify-between">
                    <span className={`font-display text-lg ${active === i ? 'text-ivory' : 'text-ivory/80'}`}>{l.name}</span>
                    <ArrowUpRight className={`h-4 w-4 transition-opacity ${active === i ? 'text-rose opacity-100' : 'opacity-0'}`} aria-hidden />
                  </span>
                  <span className="mt-2 block text-sm text-ivory/65">{l.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const audiences = [
  { who: 'Small businesses', need: 'Replace spreadsheets and disconnected tools with a small number of well-integrated systems, and get dependable support without hiring an IT department.', typical: ['Managed SaaS and accounts', 'Client portals and automation', 'Practical AI adoption'] },
  { who: 'Mid-sized companies', need: 'Scale operations without scaling headcount at the same rate: automate hand-offs, build the internal tools off-the-shelf products miss, and establish reliable cloud foundations.', typical: ['Custom applications and APIs', 'Workflow automation', 'Data and reporting'] },
  { who: 'Large enterprises', need: 'Deliver governed AI, agent and integration programmes alongside existing IT, with the documentation, security review and change control enterprise environments require.', typical: ['Enterprise AI and agents', 'Integration programmes', 'Co-managed operations'] },
]

function Audiences() {
  return (
    <section className="on-light bg-ivory py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display-lg text-burgundy-deep lg:col-span-6">Built for the size of the problem, not the size of the client.</h2>
          <p className="lede text-ink/70 lg:col-span-5 lg:col-start-8 lg:pt-3">We work with organisations at very different stages. The engineering standards stay the same; the scope, governance and commercial model are shaped to fit.</p>
        </div>
        <div className="mt-16 grid border-t hairline lg:grid-cols-3">
          {audiences.map((a, i) => (
            <div key={a.who} className={`border-b hairline py-10 lg:border-b-0 lg:px-10 lg:py-4 ${i > 0 ? 'lg:border-l' : 'lg:pl-0'}`}>
              <h3 className="font-display text-[1.7rem] text-burgundy">{a.who}</h3>
              <p className="mt-4 text-ink/75">{a.need}</p>
              <ul className="mt-6 space-y-2 text-[0.95rem] text-ink/80">
                {a.typical.map((t) => <li key={t} className="flex items-center gap-2.5"><Check className="h-4 w-4 text-rose" aria-hidden />{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  const [idx, setIdx] = useState(0)
  const s = services[idx]
  return (
    <section className="on-light relative bg-[#F1EBE6] py-24 lg:py-32" aria-labelledby="cap-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="cap-h" className="display-lg max-w-3xl text-burgundy-deep">Seven practices. One accountable team.</h2>
          <Link to="/solutions" className="btn-ghost-light">All solutions</Link>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div role="tablist" aria-label="Services" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {services.map((sv, i) => (
              <button
                key={sv.slug}
                role="tab"
                id={`cap-tab-${i}`}
                aria-selected={i === idx}
                aria-controls="cap-panel"
                tabIndex={i === idx ? 0 : -1}
                onClick={() => setIdx(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); const n = (i + 1) % services.length; setIdx(n); document.getElementById(`cap-tab-${n}`)?.focus() }
                  if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (i - 1 + services.length) % services.length; setIdx(n); document.getElementById(`cap-tab-${n}`)?.focus() }
                }}
                className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors ${i === idx ? 'bg-burgundy text-ivory' : 'text-ink/75 hover:bg-burgundy/5'}`}
              >
                <sv.icon className={`h-5 w-5 ${i === idx ? 'text-rose-soft' : 'text-burgundy/70'}`} aria-hidden />
                <span className="whitespace-nowrap font-medium">{sv.name}</span>
              </button>
            ))}
          </div>
          <div id="cap-panel" role="tabpanel" aria-labelledby={`cap-tab-${idx}`} className="glass-light relative min-h-[26rem] overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={s.slug} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.28 }}>
                <s.icon aria-hidden className="absolute -right-6 -top-6 h-48 w-48 text-burgundy/[0.05]" strokeWidth={1} />
                <h3 className="display-md max-w-xl text-burgundy-deep">{s.hero.title}</h3>
                <p className="mt-5 max-w-2xl text-ink/70">{s.hero.lede}</p>
                <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                  {s.capabilities.slice(0, 4).map((c) => (
                    <li key={c.title} className="border-t hairline pt-4">
                      <p className="font-medium text-burgundy">{c.title}</p>
                      <p className="mt-1.5 text-[0.95rem] text-ink/65">{c.body}</p>
                    </li>
                  ))}
                </ul>
                <Link to={`/solutions/${s.slug}`} className="btn-primary mt-9">Explore {s.name} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

const archNodes = [
  { id: 'people', label: 'People & partners', detail: 'Employees, customers and partners reach your systems through portals, internal tools, AI workspaces and existing applications.', x: 9, y: 22, kind: 'source' as const },
  { id: 'systems', label: 'Business systems', detail: 'ERP, CRM, finance, ticketing, document stores and industry platforms remain systems of record. We integrate with them rather than replace them by default.', x: 9, y: 74, kind: 'source' as const },
  { id: 'apps', label: 'Applications & APIs', detail: 'Custom software and APIs encode the business rules that are specific to your organisation.', x: 34, y: 22, kind: 'core' as const },
  { id: 'int', label: 'Integration & automation', detail: 'Workflows and integration services move data and tasks between systems reliably, with exception handling.', x: 34, y: 74, kind: 'core' as const },
  { id: 'ai', label: 'AI & agents', detail: 'Retrieval, models and supervised agents add reading, reasoning and drafting to processes — always behind access controls.', x: 60, y: 48, kind: 'core' as const },
  { id: 'gov', label: 'Identity, policy & audit', detail: 'Single sign-on, role-based permissions, approval rules and audit logs apply consistently across every layer.', x: 60, y: 88, kind: 'control' as const },
  { id: 'data', label: 'Data & analytics', detail: 'A governed data layer turns operational activity into consistent metrics and feeds AI with trustworthy context.', x: 86, y: 22, kind: 'output' as const },
  { id: 'cloud', label: 'Cloud & operations', detail: 'Everything runs on infrastructure defined as code, monitored continuously and supported under managed-service agreements.', x: 86, y: 74, kind: 'output' as const },
]
const archEdges: [string, string][] = [['people', 'apps'], ['systems', 'int'], ['apps', 'int'], ['apps', 'ai'], ['int', 'ai'], ['gov', 'ai'], ['gov', 'int'], ['ai', 'data'], ['int', 'data'], ['ai', 'cloud'], ['data', 'cloud'], ['apps', 'data']]

function Architecture() {
  return (
    <section className="relative overflow-hidden bg-night py-24 text-ivory lg:py-32">
      <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(248,244,240,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(248,244,240,.6) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display-lg lg:col-span-6">How the pieces fit together.</h2>
          <div className="space-y-4 text-ivory/65 lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p>Every engagement sits somewhere in one reference architecture. Your existing systems stay at the centre. We add the applications, integrations, intelligence and infrastructure around them — governed by a single identity and policy layer.</p>
            <p>Select a layer to see what it does.</p>
          </div>
        </div>
        <div className="mt-14"><SystemDiagram title="Sky Bridge Labs reference architecture" caption="Interactive — hover or tap a layer" nodes={archNodes} edges={archEdges} /></div>
      </div>
    </section>
  )
}

const agentSteps = [
  { icon: Mail, title: 'Ticket received', body: 'Customer reports that invoice INV-DEMO-2207 shows the wrong billing entity.', kind: 'input' },
  { icon: Search, title: 'Searched knowledge base', body: 'Found the billing-entity change procedure (policy BIL-04, section 3).', kind: 'tool' },
  { icon: Database, title: 'Read account record', body: 'Billing entity was updated on the account after the invoice was issued.', kind: 'tool' },
  { icon: Bot, title: 'Drafted resolution', body: 'Proposes reissuing the invoice to the updated entity and voiding the original.', kind: 'reason' },
  { icon: UserCheck, title: 'Waiting for approval', body: 'Voiding an invoice is a financial action. A finance reviewer must approve.', kind: 'approval' },
] as const

function AiShowcase() {
  const [shown, setShown] = useState(0)
  const [decision, setDecision] = useState<'pending' | 'approved' | 'declined'>('pending')
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let id = 0
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && shown === 0) {
        let n = 0
        id = window.setInterval(() => { n += 1; setShown(n); if (n >= agentSteps.length) clearInterval(id) }, 650)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(id) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const replay = () => {
    setDecision('pending'); setShown(0)
    let n = 0
    const id = window.setInterval(() => { n += 1; setShown(n); if (n >= agentSteps.length) clearInterval(id) }, 500)
  }
  return (
    <section className="on-light bg-ivory py-24 lg:py-32">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="display-lg text-burgundy-deep">AI that works inside your process, with a person on the decisions that matter.</h2>
          <p className="mt-6 text-ink/70">Our enterprise AI and agent systems read, search and draft across your tools — then stop and ask before anything consequential happens. Every step is logged, every permission is scoped, and every release is evaluated against real cases.</p>
          <ul className="mt-8 space-y-3 text-ink/80">
            {['Grounded in your documents, with citations', 'Permissions enforced outside the model', 'Human approval for financial, legal and external actions', 'Full run history for audit and improvement'].map((t) => (
              <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-burgundy" aria-hidden />{t}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/solutions/ai-agents" className="btn-primary">AI agent development</Link>
            <Link to="/solutions/enterprise-ai" className="btn-ghost-light">Enterprise AI</Link>
          </div>
        </div>
        <div ref={ref} className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[2rem] bg-night p-2 text-ivory shadow-[0_40px_80px_-40px_rgba(53,13,32,.7)]">
            <div className="flex items-center justify-between px-5 py-3.5 text-sm">
              <span className="flex items-center gap-2 text-ivory/80"><Bot className="h-4 w-4 text-rose" aria-hidden />Support triage agent · run 4821</span>
              <span className="rounded-full bg-rose/15 px-2.5 py-1 text-xs text-rose-soft">Demonstration</span>
            </div>
            <ol className="space-y-1.5 rounded-[1.6rem] bg-white/[0.03] p-3 sm:p-4" aria-live="polite">
              {agentSteps.map((st, i) => (
                <AnimatePresence key={st.title}>
                  {i < shown && (
                    <motion.li initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={`flex gap-4 rounded-2xl p-4 ${st.kind === 'approval' ? 'bg-burgundy/50 ring-1 ring-rose/30' : 'bg-white/[0.03]'}`}>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${st.kind === 'approval' ? 'bg-rose text-night' : 'bg-white/5 text-rose'}`}><st.icon className="h-4 w-4" aria-hidden /></span>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{st.title}</p>
                        <p className="mt-0.5 text-sm text-ivory/60">{st.body}</p>
                        {st.kind === 'approval' && (
                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            {decision === 'pending' ? (
                              <>
                                <button type="button" onClick={() => setDecision('approved')} className="rounded-full bg-ivory px-4 py-2 text-sm font-medium text-burgundy-deep hover:bg-white">Approve reissue</button>
                                <button type="button" onClick={() => setDecision('declined')} className="rounded-full px-4 py-2 text-sm text-ivory/80 ring-1 ring-white/20 hover:bg-white/5">Decline</button>
                              </>
                            ) : (
                              <p className="flex items-center gap-2 text-sm text-rose-soft">
                                <Check className="h-4 w-4" aria-hidden />
                                {decision === 'approved' ? 'Approved — invoice reissued, customer notified, run closed.' : 'Declined — returned to the support queue with the agent’s notes.'}
                                <button type="button" onClick={replay} className="ml-2 underline decoration-rose/40 hover:decoration-rose">Replay</button>
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.li>
                  )}
                </AnimatePresence>
              ))}
              {shown < agentSteps.length && <li className="flex items-center gap-2 px-4 py-3 text-sm text-ivory/60"><CircleDashed className="h-4 w-4 animate-spin" aria-hidden />Working…</li>}
            </ol>
          </div>
          <p className="mt-3 text-sm text-mute">Illustrative example with fictional records. It shows the supervised pattern we implement, not a specific client deployment.</p>
        </div>
      </div>
    </section>
  )
}

function Industries() {
  const [hover, setHover] = useState(0)
  const list = industries.slice(0, 6)
  return (
    <section className="relative overflow-hidden bg-burgundy-deep py-24 text-ivory lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display-lg">Applied to the way your sector works.</h2>
          <p className="mt-6 text-ivory/65">Each industry has its own systems, regulations and bottlenecks. These are the patterns we see most often.</p>
          <Link to="/industries" className="btn-ghost-dark mt-8">All industries</Link>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-t border-white/10">
            {list.map((ind, i) => (
              <li key={ind.slug} className="border-b border-white/10">
                <Link to={`/industries#${ind.slug}`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} className="group grid gap-2 py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-10">
                  <span className={`font-display text-2xl transition-colors sm:text-[1.9rem] ${hover === i ? 'text-ivory' : 'text-ivory/60'}`}>{ind.name}</span>
                  <span className={`text-[0.95rem] transition-colors ${hover === i ? 'text-ivory/80' : 'text-ivory/60'}`}>{ind.focus}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const lifecycle = [
  { name: 'Discover', body: 'Workshops, system review and success criteria. We confirm what problem is worth solving and what constraints apply.', out: 'Scope and proposal' },
  { name: 'Design', body: 'Architecture, data flows, interface prototypes and security design are agreed before build begins.', out: 'Architecture and prototypes' },
  { name: 'Build', body: 'Short iterations deployed to a staging environment you can use, with a demonstration at the end of each one.', out: 'Working software' },
  { name: 'Verify', body: 'Automated tests, acceptance testing against agreed criteria, security checks and AI evaluation suites.', out: 'Acceptance sign-off' },
  { name: 'Deploy', body: 'Planned production release through automated pipelines, with rollback ready and monitoring in place.', out: 'Production release' },
  { name: 'Operate', body: 'Warranty, then optional managed services: monitoring, support, improvements and monthly reporting.', out: 'Service reports' },
]

function Lifecycle() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section className="on-light bg-ivory py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display-lg text-burgundy-deep lg:col-span-7">From first conversation to a system in production — and after.</h2>
          <p className="text-ink/70 lg:col-span-4 lg:col-start-9 lg:pt-3">Every project follows the same documented lifecycle. You see working output early, approve each stage, and receive the documentation needed to own the result.</p>
        </div>
        <div ref={ref} className="relative mt-16">
          <div aria-hidden className="absolute bottom-0 left-[1.1rem] top-0 w-px bg-burgundy/15 lg:left-0 lg:right-0 lg:top-[1.1rem] lg:h-px lg:w-auto">
            <motion.div className="h-full w-full origin-top bg-burgundy lg:hidden" style={{ height: fill }} />
            <motion.div className="hidden h-full bg-burgundy lg:block" style={{ width: fill }} />
          </div>
          <ol className="grid gap-10 lg:grid-cols-6 lg:gap-6">
            {lifecycle.map((st, i) => (
              <li key={st.name} className="relative pl-14 lg:pl-0 lg:pt-14">
                <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-ivory font-mono text-xs text-burgundy ring-1 ring-burgundy/25">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-2xl text-burgundy-deep">{st.name}</h3>
                <p className="mt-2 text-[0.95rem] text-ink/70">{st.body}</p>
                <p className="mt-3 text-sm font-medium text-burgundy">{st.out}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const previewTabs = [
  { key: 'overview', label: 'Overview', rows: [['AI workspaces', '6 active', '412 seats'], ['Agents in production', '9', '2 awaiting approval'], ['Automations', '37', '99.2% success (30 d)'], ['Open tickets', '14', '3 high priority']] },
  { key: 'spend', label: 'Spend', rows: [['Software subscriptions', '48 tools', '$31,420 / mo'], ['AI model usage', '5 providers', '$8,960 / mo'], ['Cloud infrastructure', '3 accounts', '$22,105 / mo'], ['Unused licences', '63 seats', '$2,840 / mo recoverable']] },
  { key: 'agents', label: 'Agents', rows: [['Support triage', 'Production', '1,204 runs / wk'], ['Invoice matching', 'Production', '96.1% auto-matched'], ['Lead research', 'Supervised', 'Approval on every run'], ['Contract review', 'Pilot', 'Evaluation 91 / 100']] },
]

function PlatformPreview() {
  const [tab, setTab] = useState(0)
  const t = previewTabs[tab]
  return (
    <section className="relative overflow-hidden bg-night py-24 text-ivory lg:py-32">
      <div aria-hidden className="absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-burgundy/40 blur-[120px]" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="display-lg">One view of everything we run for you.</h2>
          <p className="mt-6 text-ivory/65">Our operations platform concept brings AI workspaces, agents, automations, cloud resources, subscriptions, spend and support into one view for managed-service clients. Try the interactive demonstration — every record in it is fictional.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/demo" className="btn-ivory">Open the interactive demo</Link>
            <Link to="/platform" className="btn-ghost-dark">About the platform</Link>
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="glass rounded-[1.75rem] p-2">
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 text-xs text-ivory/60">Meridian Arc Holdings — demonstration organisation</span>
            </div>
            <div className="rounded-[1.4rem] bg-night/70 p-4 sm:p-6">
              <div role="tablist" aria-label="Platform preview" className="flex gap-1.5">
                {previewTabs.map((p, i) => (
                  <button key={p.key} role="tab" aria-selected={i === tab} onClick={() => setTab(i)} className={`rounded-full px-4 py-2 text-sm ${i === tab ? 'bg-ivory text-burgundy-deep' : 'text-ivory/65 hover:bg-white/5'}`}>{p.label}</button>
                ))}
              </div>
              <div role="tabpanel" className="mt-5">
                <AnimatePresence mode="wait">
                  <motion.table key={t.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="w-full text-left text-sm">
                    <caption className="sr-only">{t.label} preview (demonstration data)</caption>
                    <tbody className="divide-y divide-white/[0.06]">
                      {t.rows.map((r) => (
                        <tr key={r[0]}>
                          <th scope="row" className="py-4 pr-4 font-normal text-ivory/85">{r[0]}</th>
                          <td className="whitespace-nowrap py-4 pr-4 font-display text-xl text-ivory">{r[1]}</td>
                          <td className="py-4 text-right text-ivory/65">{r[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </motion.table>
                </AnimatePresence>
                <div className="mt-6 flex h-20 items-end gap-1.5" aria-hidden>
                  {Array.from({ length: 30 }, (_, i) => 30 + Math.round(40 * Math.abs(Math.sin((i + tab * 7) * 0.5)) + (i % 5) * 4)).map((h, i) => (
                    <span key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-burgundy to-rose/80" style={{ height: `${h}%`, opacity: 0.35 + (i / 30) * 0.65 }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-ivory/60">Demonstration data. Figures do not describe any real organisation.</p>
        </div>
      </div>
    </section>
  )
}

const models = [
  { name: 'Custom projects', body: 'Defined scope, deliverables and acceptance criteria. Fixed price where requirements are clear; agreed budgets with time-and-materials reporting where they are still emerging.', fit: 'New applications, AI implementations, integrations, migrations' },
  { name: 'Managed services', body: 'Recurring monthly services for systems that need to keep running: SaaS and AI workspace administration, support, monitoring, cloud operations and continuous improvement.', fit: 'Ongoing operations, support and administration' },
  { name: 'Enterprise agreements', body: 'Framework agreements combining project delivery and managed services under one master contract, with statements of work, service schedules and governance meetings.', fit: 'Multi-workstream programmes and larger organisations' },
]

function Engagement() {
  return (
    <section className="on-light bg-[#F1EBE6] py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="display-lg text-burgundy-deep lg:col-span-6">Three ways to work with us.</h2>
          <p className="text-ink/70 lg:col-span-5 lg:col-start-8 lg:pt-3">Commercial terms are proposed after a scoping conversation, in writing, before any work begins. We do not publish list prices because the right scope differs substantially between organisations.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-burgundy/10 lg:grid-cols-3">
          {models.map((m, i) => (
            <div key={m.name} className={`flex flex-col p-8 sm:p-10 ${i === 1 ? 'bg-burgundy text-ivory' : 'bg-ivory'}`}>
              <h3 className={`font-display text-[1.75rem] ${i === 1 ? 'text-ivory' : 'text-burgundy-deep'}`}>{m.name}</h3>
              <p className={`mt-4 flex-1 ${i === 1 ? 'text-ivory/75' : 'text-ink/70'}`}>{m.body}</p>
              <p className={`mt-8 border-t pt-4 text-sm ${i === 1 ? 'border-white/15 text-rose-soft' : 'hairline text-burgundy'}`}>Suited to: {m.fit}</p>
            </div>
          ))}
        </div>
        <Link to="/pricing" className="btn-primary mt-10">How engagements are scoped and priced</Link>
      </div>
    </section>
  )
}

const principles = [
  { icon: KeyRound, title: 'Least-privilege access', body: 'We use delegated, logged and revocable access to client systems, scoped to what each task requires.' },
  { icon: ShieldCheck, title: 'Secure by default', body: 'Authentication, encryption, secrets management and dependency scanning are standard in every build.' },
  { icon: FileSearch, title: 'Evaluated AI', body: 'AI systems are tested against agreed evaluation sets before release and monitored after it.' },
  { icon: GitBranch, title: 'Change control', body: 'Production changes are versioned, reviewed and deployed through pipelines with rollback plans.' },
  { icon: ScrollText, title: 'Documented ownership', body: 'You receive the code, configuration and runbooks needed for another team to operate the system.' },
  { icon: Gauge, title: 'Reported performance', body: 'Managed services report against agreed service levels every month, including where targets were missed.' },
]

function Principles() {
  return (
    <section className="on-light bg-ivory py-24 lg:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 className="display-lg text-burgundy-deep">How we operate.</h2>
          <p className="mt-6 text-ink/70">The security and operational principles that apply to every engagement, whatever its size.</p>
          <Link to="/security" className="btn-ghost-light mt-8">Security overview</Link>
        </div>
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {principles.map((p) => (
            <div key={p.title}>
              <dt className="flex items-center gap-3 font-display text-xl text-burgundy-deep"><p.icon className="h-5 w-5 text-burgundy" aria-hidden />{p.title}</dt>
              <dd className="mt-3 text-ink/70">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const faqs = [
  { q: 'What does Sky Bridge Labs actually sell?', a: 'Technology services in two forms: projects, where we design and build something specific — an AI system, an application, an integration, a cloud environment — and recurring managed services, where we operate and support technology for you each month. Larger clients combine both under an enterprise agreement.' },
  { q: 'Do you only work with large enterprises?', a: 'No. We work with small businesses, mid-sized companies and large enterprises. Scope, governance and commercial terms are adjusted to the organisation; engineering and security standards are not.' },
  { q: 'Where is the company based and where do you work?', a: `${company.legalName} is a limited liability company registered in Wyoming, United States (filing ID ${company.filingId}). Our principal operating location is ${company.operatingLocation}. We deliver services remotely to clients internationally.` },
  { q: 'Who owns what you build?', a: 'Unless a contract states otherwise, clients own the deliverables created specifically for them, including source code, once the related invoices are paid. Accounts, licences and cloud subscriptions stay in the client’s name.' },
  { q: 'How do you price work?', a: 'After an initial scoping conversation we provide a written proposal: fixed price for well-defined projects, an agreed budget with time-and-materials reporting for evolving work, or a monthly fee for managed services. No work begins without written agreement.' },
  { q: 'Is the platform demo a real product?', a: 'The demo is a working prototype of the operations view we design for managed-service clients. What each client receives is defined in their service agreement. All organisations, people, figures and records in the demo are fictional.' },
]

function HomeFaq() {
  return (
    <section className="on-light border-t hairline bg-ivory py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <h2 className="display-lg text-burgundy-deep lg:col-span-4">Questions we are often asked.</h2>
        <div className="lg:col-span-7 lg:col-start-6"><Faq items={faqs} /></div>
      </div>
    </section>
  )
}

function ContactSection() {
  const steps = ['We reply by e-mail to confirm we have read your inquiry and to ask any immediate questions.', 'A scoping call covers objectives, current systems, constraints and timing.', 'You receive a written proposal with scope, approach, timeline and commercial terms.']
  return (
    <section className="relative overflow-hidden bg-night py-24 text-ivory grain lg:py-32">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(50rem 30rem at 20% 100%, rgba(104,29,56,.7), transparent 70%)' }} />
      <div className="wrap relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display-lg">Bring us the problem. We will bring a plan.</h2>
          <p className="lede mt-6 max-w-xl text-ivory/70">Tell us what you need to build, automate or run. The inquiry form takes about three minutes.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-ivory">Send a project inquiry</Link>
            <a href={`mailto:${company.email}`} className="btn-ghost-dark">{company.email}</a>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="font-sans text-sm font-medium text-ivory/65">What happens next</h3>
          <ol className="mt-5 space-y-6">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-xs text-rose ring-1 ring-rose/40">{i + 1}</span>
                <p className="pt-1.5 text-ivory/75">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <Capabilities />
      <Architecture />
      <AiShowcase />
      <Industries />
      <Lifecycle />
      <PlatformPreview />
      <Engagement />
      <Principles />
      <HomeFaq />
      <ContactSection />
    </>
  )
}
