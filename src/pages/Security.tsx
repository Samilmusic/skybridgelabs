import { Link } from 'react-router-dom'
import { KeyRound, Lock, Code2, Bot, Server, Siren, Bug, FileLock2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/CtaBand'
import { company } from '../lib/company'

const areas = [
  { icon: KeyRound, t: 'Access to client systems', b: ['Access is granted by the client, delegated to named individuals or service accounts, and scoped to the engagement.', 'Multi-factor authentication is required wherever the client platform supports it.', 'Access is reviewed regularly and removed when no longer needed or when an engagement ends.'] },
  { icon: Lock, t: 'Data handling', b: ['Client data is processed only for the purposes in the engagement agreement.', 'Data is encrypted in transit and, on the managed platforms we use, at rest.', 'We avoid copying production data into development environments; where test data is required it is minimised or synthetic.'] },
  { icon: Code2, t: 'Secure engineering', b: ['Code review on every change, automated tests and dependency vulnerability scanning in CI.', 'Secrets are held in managed secret stores, never in source code.', 'Authentication, authorisation and input validation are implemented server-side.'] },
  { icon: Bot, t: 'AI systems', b: ['Retrieval enforces the requesting user’s permissions.', 'Model providers are selected after reviewing their data-usage and retention terms.', 'Agents operate through scoped tools, with policy checks outside the model and human approval for consequential actions.', 'Prompts, responses and actions are logged for audit, subject to the client’s retention requirements.'] },
  { icon: Server, t: 'Infrastructure', b: ['Infrastructure is defined as code and changed through reviewed pipelines.', 'Production environments are separated from development and staging.', 'Backups are configured and restore procedures are tested.'] },
  { icon: FileLock2, t: 'Client portal', b: ['Authentication is handled by Supabase Auth.', 'Every table is protected by row-level security so users can only read records belonging to their organisation.', 'Administrative actions are restricted to administrator roles and recorded.'] },
]

export default function Security() {
  return (
    <>
      <PageHero crumbs={[{ to: '/security', label: 'Security' }]} title="Security is part of the specification, not a phase after it." lede="This page describes the security practices that apply to our engineering, AI and managed services, and how to report a vulnerability. Engagement-specific security commitments are set out in each client agreement." />
      <section className="on-light bg-ivory py-20 lg:py-28">
        <div className="wrap grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <div key={a.t}>
              <a.icon className="h-6 w-6 text-burgundy" aria-hidden />
              <h2 className="mt-4 font-display text-2xl text-burgundy-deep">{a.t}</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink/75">{a.b.map((x) => <li key={x} className="border-l-2 border-rose/50 pl-4">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-night py-20 text-ivory lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Siren className="h-6 w-6 text-rose" aria-hidden />
            <h2 className="display-md mt-4">Incident response</h2>
            <p className="mt-4 text-ivory/70">If we identify a security incident affecting a client’s systems or data, we contain it, investigate, and notify the client’s nominated contacts without undue delay, in line with the timelines in the client agreement and applicable law. Each incident is followed by a written review of cause and corrective actions.</p>
          </div>
          <div>
            <Bug className="h-6 w-6 text-rose" aria-hidden />
            <h2 className="display-md mt-4">Report a vulnerability</h2>
            <p className="mt-4 text-ivory/70">If you believe you have found a security vulnerability in this website or the client portal, e-mail <a className="underline decoration-rose/50" href={`mailto:${company.email}?subject=Security%20report`}>{company.email}</a> with the subject “Security report”, including steps to reproduce. Please do not access other users’ data, degrade service or publicly disclose the issue before we have responded. We will acknowledge reports and keep you informed of progress.</p>
            <p className="mt-4 text-sm text-ivory/65">A machine-readable contact is published at <a className="underline" href="/.well-known/security.txt">/.well-known/security.txt</a>.</p>
          </div>
        </div>
      </section>
      <section className="on-light bg-ivory py-14">
        <div className="wrap max-w-4xl text-ink/70">
          <p>Sky Bridge Labs does not currently hold third-party security certifications. Where a client requires specific controls, questionnaires or audit evidence, these are agreed as part of the engagement. See also our <Link to="/legal/privacy" className="text-burgundy underline">Privacy Policy</Link>.</p>
        </div>
      </section>
      <CtaBand title="Have security requirements for a project?" body="Share them with your inquiry. We will address them in the proposal." />
    </>
  )
}
