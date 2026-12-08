import { Link } from 'react-router-dom'
import { company } from '../lib/company'

export default function CtaBand({ title = 'Tell us what you need to build, automate or run.', body = 'Share a short description of your organisation and objectives. We reply with next steps, the questions we need answered, and whether we are the right fit.' }: { title?: string; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-burgundy-deep text-ivory grain">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(60rem 30rem at 85% 120%, rgba(196,123,148,.35), transparent 60%), radial-gradient(40rem 24rem at 0% 0%, rgba(104,29,56,.9), transparent 70%)' }} />
      <div className="wrap relative grid gap-10 py-24 lg:grid-cols-12 lg:py-28">
        <h2 className="display-lg lg:col-span-7">{title}</h2>
        <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
          <p className="text-ivory/70">{body}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-ivory">Send a project inquiry</Link>
            <a href={`mailto:${company.email}`} className="btn-ghost-dark">E-mail {company.email}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
