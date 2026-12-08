import { Link } from 'react-router-dom'
import Logo from './Logo'
import { services } from '../data/services'
import { company } from '../lib/company'

const cols = [
  { title: 'Solutions', links: [...services.map((s) => ({ to: `/solutions/${s.slug}`, label: s.name })), { to: '/solutions#consulting', label: 'Consulting & transformation' }] },
  { title: 'Platform', links: [{ to: '/platform', label: 'Operations platform' }, { to: '/demo', label: 'Interactive demo' }, { to: '/portal', label: 'Client portal' }, { to: '/industries', label: 'Industries' }] },
  { title: 'Company', links: [{ to: '/about', label: 'About' }, { to: '/pricing', label: 'Engagement models' }, { to: '/security', label: 'Security' }, { to: '/contact', label: 'Contact' }] },
  { title: 'Legal', links: [{ to: '/legal/privacy', label: 'Privacy Policy' }, { to: '/legal/terms', label: 'Terms of Service' }, { to: '/legal/refunds', label: 'Refund & Cancellation' }, { to: '/legal/cookies', label: 'Cookie Policy' }] },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-ivory">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full bg-burgundy/25 blur-3xl" />
      <div className="wrap relative pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-ivory/60">Enterprise AI, software engineering, automation, cloud and managed technology for organisations of every size.</p>
            <a href={`mailto:${company.email}`} className="mt-6 inline-block font-display text-2xl text-ivory underline decoration-rose/40 decoration-1 underline-offset-[6px] hover:decoration-rose">{company.email}</a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="font-sans text-sm font-medium text-ivory/60">{c.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => <li key={l.to}><Link to={l.to} className="text-[0.95rem] text-ivory/80 hover:text-ivory">{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-white/10 pt-8 text-sm text-ivory/65 md:grid-cols-3">
          <dl className="space-y-1">
            <dt className="text-ivory/60">Legal entity</dt>
            <dd className="text-ivory/75">{company.legalName}</dd>
            <dd>Limited liability company registered in {company.jurisdiction}</dd>
          </dl>
          <dl className="space-y-1">
            <dt className="text-ivory/60">Registration</dt>
            <dd>Wyoming filing ID <span className="text-ivory/75">{company.filingId}</span></dd>
            <dd>Established {company.established}</dd>
          </dl>
          <dl className="space-y-1">
            <dt className="text-ivory/60">Principal operating location</dt>
            <dd className="text-ivory/75">{company.operatingLocation}</dd>
            <dd><a href={`mailto:${company.email}`} className="hover:text-ivory">{company.email}</a></dd>
          </dl>
        </div>
        <p className="mt-10 text-xs text-ivory/60">© 2026 {company.legalName}. All rights reserved. Product names and trademarks of third parties belong to their respective owners.</p>
      </div>
    </footer>
  )
}
