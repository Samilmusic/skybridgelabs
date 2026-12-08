import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { industries } from '../data/industries'
import { serviceBySlug } from '../data/services'

export default function Industries() {
  return (
    <>
      <PageHero crumbs={[{ to: '/industries', label: 'Industries' }]} title="The same engineering, shaped to each sector’s constraints." lede="Regulation, legacy systems, seasonality and data sensitivity differ by industry. Below are the problems we most often see in each sector and how our services typically address them.">
        <nav aria-label="Industries on this page" className="mt-10 flex flex-wrap gap-2">
          {industries.map((i) => <a key={i.slug} href={`#${i.slug}`} className="rounded-full px-3.5 py-1.5 text-sm text-ivory/75 ring-1 ring-white/15 hover:bg-white/5 hover:text-ivory">{i.name}</a>)}
        </nav>
      </PageHero>
      <div className="on-light bg-ivory">
        {industries.map((ind, n) => (
          <section key={ind.slug} id={ind.slug} aria-labelledby={`${ind.slug}-h`} className={`py-16 lg:py-24 ${n % 2 ? 'bg-[#F1EBE6]' : ''}`}>
            <div className="wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id={`${ind.slug}-h`} className="display-md text-burgundy-deep">{ind.name}</h2>
                <p className="mt-4 text-ink/70">{ind.focus}</p>
                <h3 className="mt-8 font-sans text-sm font-medium text-mute">Common challenges</h3>
                <ul className="mt-3 space-y-2.5">
                  {ind.challenges.map((c) => <li key={c} className="flex gap-2.5 text-[0.95rem] text-ink/80"><AlertCircle className="mt-1 h-4 w-4 shrink-0 text-rose" aria-hidden />{c}</li>)}
                </ul>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <ul className="grid gap-px overflow-hidden rounded-[1.5rem] bg-burgundy/10 sm:grid-cols-3">
                  {ind.solutions.map((s) => (
                    <li key={s.title} className="bg-ivory p-6">
                      <h3 className="font-display text-lg text-burgundy">{s.title}</h3>
                      <p className="mt-2 text-[0.93rem] text-ink/70">{s.body}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-mute">
                  Relevant services:
                  {ind.services.map((sl) => { const s = serviceBySlug(sl)!; return <Link key={sl} to={`/solutions/${sl}`} className="rounded-full bg-burgundy/[0.06] px-3 py-1 text-burgundy hover:bg-burgundy/10">{s.name}</Link> })}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>
      <CtaBand title="Working in a sector not listed here?" body="These are examples, not limits. Tell us about your organisation and the problem you want to solve." />
    </>
  )
}
