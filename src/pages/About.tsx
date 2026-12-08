import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { company } from '../lib/company'
import { services } from '../data/services'

const facts: [string, string][] = [
  ['Legal name', company.legalName],
  ['Entity type', 'Limited liability company'],
  ['Jurisdiction of formation', company.jurisdiction],
  ['Wyoming filing ID', company.filingId],
  ['Date established', company.established],
  ['Principal operating location', company.operatingLocation],
  ['Corporate e-mail', company.email],
  ['Website', 'skybridgelab.com'],
]

const activities = [
  'Enterprise AI solutions', 'Custom software development', 'AI agent development', 'Business process automation', 'Cloud infrastructure and management', 'API development and system integrations',
  'Enterprise AI workspace management', 'SaaS and software management', 'Managed IT services', 'Technology consulting', 'Data analytics and business intelligence', 'Digital transformation',
]

const beliefs = [
  { t: 'Engineering over theatre', b: 'We would rather show a working staging environment than a slide deck. Progress is demonstrated, not reported.' },
  { t: 'Clients own their technology', b: 'Code, accounts, licences and data stay with the client. Our job is to make the system operable without us, then earn the right to keep running it.' },
  { t: 'AI with accountability', b: 'AI systems are evaluated, permissioned and supervised. We say clearly what they can and cannot be relied on to do.' },
  { t: 'Plain commercial terms', b: 'Scope, price and service levels are agreed in writing before work begins, and changes are approved before they are billed.' },
]

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ to: '/about', label: 'Company' }]} title="A technology company built to engineer, deliver and operate." lede={`${company.legalName} provides AI, software, automation, cloud and managed technology services to small businesses, mid-sized companies and large enterprises. The company was established on ${company.established} and operates from Dubai, United Arab Emirates.`} />

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-burgundy-deep">Company information</h2>
            <p className="mt-4 text-ink/70">Corporate details for customers, partners and due-diligence reviews. Supporting documentation is available on request to <a className="underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
          </div>
          <dl className="divide-y divide-burgundy/10 border-y border-burgundy/10 lg:col-span-7">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="text-sm text-mute">{k}</dt>
                <dd className="font-medium text-ink">{k === 'Corporate e-mail' ? <a href={`mailto:${v}`} className="text-burgundy underline decoration-burgundy/30">{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-night py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md">Business activities</h2>
            <p className="mt-4 text-ivory/65">Sky Bridge Labs earns revenue from project-based development, recurring managed services, software implementation, technical support and customised enterprise service agreements.</p>
            <Link to="/pricing" className="btn-ghost-dark mt-8">Engagement models</Link>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
            {activities.map((a) => <li key={a} className="border-b border-white/10 py-3.5 text-ivory/85">{a}</li>)}
          </ul>
        </div>
      </section>

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-burgundy-deep">How services are delivered</h2>
          </div>
          <div className="space-y-5 text-ink/75 lg:col-span-7">
            <p>Services are delivered remotely to clients internationally. Each engagement has a named delivery lead and is governed by a written proposal, statement of work or service agreement that defines scope, deliverables, timeline, service levels and commercial terms.</p>
            <p>Project work moves through a documented lifecycle — discovery, design, build, verification, deployment and operation — with working software demonstrated in a staging environment throughout. Managed services run through a ticketed service desk and client portal, with monthly reporting against agreed service levels.</p>
            <p>Where an engagement requires third-party products — cloud platforms, AI models, software licences — those accounts are held in the client’s name wherever possible, and their costs are shown separately from our fees.</p>
            <p>Our practices: {services.map((s, i) => <span key={s.slug}><Link className="text-burgundy underline decoration-burgundy/30" to={`/solutions/${s.slug}`}>{s.name}</Link>{i < services.length - 1 ? ', ' : '.'}</span>)}</p>
          </div>
        </div>
      </section>

      <section className="on-light bg-[#F1EBE6] py-20 lg:py-28">
        <div className="wrap">
          <h2 className="display-md max-w-xl text-burgundy-deep">What we hold ourselves to</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {beliefs.map((b) => <div key={b.t} className="border-t-2 border-burgundy pt-5"><h3 className="font-display text-xl text-burgundy-deep">{b.t}</h3><p className="mt-3 text-ink/70">{b.b}</p></div>)}
          </div>
        </div>
      </section>

      <section className="on-light bg-ivory py-16">
        <div className="wrap max-w-4xl">
          <h2 className="font-sans text-sm font-medium text-mute">A note on what this website does and does not claim</h2>
          <p className="mt-3 text-ink/70">Sky Bridge Labs is a newly established company. This website does not display client logos, testimonials, certifications, partnerships or performance statistics, and it does not name team members. References and further company documentation can be provided directly during a commercial or due-diligence process. The interactive platform demo uses fictional data and is identified as such throughout.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
