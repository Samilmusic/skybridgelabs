/// <reference types="@cloudflare/workers-types" />
import { validateInquiry, inquiryOptions, type InquiryInput } from '../../src/lib/inquiry'

interface Env {
  SUPABASE_URL?: string
  SUPABASE_SERVICE_ROLE_KEY?: string
  TURNSTILE_SECRET_KEY?: string
  RESEND_API_KEY?: string
  INQUIRY_NOTIFY_TO?: string
  INQUIRY_NOTIFY_FROM?: string
}

const FALLBACK = 'office@skybridgelab.com'
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } })

const labelOf = (list: { value: string; label: string }[], v: string) => list.find((o) => o.value === v)?.label ?? v
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function reference() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const r = crypto.getRandomValues(new Uint8Array(3))
  return `SBL-${d}-${Array.from(r, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Same-origin only
  const origin = request.headers.get('Origin')
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { ok: false, error: 'Cross-origin submissions are not accepted.' })
  if (!request.headers.get('Content-Type')?.includes('application/json')) return json(415, { ok: false, error: 'Send the inquiry as JSON.' })
  const raw = await request.text()
  if (raw.length > 20_000) return json(413, { ok: false, error: 'The inquiry is too large. Shorten the description and try again.' })

  let body: Partial<InquiryInput> & { website?: string; elapsedMs?: number; turnstileToken?: string }
  try { body = JSON.parse(raw) } catch { return json(400, { ok: false, error: 'The inquiry could not be read. Refresh the page and try again.' }) }

  // Spam protection 1: honeypot. Bots get a normal-looking response and nothing is stored.
  if (body.website) return json(200, { ok: true, reference: reference() })
  // Spam protection 2: minimum completion time
  if (typeof body.elapsedMs !== 'number' || body.elapsedMs < 3000) return json(400, { ok: false, error: 'The form was submitted too quickly. Wait a moment and submit again.' })
  // Spam protection 3: Cloudflare Turnstile, when configured
  const ip = request.headers.get('CF-Connecting-IP') ?? ''
  if (env.TURNSTILE_SECRET_KEY) {
    const form = new FormData()
    form.append('secret', env.TURNSTILE_SECRET_KEY)
    form.append('response', body.turnstileToken ?? '')
    if (ip) form.append('remoteip', ip)
    const v = (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form }).then((r) => r.json()).catch(() => ({ success: false }))) as { success: boolean }
    if (!v.success) return json(400, { ok: false, error: 'Verification failed. Complete the verification check and submit again.' })
  }

  const input: InquiryInput = {
    fullName: String(body.fullName ?? '').trim(),
    company: String(body.company ?? '').trim(),
    email: String(body.email ?? '').trim().toLowerCase(),
    country: String(body.country ?? ''),
    companySize: String(body.companySize ?? ''),
    services: Array.isArray(body.services) ? body.services.map(String).slice(0, 12) : [],
    budget: String(body.budget ?? ''),
    description: String(body.description ?? '').trim(),
    contactMethod: String(body.contactMethod ?? 'email'),
    phone: String(body.phone ?? '').trim(),
    consent: body.consent === true,
  }
  const fieldErrors = validateInquiry(input)
  if (Object.keys(fieldErrors).length) return json(422, { ok: false, error: 'Some fields need attention.', fieldErrors })

  const ref = reference()
  const hasDb = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY)
  const hasMail = Boolean(env.RESEND_API_KEY && env.INQUIRY_NOTIFY_FROM)
  if (!hasDb && !hasMail) {
    return json(503, { ok: false, error: `Online inquiries are not connected yet. Please e-mail your inquiry to ${FALLBACK}.` })
  }

  let stored = false
  let mailed = false
  if (hasDb) {
    const res = await fetch(`${env.SUPABASE_URL}/rest/v1/inquiries`, {
      method: 'POST',
      headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        reference: ref, full_name: input.fullName, company: input.company, email: input.email, country: input.country,
        company_size: input.companySize, services: input.services, budget: input.budget, description: input.description,
        contact_method: input.contactMethod, phone: input.phone || null, consent: true,
        ip_country: request.headers.get('CF-IPCountry'), user_agent: request.headers.get('User-Agent')?.slice(0, 300) ?? null,
      }),
    }).catch(() => null)
    stored = Boolean(res?.ok)
  }
  if (hasMail) {
    const rows: [string, string][] = [
      ['Reference', ref], ['Name', input.fullName], ['Company', input.company], ['E-mail', input.email], ['Country', input.country],
      ['Company size', labelOf(inquiryOptions.companySizes, input.companySize)],
      ['Services', input.services.map((s) => labelOf(inquiryOptions.services, s)).join(', ')],
      ['Budget', labelOf(inquiryOptions.budgets, input.budget)],
      ['Preferred contact', labelOf(inquiryOptions.contactMethods, input.contactMethod) + (input.phone ? ` (${input.phone})` : '')],
    ]
    const html = `<h2>New project inquiry ${ref}</h2><table>${rows.map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`).join('')}</table><h3>Description</h3><p style="white-space:pre-wrap">${escapeHtml(input.description)}</p>`
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.INQUIRY_NOTIFY_FROM, to: [env.INQUIRY_NOTIFY_TO || FALLBACK], reply_to: input.email, subject: `Project inquiry ${ref} — ${input.company}`, html }),
    }).catch(() => null)
    mailed = Boolean(res?.ok)
  }

  if (!stored && !mailed) return json(502, { ok: false, error: `The inquiry could not be delivered. Please try again shortly or e-mail ${FALLBACK}.` })
  return json(200, { ok: true, reference: ref })
}

export const onRequestGet: PagesFunction<Env> = async () =>
  new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } })
