import { Link } from 'react-router-dom'
import { Check, Minus } from 'lucide-react'
import PageHero from '../components/PageHero'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'

const models = [
  {
    name: 'Custom projects',
    for: 'A defined outcome: a new application, an AI implementation, an integration, a migration or an assessment.',
    structures: ['Fixed price for well-defined scope', 'Agreed budget with time-and-materials reporting where scope is still emerging', 'Paid discovery phase before larger builds'],
    includes: ['Proposal with scope, deliverables and acceptance criteria', 'Named delivery lead', 'Staging environment and regular demonstrations', 'Documentation and handover', 'Post-launch warranty period for defects'],
    billing: 'Invoiced against milestones or monthly, as set out in the proposal.',
  },
  {
    name: 'Managed services',
    for: 'Technology that must be run continuously: SaaS and AI workspaces, cloud environments, automations, support.',
    structures: ['Monthly service fee', 'Per-user or per-application components where relevant', 'Minimum term set in the service agreement'],
    includes: ['Service description listing what is in and out of scope', 'Response and resolution targets by priority', 'Ticketed support with portal access', 'Monthly service and spend report', 'Quarterly improvement review'],
    billing: 'Invoiced monthly in advance unless the agreement specifies otherwise.',
  },
  {
    name: 'Enterprise agreements',
    for: 'Organisations running several workstreams — projects and managed services — that want one contractual framework.',
    structures: ['Master services agreement', 'Statements of work for each project', 'Service schedules for each managed service'],
    includes: ['Single governance model and account lead', 'Agreed security, data-protection and compliance terms', 'Consolidated reporting across workstreams', 'Steering meetings on an agreed cadence', 'Capacity planning across the year'],
    billing: 'Defined per statement of work and service schedule.',
  },
]

const drivers = [
  ['Scope and complexity', 'Number of user roles, workflows, integrations and business rules.'],
  ['Integrations', 'How many systems are involved and the quality of their APIs and data.'],
  ['Data condition', 'Volume, structure and cleanliness of the data and documents involved.'],
  ['Security and compliance', 'Regulatory obligations, review processes and required documentation.'],
  ['Service levels', 'For managed services: hours of cover, response targets and scope.'],
  ['Third-party costs', 'Cloud, AI-model and software licence costs, which are billed separately or passed through at cost as agreed.'],
]

const compare = [
  ['Defined end date', true, false, 'Per workstream'],
  ['Fixed-price option', true, false, true],
  ['Recurring monthly fee', false, true, true],
  ['Service-level targets', false, true, true],
  ['Multiple workstreams under one contract', false, false, true],
] as const

const faqs = [
  { q: 'Why don’t you publish prices?', a: 'Because a responsible price depends on scope, systems and service levels we can only learn by talking with you. Publishing generic figures would either mislead or be meaningless. Every engagement is priced in a written proposal before work begins.' },
  { q: 'Is there a minimum engagement size?', a: 'We scope engagements to the problem. Small organisations often start with an assessment or a single managed service; larger ones with a discovery phase or enterprise agreement.' },
  { q: 'Which currency do you invoice in?', a: 'The invoicing currency is agreed in each proposal.' },
  { q: 'What happens if scope changes during a project?', a: 'Changes are handled through a written change request that states the impact on cost and timeline. Nothing outside the agreed scope is billed without your approval.' },
  { q: 'Can we cancel a managed service?', a: 'Cancellation terms, including notice periods and minimum terms, are set out in each service agreement and summarised in our Refund and Cancellation Policy.' },
]

export default function Pricing() {
  return (
    <>
      <PageHero crumbs={[{ to: '/pricing', label: 'Engagement models' }]} title="Clear commercial models. Prices agreed in writing first." lede="We work through three engagement models. Each one is priced in a written proposal after a scoping conversation — never from a generic rate card." />

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          {models.map((m, i) => (
            <article key={m.name} className={`flex flex-col rounded-[1.75rem] p-8 ${i === 1 ? 'bg-burgundy text-ivory' : 'bg-white ring-1 ring-burgundy/10'}`}>
              <h2 className={`font-display text-3xl ${i === 1 ? '' : 'text-burgundy-deep'}`}>{m.name}</h2>
              <p className={`mt-4 ${i === 1 ? 'text-ivory/75' : 'text-ink/70'}`}>{m.for}</p>
              <h3 className={`mt-8 font-sans text-sm font-medium ${i === 1 ? 'text-rose-soft' : 'text-mute'}`}>Commercial structure</h3>
              <ul className="mt-3 space-y-2 text-[0.95rem]">{m.structures.map((s) => <li key={s} className="flex gap-2.5"><Check className={`mt-1 h-4 w-4 shrink-0 ${i === 1 ? 'text-rose-soft' : 'text-burgundy'}`} aria-hidden />{s}</li>)}</ul>
              <h3 className={`mt-8 font-sans text-sm font-medium ${i === 1 ? 'text-rose-soft' : 'text-mute'}`}>Always included</h3>
              <ul className="mt-3 flex-1 space-y-2 text-[0.95rem]">{m.includes.map((s) => <li key={s} className="flex gap-2.5"><Check className={`mt-1 h-4 w-4 shrink-0 ${i === 1 ? 'text-rose-soft' : 'text-burgundy'}`} aria-hidden />{s}</li>)}</ul>
              <p className={`mt-8 border-t pt-4 text-sm ${i === 1 ? 'border-white/15 text-ivory/70' : 'hairline text-mute'}`}>{m.billing}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="on-light bg-[#F1EBE6] py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-md text-burgundy-deep">Comparing the models</h2>
            <p className="mt-4 text-ink/70">Many clients start with a project and move the result onto a managed service.</p>
          </div>
          <div className="overflow-x-auto lg:col-span-8">
            <table className="w-full min-w-[34rem] text-left">
              <caption className="sr-only">Engagement model comparison</caption>
              <thead><tr className="border-b border-burgundy/15 text-sm text-mute"><th scope="col" className="py-3 pr-4 font-medium">Feature</th><th scope="col" className="py-3 font-medium">Projects</th><th scope="col" className="py-3 font-medium">Managed</th><th scope="col" className="py-3 font-medium">Enterprise</th></tr></thead>
              <tbody className="divide-y divide-burgundy/10">
                {compare.map(([f, ...vals]) => (
                  <tr key={f}>
                    <th scope="row" className="py-4 pr-4 font-normal text-ink/80">{f}</th>
                    {vals.map((v, i) => <td key={i} className="py-4">{v === true ? <Check className="h-5 w-5 text-burgundy" aria-label="Yes" /> : v === false ? <Minus className="h-5 w-5 text-mute/50" aria-label="No" /> : <span className="text-sm text-ink/70">{v}</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-md">What determines the price</h2>
            <p className="mt-4 text-ivory/65">Each proposal states its assumptions so you can see how these factors were weighed.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {drivers.map(([t, b]) => <div key={t} className="border-t border-white/10 pt-5"><dt className="font-display text-xl">{t}</dt><dd className="mt-2 text-[0.95rem] text-ivory/65">{b}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-md text-burgundy-deep">How a proposal is prepared</h2>
          </div>
          <ol className="space-y-6 lg:col-span-7 lg:col-start-6">
            {['You send an inquiry describing the organisation and objective.', 'A scoping call establishes requirements, systems, constraints and timeline.', 'For larger or uncertain work we may propose a short paid discovery phase first.', 'You receive a written proposal: scope, deliverables, approach, timeline, assumptions, price and payment terms.', 'Work begins only after the proposal or agreement is accepted in writing.'].map((s, i) => (
              <li key={i} className="flex gap-5 border-b hairline pb-6"><span className="font-mono text-sm text-burgundy">{String(i + 1).padStart(2, '0')}</span><p className="text-ink/80">{s}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="on-light border-t hairline bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display-md text-burgundy-deep lg:col-span-4">Commercial questions</h2>
          <div className="lg:col-span-7 lg:col-start-6"><Faq items={faqs} /><p className="mt-6 text-sm text-mute">See also the <Link to="/legal/terms" className="underline">Terms of Service</Link> and <Link to="/legal/refunds" className="underline">Refund and Cancellation Policy</Link>.</p></div>
        </div>
      </section>
      <CtaBand title="Request a proposal." body="Describe the work and we will arrange a scoping call." />
    </>
  )
}
