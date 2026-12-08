import { company } from '../lib/company'

export type LegalSection = { id: string; heading: string; body: (string | string[])[] }
export type LegalDoc = { slug: string; title: string; summary: string; updated: string; sections: LegalSection[] }

const E = company.email
const updated = 'December 8, 2026'

export const legalDocs: LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    summary: `This policy explains how ${company.legalName} collects, uses, shares and protects personal data when you use our website, client portal and services.`,
    updated,
    sections: [
      { id: 'who', heading: 'Who we are', body: [`${company.legalName} (“Sky Bridge Labs”, “we”, “us”) is a limited liability company registered in ${company.jurisdiction} (filing ID ${company.filingId}) with its principal operating location in ${company.operatingLocation}. We are the controller of the personal data described in this policy. Contact us about privacy at ${E}.`] },
      { id: 'collect', heading: 'Personal data we collect', body: ['We collect only what we need for the purposes below:', ['Inquiry data: name, company, business e-mail, country, company size, services of interest, budget range, project description, preferred contact method and, if provided, phone number.', 'Client portal data: account e-mail, name, organisation membership, role, and the content you create in the portal such as service requests, support tickets, documents and messages.', 'Commercial data: contact details of client representatives, contracts, invoices and payment records.', 'Technical data: IP address, browser user agent, approximate country derived from IP, and security logs generated when you use the website or portal.', 'Correspondence: e-mails and messages you send us.']] },
      { id: 'use', heading: 'How we use personal data', body: [['To respond to inquiries and prepare proposals.', 'To deliver contracted services, operate the client portal and provide support.', 'To issue invoices, maintain accounting records and meet legal obligations.', 'To protect the website and portal against fraud, spam and abuse.', 'To improve our website and services using aggregated, non-identifying information.'], 'We do not sell personal data, and we do not use it for third-party advertising.'] },
      { id: 'basis', heading: 'Legal bases', body: ['Where data-protection laws such as the EU or UK GDPR or the UAE Personal Data Protection Law apply, we rely on: your consent (inquiry form submissions); performance of a contract or steps taken at your request before entering into one; compliance with legal obligations; and our legitimate interests in operating and securing our business, balanced against your rights.'] },
      { id: 'share', heading: 'Who we share it with', body: ['We share personal data only with service providers that process it on our behalf under contractual confidentiality and security obligations, for example:', ['Cloudflare (website hosting, content delivery, security and spam protection).', 'Supabase (client portal authentication and database hosting).', 'Our e-mail delivery provider (sending notifications and correspondence).', 'Professional advisers such as accountants and lawyers, where necessary.'], 'We may disclose data where required by law or to protect our legal rights. Client data processed while delivering services is handled under the data-processing terms of the relevant client agreement.'] },
      { id: 'transfers', heading: 'International transfers', body: ['Our service providers may process data in countries other than your own, including the United States and the European Union. Where required, we rely on appropriate safeguards such as standard contractual clauses.'] },
      { id: 'retention', heading: 'Retention', body: ['Inquiry data that does not lead to an engagement is deleted within 24 months of the last contact. Client and commercial records are kept for the duration of the relationship and afterwards for as long as required by accounting, tax and legal obligations. Security logs are kept for a limited period appropriate to their purpose.'] },
      { id: 'security', heading: 'Security', body: ['We use encryption in transit, access controls, row-level security in the client portal database and least-privilege access for staff. No system is completely secure; if we become aware of a breach affecting your personal data we will notify you and authorities where required by law. See our Security page for more detail.'] },
      { id: 'rights', heading: 'Your rights', body: [`Depending on where you live, you may have the right to access, correct, delete, restrict or object to the processing of your personal data, to data portability, and to withdraw consent at any time. To exercise these rights, e-mail ${E}. We will respond within the period required by applicable law. You may also complain to your local data-protection authority.`] },
      { id: 'children', heading: 'Children', body: ['Our website and services are intended for businesses and are not directed at children under 16. We do not knowingly collect their personal data.'] },
      { id: 'changes', heading: 'Changes to this policy', body: ['We will post any changes on this page and update the date above. Material changes will be notified to portal users by e-mail.'] },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    summary: 'These terms govern your use of the Sky Bridge Labs website and client portal. Services we provide to clients are governed by the separate written agreement for that engagement.',
    updated,
    sections: [
      { id: 'agreement', heading: 'Agreement to these terms', body: [`By using skybridgelab.com or the client portal you agree to these terms. The website is operated by ${company.legalName}, registered in ${company.jurisdiction}, filing ID ${company.filingId}. If you use the website on behalf of an organisation, you confirm you are authorised to accept these terms for it.`] },
      { id: 'services', heading: 'Services and client agreements', body: ['Information on this website describes the types of services we offer. It is not an offer capable of acceptance. Any engagement is governed by a written proposal, statement of work, service agreement or master services agreement signed or accepted by both parties. If those documents conflict with these terms, the engagement documents prevail.'] },
      { id: 'demo', heading: 'Demonstrations', body: ['The interactive platform demo and other illustrative examples on this website use fictional data. They show the kind of functionality we provide and are not representations of the results, performance or features of any specific engagement.'] },
      { id: 'portal', heading: 'Client portal accounts', body: [['Portal access is provided to authorised representatives of clients.', 'You must keep your credentials confidential and notify us promptly of any unauthorised use.', 'You must not attempt to access data belonging to another organisation, interfere with the portal’s security, or upload malicious code or unlawful content.', 'We may suspend access to protect the security of the portal or where an agreement has ended.']] },
      { id: 'ip', heading: 'Intellectual property', body: ['The website, its design, text, graphics and code are owned by Sky Bridge Labs or its licensors. You may view and print pages for your own business purposes. Ownership of deliverables created for clients is set out in the relevant engagement agreement.'] },
      { id: 'acceptable', heading: 'Acceptable use', body: ['You must not use the website to send unlawful, misleading or harmful content, to attempt unauthorised access, to scrape it at a rate that degrades service, or to submit inquiries on behalf of others without authorisation.'] },
      { id: 'disclaimer', heading: 'Disclaimers', body: ['The website is provided “as is”. We aim to keep information accurate and current but do not warrant that it is complete or error-free, or that the website will be uninterrupted. Nothing on this website is legal, financial or regulatory advice.'] },
      { id: 'liability', heading: 'Limitation of liability', body: ['To the extent permitted by law, Sky Bridge Labs is not liable for indirect or consequential losses arising from use of the website. Liability in connection with services is governed solely by the applicable engagement agreement. Nothing in these terms limits liability that cannot be limited by law.'] },
      { id: 'law', heading: 'Governing law', body: ['These website terms are governed by the laws of the State of Wyoming, United States, without regard to conflict-of-law rules. Governing law and dispute resolution for services are set out in each engagement agreement.'] },
      { id: 'contact', heading: 'Contact', body: [`Questions about these terms: ${E}.`] },
    ],
  },
  {
    slug: 'refunds',
    title: 'Refund and Cancellation Policy',
    summary: 'How cancellations, refunds and terminations work for Sky Bridge Labs projects and managed services. Where a signed agreement contains different terms, the agreement applies.',
    updated,
    sections: [
      { id: 'scope', heading: 'Scope of this policy', body: ['This policy summarises our standard approach. The specific cancellation, termination and refund terms for each engagement are stated in its proposal or agreement, and those terms take precedence over this summary.'] },
      { id: 'projects', heading: 'Project-based work', body: [['You may cancel a project by written notice to us at any time.', 'Fees are payable for work performed and expenses committed up to the effective date of cancellation, including any completed milestones.', 'Where you have paid in advance for work not yet performed, we refund the unused portion, less any non-cancellable third-party costs, within 30 days of cancellation.', 'Deliverables completed and paid for at the time of cancellation are handed over in their current state.']] },
      { id: 'discovery', heading: 'Discovery and assessments', body: ['Fixed-fee discovery phases and assessments are non-refundable once the engagement has started, because their value lies in work performed early. If you cancel before work starts, any amount paid is refunded in full.'] },
      { id: 'managed', heading: 'Managed services', body: [['Managed services run for the minimum term and with the notice period stated in the service agreement.', 'Fees for service periods already delivered are not refundable.', 'If we terminate a managed service for our convenience, we refund any fees paid for periods after termination.', 'Where an agreement provides service credits for missed service levels, those credits are the remedy for that shortfall.']] },
      { id: 'third', heading: 'Third-party costs', body: ['Software licences, cloud usage, AI-model usage and other third-party charges procured for you are subject to the vendor’s own refund terms. Where possible these accounts are held in your name.'] },
      { id: 'disputes', heading: 'Billing disputes', body: [`If you believe an invoice is incorrect, contact ${E} within 30 days of the invoice date with the invoice number and the reason. We will review and respond within 10 business days, and issue a credit or refund where an error is confirmed.`] },
      { id: 'how', heading: 'How to request a cancellation or refund', body: [`E-mail ${E} from an authorised contact, stating the agreement or invoice reference and the effective date requested. We confirm receipt in writing.`] },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    summary: 'Which cookies and similar storage technologies the Sky Bridge Labs website and client portal use, and how to control them.',
    updated,
    sections: [
      { id: 'approach', heading: 'Our approach', body: ['We do not use advertising cookies, cross-site tracking or third-party analytics cookies on this website. We use only the storage needed to deliver and secure the website and portal, so no cookie consent banner is shown.'] },
      { id: 'list', heading: 'What is used', body: [['Cloudflare security cookies (for example __cf_bm or cf_clearance) may be set by our hosting provider to distinguish people from automated traffic. They are strictly necessary and short-lived.', 'Cloudflare Turnstile, used on the inquiry form to prevent spam, may use storage to complete its verification check.', 'Client portal sessions: when you sign in, an authentication session is stored in your browser’s local storage so you stay signed in. It is removed when you sign out.', 'Demonstration preferences: the platform demo stores nothing on your device; all changes reset when you leave the page.']] },
      { id: 'control', heading: 'How to control storage', body: ['You can block or delete cookies and local storage in your browser settings. Blocking strictly necessary storage may prevent the inquiry form or client portal from working.'] },
      { id: 'changes', heading: 'Changes', body: [`If we introduce analytics or other non-essential cookies, we will update this policy and ask for consent where the law requires. Questions: ${E}.`] },
    ],
  },
]
