import { Link, useParams } from 'react-router-dom'
import { legalDocs } from '../data/legal'
import NotFound from './NotFound'

export default function Legal() {
  const { doc } = useParams()
  const d = legalDocs.find((x) => x.slug === doc)
  if (!d) return <NotFound />
  return (
    <div className="on-light bg-ivory">
      <section className="border-b hairline bg-[#F1EBE6]">
        <div className="wrap py-16 lg:py-20">
          <nav aria-label="Legal documents" className="flex flex-wrap gap-2">
            {legalDocs.map((x) => (
              <Link key={x.slug} to={`/legal/${x.slug}`} aria-current={x.slug === d.slug ? 'page' : undefined} className={`rounded-full px-4 py-1.5 text-sm ${x.slug === d.slug ? 'bg-burgundy text-ivory' : 'text-burgundy ring-1 ring-burgundy/20 hover:bg-burgundy/5'}`}>{x.title}</Link>
            ))}
          </nav>
          <h1 className="display-lg mt-10 text-burgundy-deep">{d.title}</h1>
          <p className="lede mt-5 max-w-3xl text-ink/70">{d.summary}</p>
          <p className="mt-5 text-sm text-mute">Last updated {d.updated}</p>
        </div>
      </section>
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <nav aria-label="On this page" className="lg:col-span-3">
          <ol className="space-y-2 text-sm lg:sticky lg:top-28">
            {d.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-ink/65 hover:text-burgundy">{s.heading}</a></li>)}
          </ol>
        </nav>
        <article className="max-w-[44rem] lg:col-span-8 lg:col-start-5">
          {d.sections.map((s) => (
            <section key={s.id} id={s.id} className="border-t hairline py-8 first:border-t-0 first:pt-0">
              <h2 className="font-display text-2xl text-burgundy-deep">{s.heading}</h2>
              <div className="mt-4 space-y-4 text-ink/80">
                {s.body.map((b, i) => Array.isArray(b)
                  ? <ul key={i} className="list-disc space-y-2 pl-5 marker:text-rose">{b.map((li) => <li key={li}>{li}</li>)}</ul>
                  : <p key={i}>{b}</p>)}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
  )
}
