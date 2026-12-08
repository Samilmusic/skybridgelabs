import { Link } from 'react-router-dom'
import { ArrowUpRight, Compass, Map, ClipboardCheck, Route as RouteIcon } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { services } from '../data/services'

const consulting = [
  { icon: ClipboardCheck, title: 'Technology assessments', body: 'Independent review of your applications, infrastructure, security posture, data and support arrangements, with findings ranked by risk and business impact.' },
  { icon: Compass, title: 'AI readiness and strategy', body: 'Identification and prioritisation of AI use cases, assessment of data and governance readiness, and a policy framework for responsible adoption.' },
  { icon: Map, title: 'Architecture and roadmaps', body: 'Target architecture and a sequenced roadmap that balances quick wins, foundational work and larger programmes against budget.' },
  { icon: RouteIcon, title: 'Digital transformation programmes', body: 'Programme design and delivery oversight for multi-workstream change: process redesign, system replacement, automation and adoption.' },
]

export default function Solutions() {
  return (
    <>
      <PageHero crumbs={[{ to: '/solutions', label: 'Solutions' }]} title="Everything between a business problem and a system that solves it." lede="Seven engineering practices, plus consulting to decide where to start. Engage one practice for a defined project, or several under one agreement." />

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap">
          <ul className="border-t hairline">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b hairline">
                <Link to={`/solutions/${s.slug}`} className="group grid items-start gap-4 py-10 md:grid-cols-12 md:gap-8">
                  <span className="flex items-center gap-4 md:col-span-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-burgundy text-rose-soft transition-transform group-hover:-rotate-6"><s.icon className="h-5 w-5" aria-hidden /></span>
                    <span className="font-display text-[1.9rem] leading-tight text-burgundy-deep">{s.name}</span>
                  </span>
                  <span className="text-ink/75 md:col-span-5">
                    <span className="block font-medium text-ink">{s.hero.title}</span>
                    <span className="mt-2 block">{s.summary}</span>
                  </span>
                  <span className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                    {s.capabilities.slice(0, 3).map((c) => <span key={c.title} className="rounded-full bg-burgundy/[0.06] px-3 py-1 text-xs text-burgundy">{c.title}</span>)}
                  </span>
                  <span className="sr-only">Practice {i + 1} of {services.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="consulting" className="relative overflow-hidden bg-night py-20 text-ivory lg:py-28">
        <div aria-hidden className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-burgundy/40 blur-[110px]" />
        <div className="wrap relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-lg">Technology consulting and digital transformation</h2>
            <p className="mt-6 text-ivory/70">Before committing budget to a build, many organisations need an independent view of where they stand and what to do first. Our consulting work is practical: it ends in decisions, a roadmap and — where you want it — a delivery plan we can execute.</p>
            <p className="mt-4 text-ivory/70">Consulting engagements are fixed-scope and time-boxed. Their findings are yours to act on with us, with another provider or with your own team.</p>
            <Link to="/contact?service=consulting" className="btn-ivory mt-8">Request an assessment</Link>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {consulting.map((c) => (
              <div key={c.title} className="bg-night/90 p-7">
                <dt className="flex items-center gap-3 font-display text-xl"><c.icon className="h-5 w-5 text-rose" aria-hidden />{c.title}</dt>
                <dd className="mt-3 text-[0.95rem] text-ivory/65">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-light bg-[#F1EBE6] py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display-lg text-burgundy-deep lg:col-span-5">How services combine</h2>
          <div className="space-y-6 text-ink/75 lg:col-span-6 lg:col-start-7">
            <p>Real problems cross practice boundaries. An AI assistant for a service desk needs retrieval (Enterprise AI), integration with the ticketing system (Software Engineering), an automated hand-off to billing (Business Automation), infrastructure to run on (Cloud) and someone to administer it afterwards (Managed Technology).</p>
            <p>We staff each engagement with the practices it needs under a single delivery lead, one proposal and one point of accountability. You do not coordinate between vendors.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/pricing" className="btn-primary">Engagement models</Link>
              <Link to="/industries" className="btn-ghost-light">Solutions by industry <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
