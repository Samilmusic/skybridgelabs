import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, FileCheck2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import SystemDiagram from '../components/SystemDiagram'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import { serviceBySlug, services } from '../data/services'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const related = s.related.map((r) => serviceBySlug(r)!).filter(Boolean)
  const idx = services.indexOf(s)

  return (
    <>
      <PageHero
        crumbs={[{ to: '/solutions', label: 'Solutions' }, { to: `/solutions/${s.slug}`, label: s.name }]}
        title={s.hero.title}
        lede={s.hero.lede}
        aside={
          <div className="glass rounded-[1.75rem] p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-burgundy text-rose-soft"><s.icon className="h-5 w-5" aria-hidden /></span>
              <p className="font-display text-xl">{s.name}</p>
            </div>
            <ul className="mt-6 space-y-2.5 text-[0.95rem] text-ivory/75">
              {s.capabilities.slice(0, 4).map((c) => <li key={c.title} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-rose" aria-hidden />{c.title}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              <Link to={`/contact?service=${s.slug}`} className="btn-ivory !py-2.5">Discuss your project</Link>
            </div>
          </div>
        }
      />

      {/* Intro: editorial two-column */}
      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <p className="font-display text-[1.6rem] leading-snug text-burgundy-deep lg:col-span-5" style={{ fontVariationSettings: "'opsz' 48" }}>{s.intro[0]}</p>
          <div className="space-y-5 text-ink/75 lg:col-span-6 lg:col-start-7">
            <p>{s.intro[1]}</p>
            <p className="text-sm text-mute">{s.engagement}</p>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative bg-night py-20 text-ivory lg:py-28">
        <div className="wrap">
          <h2 className="display-md max-w-2xl">Reference architecture</h2>
          <p className="mt-3 max-w-2xl text-ivory/60">{s.diagram.caption}</p>
          <div className="mt-10"><SystemDiagram title={s.diagram.title} caption="Hover or tap a component" nodes={s.diagram.nodes} edges={s.diagram.edges} /></div>
        </div>
      </section>

      {/* Capabilities: numbered index list — layout alternates by service for variety */}
      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="display-lg text-burgundy-deep lg:col-span-6">Technical capabilities</h2>
            <p className="text-ink/70 lg:col-span-5 lg:col-start-8 lg:pt-3">What this practice designs, builds and supports.</p>
          </div>
          <div className={`mt-14 grid gap-x-12 border-t hairline ${idx % 2 === 0 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
            {s.capabilities.map((c) => (
              <div key={c.title} className="border-b hairline py-8">
                <h3 className="font-display text-[1.45rem] text-burgundy-deep">{c.title}</h3>
                <p className="mt-3 text-ink/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business applications */}
      <section className="on-light bg-[#F1EBE6] py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-lg text-burgundy-deep">Business applications</h2>
            <p className="mt-5 text-ink/70">Representative situations where this service is used. These describe typical scenarios, not specific client engagements.</p>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] bg-white/70 ring-1 ring-burgundy/10 lg:col-span-8">
            <table className="w-full text-left">
              <caption className="sr-only">Business applications of {s.name}</caption>
              <thead className="hidden bg-burgundy/[0.04] text-sm text-mute sm:table-header-group">
                <tr><th scope="col" className="px-6 py-3 font-medium">Context</th><th scope="col" className="px-6 py-3 font-medium">Scenario</th><th scope="col" className="px-6 py-3 font-medium">Intended result</th></tr>
              </thead>
              <tbody className="divide-y divide-burgundy/10">
                {s.applications.map((a) => (
                  <tr key={a.context} className="grid gap-1 px-6 py-5 align-top sm:table-row sm:p-0">
                    <th scope="row" className="font-display text-lg font-normal text-burgundy sm:w-[22%] sm:px-6 sm:py-6">{a.context}</th>
                    <td className="text-ink/75 sm:px-6 sm:py-6">{a.scenario}</td>
                    <td className="text-[0.95rem] text-ink/70 sm:w-[28%] sm:px-6 sm:py-6">{a.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Implementation process */}
      <section className="relative overflow-hidden bg-burgundy-deep py-20 text-ivory lg:py-28">
        <div className="wrap">
          <h2 className="display-lg max-w-2xl">Implementation process</h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-5">
            {s.process.map((p, i) => (
              <li key={p.stage} className="flex flex-col bg-burgundy-deep p-6 lg:p-7">
                <span className="font-mono text-xs text-rose">Stage {i + 1}</span>
                <h3 className="mt-3 font-display text-xl">{p.stage}</h3>
                <p className="mt-3 flex-1 text-[0.93rem] text-ivory/65">{p.body}</p>
                <p className="mt-5 flex items-start gap-2 text-sm text-rose-soft"><FileCheck2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{p.output}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Deliverables + considerations */}
      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-md text-burgundy-deep">Typical deliverables</h2>
            <ul className="mt-8 divide-y divide-burgundy/10 border-y border-burgundy/10">
              {s.deliverables.map((d) => <li key={d} className="flex items-center gap-3 py-3.5 text-ink/80"><Check className="h-4 w-4 shrink-0 text-burgundy" aria-hidden />{d}</li>)}
            </ul>
            <p className="mt-4 text-sm text-mute">The exact deliverables for an engagement are listed in its proposal or statement of work.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display-md text-burgundy-deep">How we approach it</h2>
            <div className="mt-8 space-y-8">
              {s.considerations.map((c) => (
                <div key={c.title} className="border-l-2 border-rose pl-6">
                  <h3 className="font-display text-xl text-burgundy">{c.title}</h3>
                  <p className="mt-2 text-ink/70">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="on-light border-t hairline bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <h2 className="display-md text-burgundy-deep lg:col-span-4">{s.name}: common questions</h2>
          <div className="lg:col-span-7 lg:col-start-6"><Faq items={s.faqs} /></div>
        </div>
      </section>

      <section className="on-light bg-[#F1EBE6] py-16">
        <div className="wrap">
          <h2 className="font-sans text-sm font-medium text-mute">Related services</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/solutions/${r.slug}`} className="group flex h-full items-start justify-between gap-4 rounded-2xl bg-ivory p-6 ring-1 ring-burgundy/10 transition hover:ring-burgundy/30">
                  <span>
                    <span className="flex items-center gap-2.5 font-display text-xl text-burgundy-deep"><r.icon className="h-5 w-5 text-burgundy" aria-hidden />{r.name}</span>
                    <span className="mt-2 block text-[0.95rem] text-ink/65">{r.summary}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-burgundy/50 transition group-hover:text-burgundy" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Planning a ${s.name} project?`} />
    </>
  )
}
