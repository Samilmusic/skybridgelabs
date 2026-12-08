import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, Loader2, Mail, MapPin, Building2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { company } from '../lib/company'
import { services } from '../data/services'
import { inquiryOptions, validateInquiry, type InquiryInput, type FieldErrors } from '../lib/inquiry'

const COUNTRY_CODES = 'AE AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA GB US UY UZ VU VA VE VN YE ZM ZW'.split(' ')

declare global {
  interface Window { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void } }
}

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
const empty: InquiryInput = { fullName: '', company: '', email: '', country: '', companySize: '', services: [], budget: '', description: '', contactMethod: 'email', phone: '', consent: false }

type Status = { kind: 'idle' } | { kind: 'submitting' } | { kind: 'success'; reference: string } | { kind: 'error'; message: string }

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState<InquiryInput>(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [token, setToken] = useState('')
  const startedAt = useRef(Date.now())
  const honeypot = useRef<HTMLInputElement>(null)
  const turnstileRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string>()
  const errorSummary = useRef<HTMLDivElement>(null)

  // Country names come from the browser's Intl data after mount, so server and client markup match during hydration.
  const [countries, setCountries] = useState<{ code: string; name: string }[]>([])
  useEffect(() => {
    try {
      const dn = new Intl.DisplayNames(['en'], { type: 'region' })
      setCountries(COUNTRY_CODES.map((c) => ({ code: c, name: dn.of(c) ?? c })).sort((a, b) => a.name.localeCompare(b.name)))
    } catch { setCountries(COUNTRY_CODES.map((c) => ({ code: c, name: c }))) }
  }, [])

  useEffect(() => {
    const pre = params.get('service')
    if (pre && inquiryOptions.services.some((s) => s.value === pre)) setForm((f) => (f.services.includes(pre) ? f : { ...f, services: [...f.services, pre] }))
  }, [params])

  useEffect(() => {
    if (!SITE_KEY || !turnstileRef.current) return
    const render = () => {
      if (window.turnstile && turnstileRef.current && !widgetId.current) {
        widgetId.current = window.turnstile.render(turnstileRef.current, { sitekey: SITE_KEY, theme: 'light', callback: (t: string) => setToken(t), 'expired-callback': () => setToken('') })
      }
    }
    if (window.turnstile) { render(); return }
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true; s.defer = true; s.onload = render
    document.head.appendChild(s)
  }, [])

  const set = <K extends keyof InquiryInput>(k: K, v: InquiryInput[K]) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validateInquiry(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus({ kind: 'idle' })
      requestAnimationFrame(() => errorSummary.current?.focus())
      return
    }
    if (SITE_KEY && !token) { setStatus({ kind: 'error', message: 'Please complete the verification check above the submit button.' }); return }
    setStatus({ kind: 'submitting' })
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot.current?.value ?? '', elapsedMs: Date.now() - startedAt.current, turnstileToken: token }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; fieldErrors?: FieldErrors }
      if (res.ok && data.ok) {
        setStatus({ kind: 'success', reference: data.reference ?? '' })
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      if (data.fieldErrors) setErrors(data.fieldErrors)
      setStatus({ kind: 'error', message: data.error ?? `The inquiry could not be sent (error ${res.status}). Please e-mail ${company.email} instead.` })
      if (widgetId.current) { window.turnstile?.reset(widgetId.current); setToken('') }
    } catch {
      setStatus({ kind: 'error', message: `Your connection appears to be offline, so the inquiry was not sent. Check your connection and try again, or e-mail ${company.email}.` })
    }
  }

  const errList = Object.entries(errors).filter(([, v]) => v) as [keyof InquiryInput, string][]
  const fieldProps = (k: keyof InquiryInput) => ({ id: `f-${k}`, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `e-${k}` : undefined })
  const Err = ({ k }: { k: keyof InquiryInput }) => (errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-sm text-red-800">{errors[k]}</p> : null)

  return (
    <>
      <PageHero crumbs={[{ to: '/contact', label: 'Contact' }]} title="Tell us what you want to build, automate or run." lede="Use the form to send a project inquiry directly to our team. We read every inquiry and reply by your preferred contact method." />
      <section className="on-light bg-ivory py-16 lg:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-8">
              <div>
                <h2 className="font-display text-2xl text-burgundy-deep">Contact details</h2>
                <ul className="mt-5 space-y-4 text-ink/80">
                  <li className="flex gap-3"><Mail className="mt-1 h-4 w-4 text-burgundy" aria-hidden /><a href={`mailto:${company.email}`} className="text-burgundy underline decoration-burgundy/30">{company.email}</a></li>
                  <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 text-burgundy" aria-hidden /><span>Principal operating location:<br />{company.operatingLocation}</span></li>
                  <li className="flex gap-3"><Building2 className="mt-1 h-4 w-4 text-burgundy" aria-hidden /><span>{company.legalName}<br />Registered in {company.jurisdiction}<br />Filing ID {company.filingId}</span></li>
                </ul>
              </div>
              <div className="rounded-2xl bg-[#F1EBE6] p-6">
                <h2 className="font-display text-xl text-burgundy-deep">What happens next</h2>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.95rem] text-ink/75">
                  <li>We confirm receipt and may ask clarifying questions.</li>
                  <li>We arrange a scoping call at a time that suits you.</li>
                  <li>You receive a written proposal before any work begins.</li>
                </ol>
              </div>
              <p className="text-sm text-mute">Existing clients should raise support requests through the <Link to="/portal" className="underline">client portal</Link>.</p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            {status.kind === 'success' ? (
              <div role="status" className="rounded-[1.75rem] bg-white p-8 ring-1 ring-burgundy/10 sm:p-12">
                <CheckCircle2 className="h-10 w-10 text-burgundy" aria-hidden />
                <h2 className="display-md mt-6 text-burgundy-deep">Inquiry received.</h2>
                <p className="mt-4 max-w-xl text-ink/75">Thank you, {form.fullName.split(' ')[0]}. Your inquiry has been delivered to our team{status.reference ? <> with reference <strong className="font-mono text-burgundy">{status.reference}</strong></> : null}. We will reply to {form.email} using your preferred contact method.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/solutions" className="btn-primary">Browse our solutions</Link>
                  <Link to="/demo" className="btn-ghost-light">Explore the platform demo</Link>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="rounded-[1.75rem] bg-white p-6 ring-1 ring-burgundy/10 sm:p-10" aria-labelledby="form-h">
                <h2 id="form-h" className="font-display text-2xl text-burgundy-deep">Project inquiry</h2>
                <p className="mt-2 text-sm text-mute">All fields are required unless marked optional.</p>

                {errList.length > 0 && (
                  <div ref={errorSummary} tabIndex={-1} role="alert" className="mt-6 rounded-xl bg-red-50 p-5 text-red-900 outline-none ring-1 ring-red-800/20">
                    <p className="flex items-center gap-2 font-medium"><AlertTriangle className="h-4 w-4" aria-hidden />Please correct {errList.length === 1 ? 'one field' : `${errList.length} fields`}:</p>
                    <ul className="mt-2 list-disc pl-6 text-sm">{errList.map(([k, m]) => <li key={k}><a href={`#f-${k}`} className="underline">{m}</a></li>)}</ul>
                  </div>
                )}

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-fullName" className="label text-ink">Full name</label>
                    <input {...fieldProps('fullName')} autoComplete="name" className={`field mt-2 ${errors.fullName ? 'field-invalid' : ''}`} value={form.fullName} onChange={(e) => set('fullName', e.target.value)} maxLength={120} />
                    <Err k="fullName" />
                  </div>
                  <div>
                    <label htmlFor="f-company" className="label text-ink">Company name</label>
                    <input {...fieldProps('company')} autoComplete="organization" className={`field mt-2 ${errors.company ? 'field-invalid' : ''}`} value={form.company} onChange={(e) => set('company', e.target.value)} maxLength={160} />
                    <Err k="company" />
                  </div>
                  <div>
                    <label htmlFor="f-email" className="label text-ink">Business e-mail</label>
                    <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" className={`field mt-2 ${errors.email ? 'field-invalid' : ''}`} value={form.email} onChange={(e) => set('email', e.target.value)} maxLength={254} />
                    <Err k="email" />
                  </div>
                  <div>
                    <label htmlFor="f-country" className="label text-ink">Country</label>
                    <select {...fieldProps('country')} autoComplete="country" className={`field mt-2 ${errors.country ? 'field-invalid' : ''}`} value={form.country} onChange={(e) => set('country', e.target.value)}>
                      <option value="">Select a country</option>
                      {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
                    </select>
                    <Err k="country" />
                  </div>
                  <div className="sm:col-span-2">
                    <fieldset>
                      <legend id="f-companySize" className="label text-ink">Company size</legend>
                      <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="f-companySize" aria-describedby={errors.companySize ? 'e-companySize' : undefined}>
                        {inquiryOptions.companySizes.map((o) => (
                          <label key={o.value} className={`cursor-pointer rounded-full px-4 py-2 text-sm ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-burgundy ${form.companySize === o.value ? 'bg-burgundy text-ivory ring-burgundy' : 'text-ink/80 ring-burgundy/20 hover:ring-burgundy/40'}`}>
                            <input type="radio" name="companySize" value={o.value} checked={form.companySize === o.value} onChange={() => set('companySize', o.value)} className="sr-only" />
                            {o.label}
                          </label>
                        ))}
                      </div>
                      <Err k="companySize" />
                    </fieldset>
                  </div>
                  <div className="sm:col-span-2">
                    <fieldset>
                      <legend id="f-services" className="label text-ink">Required services <span className="font-normal text-mute">(select all that apply)</span></legend>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2" aria-describedby={errors.services ? 'e-services' : undefined}>
                        {inquiryOptions.services.map((o) => {
                          const on = form.services.includes(o.value)
                          return (
                            <label key={o.value} className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-[0.95rem] ring-1 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-burgundy ${on ? 'bg-burgundy/[0.06] text-burgundy-deep ring-burgundy/50' : 'text-ink/80 ring-burgundy/15 hover:ring-burgundy/35'}`}>
                              <input type="checkbox" checked={on} onChange={() => set('services', on ? form.services.filter((s) => s !== o.value) : [...form.services, o.value])} className="h-4 w-4 accent-[#681D38]" />
                              {o.label}
                            </label>
                          )
                        })}
                      </div>
                      <Err k="services" />
                    </fieldset>
                  </div>
                  <div>
                    <label htmlFor="f-budget" className="label text-ink">Estimated project budget</label>
                    <select {...fieldProps('budget')} className={`field mt-2 ${errors.budget ? 'field-invalid' : ''}`} value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                      <option value="">Select a range</option>
                      {inquiryOptions.budgets.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <Err k="budget" />
                  </div>
                  <div>
                    <label htmlFor="f-contactMethod" className="label text-ink">Preferred contact method</label>
                    <select {...fieldProps('contactMethod')} className="field mt-2" value={form.contactMethod} onChange={(e) => set('contactMethod', e.target.value)}>
                      {inquiryOptions.contactMethods.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                  {form.contactMethod !== 'email' && (
                    <div className="sm:col-span-2">
                      <label htmlFor="f-phone" className="label text-ink">Phone number with country code</label>
                      <input {...fieldProps('phone')} type="tel" autoComplete="tel" className={`field mt-2 ${errors.phone ? 'field-invalid' : ''}`} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+971 …" maxLength={32} />
                      <Err k="phone" />
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <label htmlFor="f-description" className="label text-ink">Project description</label>
                    <p className="mt-1 text-sm text-mute">What are you trying to achieve, which systems are involved, and is there a timeline?</p>
                    <textarea {...fieldProps('description')} rows={7} className={`field mt-2 ${errors.description ? 'field-invalid' : ''}`} value={form.description} onChange={(e) => set('description', e.target.value)} maxLength={5000} />
                    <div className="mt-1 flex justify-between"><Err k="description" /><span className="ml-auto text-xs text-mute">{form.description.length} / 5000</span></div>
                  </div>
                  {/* Honeypot: hidden from people and assistive technology, filled by bots */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="f-website">Website</label>
                    <input ref={honeypot} id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 text-[0.95rem] text-ink/80">
                      <input {...fieldProps('consent')} type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-4 w-4 accent-[#681D38]" />
                      <span>I agree that Sky Bridge Labs may use these details to respond to my inquiry, as described in the <Link to="/legal/privacy" className="text-burgundy underline">Privacy Policy</Link>.</span>
                    </label>
                    <Err k="consent" />
                  </div>
                </div>

                {SITE_KEY && <div ref={turnstileRef} className="mt-6" />}

                {status.kind === 'error' && (
                  <div role="alert" className="mt-6 flex gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-900 ring-1 ring-red-800/20"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{status.message}</div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={status.kind === 'submitting'} className="btn-primary disabled:opacity-60">
                    {status.kind === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden />Sending inquiry…</> : 'Send inquiry'}
                  </button>
                  <p className="text-sm text-mute">Prefer e-mail? Write to <a href={`mailto:${company.email}`} className="underline">{company.email}</a>.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="bg-night py-14 text-ivory">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-2xl">Not sure which service you need?</p>
          <div className="flex flex-wrap gap-2">{services.slice(0, 4).map((s) => <Link key={s.slug} to={`/solutions/${s.slug}`} className="rounded-full px-4 py-2 text-sm ring-1 ring-white/20 hover:bg-white/5">{s.name}</Link>)}</div>
        </div>
      </section>
    </>
  )
}
