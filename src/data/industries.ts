export type Industry = { slug: string; name: string; focus: string; challenges: string[]; solutions: { title: string; body: string }[]; services: string[] }

export const industries: Industry[] = [
  {
    slug: 'professional-services', name: 'Professional services',
    focus: 'Knowledge retrieval, client portals and automated engagement administration for legal, accounting and consulting firms.',
    challenges: ['Expertise locked in documents and individual inboxes', 'Manual engagement onboarding and conflict checks', 'Time and billing data spread across tools'],
    solutions: [
      { title: 'Firm knowledge assistant', body: 'Governed retrieval over precedents, templates and internal guidance, respecting matter-level access restrictions.' },
      { title: 'Client portal', body: 'Secure document exchange, request tracking and invoice access for clients, integrated with practice-management systems.' },
      { title: 'Engagement automation', body: 'Automated intake, onboarding checklists and approval routing from first inquiry to engagement letter.' },
    ],
    services: ['enterprise-ai', 'software-engineering', 'business-automation'],
  },
  {
    slug: 'financial-services', name: 'Financial services',
    focus: 'Document intelligence, reconciliation agents and auditable workflows for lenders, brokers, payment and investment firms.',
    challenges: ['High document volumes in onboarding and underwriting', 'Reconciliation work concentrated in operations teams', 'Strict audit, data-residency and access requirements'],
    solutions: [
      { title: 'Document intelligence', body: 'Extraction and validation of data from statements, applications and identity documents, with human review of low-confidence fields.' },
      { title: 'Reconciliation agents', body: 'Supervised agents that match transactions and prepare exception packs with supporting evidence.' },
      { title: 'Governed analytics', body: 'A controlled data platform with lineage and access policies for management and regulatory reporting.' },
    ],
    services: ['ai-agents', 'data-analytics', 'cloud-infrastructure'],
  },
  {
    slug: 'retail-ecommerce', name: 'Retail and e-commerce',
    focus: 'Commerce, inventory and finance integration, customer-service automation and demand reporting.',
    challenges: ['Orders, stock and invoices out of sync across platforms', 'Seasonal peaks in customer-service volume', 'Limited visibility of margin by channel and product'],
    solutions: [
      { title: 'Commerce integration', body: 'Reliable synchronisation between storefront, marketplaces, warehouse and accounting systems.' },
      { title: 'Service automation', body: 'AI-assisted triage and drafted responses for order and delivery inquiries, with agent approval.' },
      { title: 'Margin analytics', body: 'Unified sales, cost and returns data modelled into channel and product profitability views.' },
    ],
    services: ['business-automation', 'software-engineering', 'data-analytics'],
  },
  {
    slug: 'logistics', name: 'Logistics and supply chain',
    focus: 'Shipment-document processing, partner integrations and operational visibility across carriers and warehouses.',
    challenges: ['Paper-heavy shipping and customs documentation', 'Many partner systems with inconsistent data formats', 'Exceptions discovered too late to act on'],
    solutions: [
      { title: 'Document processing', body: 'Capture of bills of lading, invoices and customs forms into structured records with validation.' },
      { title: 'Partner integration hub', body: 'A single integration layer that normalises data from carriers, warehouses and customers.' },
      { title: 'Exception monitoring', body: 'Near-real-time dashboards and alerts for delays, discrepancies and service-level risks.' },
    ],
    services: ['business-automation', 'software-engineering', 'data-analytics'],
  },
  {
    slug: 'real-estate', name: 'Real estate and property',
    focus: 'Tenant and owner portals, lease-document intelligence and maintenance workflow automation.',
    challenges: ['Lease terms buried in long documents', 'Maintenance requests tracked by phone and e-mail', 'Portfolio reporting assembled manually'],
    solutions: [
      { title: 'Lease intelligence', body: 'Extraction of key dates, obligations and clauses across a lease portfolio, with search and alerts.' },
      { title: 'Tenant and owner portals', body: 'Self-service for requests, documents and statements, connected to property-management systems.' },
      { title: 'Portfolio reporting', body: 'Automated occupancy, arrears and maintenance reporting across properties.' },
    ],
    services: ['enterprise-ai', 'software-engineering', 'data-analytics'],
  },
  {
    slug: 'healthcare-administration', name: 'Healthcare administration',
    focus: 'Administrative automation, scheduling and back-office integration for clinics and healthcare service providers.',
    challenges: ['Administrative load on clinical and front-desk staff', 'Disconnected scheduling, billing and records systems', 'Elevated privacy and data-protection obligations'],
    solutions: [
      { title: 'Administrative automation', body: 'Referral intake, appointment reminders and claims-preparation workflows with privacy controls.' },
      { title: 'System integration', body: 'Integration between scheduling, billing and practice-management systems through approved interfaces.' },
      { title: 'Managed IT', body: 'Account, device and application administration with access reviews and security baselines.' },
    ],
    services: ['business-automation', 'managed-technology', 'software-engineering'],
  },
  {
    slug: 'hospitality', name: 'Hospitality and travel',
    focus: 'Guest communication automation, booking integrations and revenue reporting across properties.',
    challenges: ['High volumes of repetitive guest inquiries', 'Bookings across many channels and systems', 'Fragmented revenue and occupancy data'],
    solutions: [
      { title: 'Guest communication', body: 'AI-drafted responses to common guest questions grounded in property information, reviewed by staff.' },
      { title: 'Channel integration', body: 'Synchronisation of availability, rates and bookings between channel managers and property systems.' },
      { title: 'Revenue dashboards', body: 'Consolidated occupancy, rate and channel performance reporting.' },
    ],
    services: ['enterprise-ai', 'business-automation', 'data-analytics'],
  },
  {
    slug: 'technology-saas', name: 'Technology and SaaS companies',
    focus: 'Product engineering capacity, AI features, public APIs and cloud cost management.',
    challenges: ['Roadmap pressure on a small engineering team', 'Adding AI features without compromising reliability', 'Rising cloud and AI-model costs'],
    solutions: [
      { title: 'Product engineering', body: 'Dedicated engineering capacity working in your repositories and processes.' },
      { title: 'AI feature delivery', body: 'Design, evaluation and rollout of AI features with quality metrics and cost controls.' },
      { title: 'Cloud and model FinOps', body: 'Cost attribution, right-sizing and model-routing to control infrastructure and inference spend.' },
    ],
    services: ['software-engineering', 'enterprise-ai', 'cloud-infrastructure'],
  },
  {
    slug: 'public-sector-ngo', name: 'Non-profit and public bodies',
    focus: 'Case-management tools, grant and programme reporting, and modernisation of legacy administrative systems.',
    challenges: ['Ageing systems that are expensive to change', 'Reporting obligations to multiple funders or authorities', 'Constrained budgets and procurement rules'],
    solutions: [
      { title: 'Case management', body: 'Purpose-built case and programme tools with role-based access and audit history.' },
      { title: 'Programme reporting', body: 'Automated assembly of outcome and financial reports from operational data.' },
      { title: 'Incremental modernisation', body: 'Phased replacement of legacy systems without a high-risk single migration.' },
    ],
    services: ['software-engineering', 'data-analytics', 'managed-technology'],
  },
]
