export type PageMeta = {
  path: string
  title: string
  description: string
  /** Excluded from sitemap and marked noindex */
  noindex?: boolean
  changefreq?: 'weekly' | 'monthly' | 'yearly'
  priority?: number
}

export const pages: PageMeta[] = [
  { path: '/', title: 'Sky Bridge Labs — Enterprise AI, software engineering and managed technology', description: 'Sky Bridge Labs LLC designs, builds and operates enterprise AI, custom software, automation and cloud systems for small businesses, mid-sized companies and large enterprises.', priority: 1, changefreq: 'monthly' },
  { path: '/solutions', title: 'Solutions — Sky Bridge Labs', description: 'Enterprise AI, software engineering, AI agents, business automation, cloud infrastructure, managed technology, data analytics, consulting and digital transformation services.', priority: 0.9 },
  { path: '/solutions/enterprise-ai', title: 'Enterprise AI solutions — Sky Bridge Labs', description: 'Retrieval systems, model integration, evaluation and governed AI workspaces built around your data, your controls and measurable business outcomes.', priority: 0.8 },
  { path: '/solutions/software-engineering', title: 'Custom software engineering and API development — Sky Bridge Labs', description: 'Custom web applications, client portals, internal tools, APIs and system integrations, engineered for maintainability and delivered through a documented release process.', priority: 0.8 },
  { path: '/solutions/ai-agents', title: 'AI agent development — Sky Bridge Labs', description: 'Task-specific AI agents that use your tools and systems under defined permissions, human approval checkpoints, audit logging and continuous evaluation.', priority: 0.8 },
  { path: '/solutions/business-automation', title: 'Business process automation — Sky Bridge Labs', description: 'Process mapping, workflow orchestration and system-to-system automation that removes repetitive work while keeping exceptions visible and controlled.', priority: 0.8 },
  { path: '/solutions/cloud-infrastructure', title: 'Cloud infrastructure and management — Sky Bridge Labs', description: 'Cloud architecture, infrastructure as code, deployment pipelines, observability, cost management and ongoing operations across major cloud providers.', priority: 0.8 },
  { path: '/solutions/managed-technology', title: 'Managed IT, SaaS and AI workspace management — Sky Bridge Labs', description: 'Recurring managed services for software subscriptions, AI workspaces, user access, technical support and operational administration under agreed service levels.', priority: 0.8 },
  { path: '/solutions/data-analytics', title: 'Data analytics and business intelligence — Sky Bridge Labs', description: 'Data pipelines, warehouse modelling, metric definitions and decision dashboards that give leadership consistent, trustworthy numbers.', priority: 0.8 },
  { path: '/industries', title: 'Industries — Sky Bridge Labs', description: 'How Sky Bridge Labs applies AI, software and managed technology to professional services, financial services, retail, logistics, real estate, healthcare administration and more.', priority: 0.7 },
  { path: '/platform', title: 'The operations platform — Sky Bridge Labs', description: 'One operational view of AI workspaces, agents, automations, cloud resources, software subscriptions, budgets and support for organisations under a Sky Bridge Labs managed agreement.', priority: 0.7 },
  { path: '/demo', title: 'Interactive platform demo — Sky Bridge Labs', description: 'Explore an interactive demonstration of the Sky Bridge Labs operations platform. All records shown are fictional demonstration data.', priority: 0.6 },
  { path: '/pricing', title: 'Pricing and engagement models — Sky Bridge Labs', description: 'How Sky Bridge Labs structures custom projects, recurring managed services and enterprise agreements, and how a proposal is scoped and priced.', priority: 0.7 },
  { path: '/about', title: 'About Sky Bridge Labs LLC', description: 'Company information for Sky Bridge Labs LLC: Wyoming limited liability company, filing ID 2026-002153753, operating from Dubai, United Arab Emirates.', priority: 0.7 },
  { path: '/contact', title: 'Contact and project inquiries — Sky Bridge Labs', description: 'Send a project inquiry to Sky Bridge Labs. Tell us about your organisation, the services you need and your timeline.', priority: 0.8 },
  { path: '/security', title: 'Security — Sky Bridge Labs', description: 'How Sky Bridge Labs approaches access control, data handling, secure engineering, AI safety controls, incident response and vulnerability disclosure.', priority: 0.5, changefreq: 'yearly' },
  { path: '/portal', title: 'Client portal — Sky Bridge Labs', description: 'Secure sign-in for Sky Bridge Labs clients to view projects, service requests, support tickets, documents and invoices.', noindex: true },
  { path: '/legal/privacy', title: 'Privacy Policy — Sky Bridge Labs', description: 'How Sky Bridge Labs LLC collects, uses, shares and protects personal data.', priority: 0.3, changefreq: 'yearly' },
  { path: '/legal/terms', title: 'Terms of Service — Sky Bridge Labs', description: 'Terms governing use of the Sky Bridge Labs website, client portal and services.', priority: 0.3, changefreq: 'yearly' },
  { path: '/legal/refunds', title: 'Refund and Cancellation Policy — Sky Bridge Labs', description: 'How cancellations, refunds and service terminations are handled for Sky Bridge Labs projects and managed services.', priority: 0.3, changefreq: 'yearly' },
  { path: '/legal/cookies', title: 'Cookie Policy — Sky Bridge Labs', description: 'Which cookies and similar technologies the Sky Bridge Labs website uses and how to control them.', priority: 0.3, changefreq: 'yearly' },
]

export const notFoundMeta: PageMeta = { path: '/404', title: 'Page not found — Sky Bridge Labs', description: 'The page you requested does not exist.', noindex: true }

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const exact = pages.find((p) => p.path === clean)
  if (exact) return exact
  if (clean.startsWith('/demo')) return pages.find((p) => p.path === '/demo')!
  if (clean.startsWith('/portal')) return pages.find((p) => p.path === '/portal')!
  return notFoundMeta
}
