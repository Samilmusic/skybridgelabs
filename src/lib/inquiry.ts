// Shared between the browser form and the /api/inquiry Pages Function so that
// validation rules are identical on both sides. Keep this file free of DOM APIs.

export type InquiryInput = {
  fullName: string
  company: string
  email: string
  country: string
  companySize: string
  services: string[]
  budget: string
  description: string
  contactMethod: string
  phone: string
  consent: boolean
}
export type FieldErrors = Partial<Record<keyof InquiryInput, string>>

export const inquiryOptions = {
  companySizes: [
    { value: '1-10', label: '1–10' },
    { value: '11-50', label: '11–50' },
    { value: '51-250', label: '51–250' },
    { value: '251-1000', label: '251–1,000' },
    { value: '1000+', label: '1,000+' },
  ],
  services: [
    { value: 'enterprise-ai', label: 'Enterprise AI' },
    { value: 'software-engineering', label: 'Custom software & APIs' },
    { value: 'ai-agents', label: 'AI agents' },
    { value: 'business-automation', label: 'Business automation' },
    { value: 'cloud-infrastructure', label: 'Cloud infrastructure' },
    { value: 'managed-technology', label: 'Managed IT, SaaS & AI workspaces' },
    { value: 'data-analytics', label: 'Data & analytics' },
    { value: 'consulting', label: 'Consulting & digital transformation' },
  ],
  budgets: [
    { value: 'under-10k', label: 'Under US$10,000' },
    { value: '10k-50k', label: 'US$10,000 – 50,000' },
    { value: '50k-150k', label: 'US$50,000 – 150,000' },
    { value: '150k-500k', label: 'US$150,000 – 500,000' },
    { value: '500k+', label: 'Over US$500,000' },
    { value: 'managed-monthly', label: 'Monthly managed-service budget' },
    { value: 'undecided', label: 'Not yet defined' },
  ],
  contactMethods: [
    { value: 'email', label: 'E-mail' },
    { value: 'phone', label: 'Phone call' },
    { value: 'video', label: 'Video call' },
    { value: 'whatsapp', label: 'WhatsApp' },
  ],
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[0-9 ()\-.]{7,32}$/
const has = (list: { value: string }[], v: string) => list.some((o) => o.value === v)

export function validateInquiry(i: InquiryInput): FieldErrors {
  const e: FieldErrors = {}
  const name = i.fullName?.trim() ?? ''
  if (name.length < 2) e.fullName = 'Enter your full name.'
  else if (name.length > 120) e.fullName = 'Full name must be 120 characters or fewer.'
  if ((i.company?.trim() ?? '').length < 2) e.company = 'Enter your company name.'
  else if (i.company.length > 160) e.company = 'Company name must be 160 characters or fewer.'
  if (!EMAIL_RE.test(i.email?.trim() ?? '') || i.email.length > 254) e.email = 'Enter a valid business e-mail address, like name@company.com.'
  if (!/^[A-Z]{2}$/.test(i.country ?? '')) e.country = 'Select your country.'
  if (!has(inquiryOptions.companySizes, i.companySize)) e.companySize = 'Select your company size.'
  if (!Array.isArray(i.services) || i.services.length === 0) e.services = 'Select at least one service.'
  else if (i.services.some((s) => !has(inquiryOptions.services, s))) e.services = 'Select services from the list.'
  if (!has(inquiryOptions.budgets, i.budget)) e.budget = 'Select an estimated budget range.'
  if (!has(inquiryOptions.contactMethods, i.contactMethod)) e.contactMethod = 'Select a preferred contact method.'
  if (i.contactMethod !== 'email' && !PHONE_RE.test(i.phone?.trim() ?? '')) e.phone = 'Enter a phone number including the country code, like +971 50 000 0000.'
  const d = i.description?.trim() ?? ''
  if (d.length < 30) e.description = 'Describe your project in at least 30 characters.'
  else if (d.length > 5000) e.description = 'Project description must be 5,000 characters or fewer.'
  if (i.consent !== true) e.consent = 'Confirm that we may use your details to respond.'
  return e
}
