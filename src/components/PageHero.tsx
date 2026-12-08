import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

type Crumb = { to: string; label: string }
export default function PageHero({ crumbs, title, lede, children, aside }: { crumbs?: Crumb[]; title: ReactNode; lede?: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-night text-ivory grain">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(48rem 26rem at 90% -10%, rgba(104,29,56,.75), transparent 70%), radial-gradient(30rem 20rem at 0% 110%, rgba(53,13,32,.9), transparent 70%)' }} />
      <div className="wrap relative pb-20 pt-14 lg:pb-24 lg:pt-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ivory/65">
              <li><Link to="/" className="hover:text-ivory">Home</Link></li>
              {crumbs.map((c, i) => (
                <li key={c.to} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  {i === crumbs.length - 1 ? <span aria-current="page" className="text-ivory/80">{c.label}</span> : <Link to={c.to} className="hover:text-ivory">{c.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={`grid gap-12 ${aside ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-5xl'}>
            <h1 className="display-xl">{title}</h1>
            {lede && <p className="lede mt-8 max-w-2xl text-ivory/70">{lede}</p>}
            {children}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
