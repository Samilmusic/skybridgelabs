import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, Code2, Bot, Workflow, CloudCog, LifeBuoy, BarChart3 } from 'lucide-react'

export type DiagramNode = { id: string; label: string; detail: string; x: number; y: number; kind?: 'source' | 'core' | 'control' | 'output' }
export type Service = {
  slug: string
  name: string
  short: string
  summary: string
  icon: LucideIcon
  hero: { title: string; lede: string }
  intro: string[]
  diagram: { title: string; caption: string; nodes: DiagramNode[]; edges: [string, string][] }
  capabilities: { title: string; body: string }[]
  applications: { context: string; scenario: string; result: string }[]
  process: { stage: string; body: string; output: string }[]
  deliverables: string[]
  considerations: { title: string; body: string }[]
  engagement: string
  faqs: { q: string; a: string }[]
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'enterprise-ai',
    name: 'Enterprise AI',
    short: 'Enterprise AI',
    summary: 'Retrieval, model integration and governed AI workspaces built on your own data.',
    icon: BrainCircuit,
    hero: {
      title: 'AI that knows your business and answers to your controls.',
      lede: 'We design and implement AI systems that work with your documents, data and applications, with access rules, evaluation and cost controls built in from the first release.',
    },
    intro: [
      'Most organisations do not need another chat window. They need AI that can find the right contract clause, summarise a case history, draft a response in the house style or classify incoming requests, and do it with the same access rules that already govern the underlying information.',
      'Our Enterprise AI practice connects language models to your knowledge sources and business systems, measures answer quality against agreed test sets, and puts administrators in control of who can use which capability and at what cost. We are model-agnostic: we select providers and deployment options against your data-residency, security and budget requirements rather than a preferred vendor.',
    ],
    diagram: {
      title: 'Governed retrieval architecture',
      caption: 'Select a component to see what it does in a typical deployment.',
      nodes: [
        { id: 'src', label: 'Knowledge sources', detail: 'Document stores, wikis, ticketing systems, CRMs and databases are connected through read-only connectors that preserve source permissions.', x: 8, y: 30, kind: 'source' },
        { id: 'ing', label: 'Ingestion & indexing', detail: 'Content is parsed, chunked, enriched with metadata and embedded into a vector index. Re-indexing runs on change events or a schedule.', x: 32, y: 18, kind: 'core' },
        { id: 'acl', label: 'Access control', detail: 'Every retrieval is filtered by the requesting user’s identity and groups, so the model only sees content that person is permitted to read.', x: 32, y: 62, kind: 'control' },
        { id: 'orc', label: 'Orchestration', detail: 'Prompt templates, retrieval strategy, tool calls and response formatting are managed as versioned configuration, not hard-coded logic.', x: 56, y: 40, kind: 'core' },
        { id: 'mod', label: 'Model gateway', detail: 'Routes requests to approved model providers, applies rate limits and budgets, redacts sensitive fields and records usage per workspace.', x: 78, y: 18, kind: 'control' },
        { id: 'eval', label: 'Evaluation', detail: 'Automated test sets score accuracy, grounding and refusal behaviour on every configuration change before it reaches users.', x: 78, y: 64, kind: 'control' },
        { id: 'ux', label: 'Workspaces & APIs', detail: 'Answers are delivered through AI workspaces, embedded assistants inside existing applications, or APIs consumed by your own software.', x: 94, y: 40, kind: 'output' },
      ],
      edges: [['src', 'ing'], ['ing', 'orc'], ['acl', 'orc'], ['src', 'acl'], ['orc', 'mod'], ['orc', 'eval'], ['mod', 'ux'], ['eval', 'ux']],
    },
    capabilities: [
      { title: 'Knowledge retrieval systems', body: 'Search-and-answer systems over policies, contracts, technical documentation and case files, with citations back to the source passage so users can verify every answer.' },
      { title: 'Model integration', body: 'Integration of commercial and open-weight language models into existing applications through a gateway that handles authentication, routing, fallbacks and usage accounting.' },
      { title: 'Document intelligence', body: 'Extraction and classification of structured data from invoices, forms, correspondence and scanned documents, with confidence thresholds that route uncertain cases to people.' },
      { title: 'AI workspace deployment', body: 'Configuration and rollout of enterprise AI workspaces: single sign-on, group-based access, approved model lists, data-retention settings and usage reporting.' },
      { title: 'Evaluation and quality assurance', body: 'Test sets built from your real questions, automated scoring for accuracy and grounding, and regression checks that run before any prompt or model change is released.' },
      { title: 'Governance and cost control', body: 'Usage policies, budget limits per team, redaction of sensitive fields, audit trails of prompts and responses, and reporting suitable for risk and compliance review.' },
    ],
    applications: [
      { context: 'Legal and compliance teams', scenario: 'Search across contracts and regulatory guidance to answer clause-level questions with cited sources.', result: 'Faster first-pass review, with every answer traceable to a specific document.' },
      { context: 'Customer operations', scenario: 'Draft replies to inbound requests using approved knowledge-base content and the customer’s account history.', result: 'Consistent responses that agents review and send, rather than write from scratch.' },
      { context: 'Finance and procurement', scenario: 'Extract line items, totals and terms from supplier documents into the ERP with exception queues for low-confidence fields.', result: 'Less manual keying and a clear review trail for each extracted value.' },
      { context: 'Leadership and strategy', scenario: 'Give executives a governed AI workspace with access to internal reports and approved external models.', result: 'Productive use of AI without staff pasting sensitive material into unmanaged consumer tools.' },
    ],
    process: [
      { stage: 'Use-case assessment', body: 'We map candidate use cases against value, data availability, risk and implementation effort, and agree which one to deliver first.', output: 'Prioritised use-case register and success criteria' },
      { stage: 'Data and access review', body: 'We inventory the knowledge sources involved, how permissions work today and what must never leave your environment.', output: 'Data-flow diagram and access-control design' },
      { stage: 'Prototype and evaluation set', body: 'A working prototype is built against a representative subset of content and scored against questions supplied by your subject-matter experts.', output: 'Prototype, evaluation set and baseline scores' },
      { stage: 'Production build', body: 'We harden ingestion, access filtering, logging, monitoring and cost controls, and integrate the capability where people already work.', output: 'Production deployment and runbooks' },
      { stage: 'Adoption and improvement', body: 'Usage and quality are reviewed on a regular cadence; prompts, retrieval and model choices are tuned against the evaluation set.', output: 'Quality reports and change log' },
    ],
    deliverables: ['Use-case assessment and prioritisation', 'Solution architecture and data-flow documentation', 'Ingestion pipelines and search indexes', 'Model gateway configuration with budgets and redaction', 'Evaluation test sets and scoring reports', 'Administrator and end-user documentation', 'Monitoring dashboards and alerting', 'Handover or managed-service transition plan'],
    considerations: [
      { title: 'Your data stays governed', body: 'We design retrieval so permissions are enforced at query time and, where required, deploy within your own cloud tenancy. Provider data-usage terms are reviewed as part of model selection.' },
      { title: 'Measured, not assumed', body: 'Quality is reported as scores against an agreed test set. When a change lowers the score, it does not ship.' },
      { title: 'No lock-in to one model', body: 'Orchestration is separated from the model provider, so models can be changed as pricing, capability or policy requirements evolve.' },
    ],
    engagement: 'Typically delivered as a fixed-scope discovery and prototype, followed by a production project. Many clients then move the running system to a managed-service agreement covering monitoring, evaluation and model updates.',
    faqs: [
      { q: 'Which AI models do you work with?', a: 'We work with major commercial model providers and open-weight models. Selection depends on your requirements for quality, latency, cost, data residency and contractual terms, and is documented in the architecture decision record.' },
      { q: 'Can the system run inside our own cloud environment?', a: 'Yes. Indexes, orchestration and logs can be deployed in your cloud account. Where a hosted model API is used, we document exactly what data is sent to it and under which terms.' },
      { q: 'How do you stop the AI from making things up?', a: 'Answers are grounded in retrieved passages and cited. Evaluation sets measure how often responses are unsupported, and the system is configured to say it does not know when sources do not contain an answer. Risk is reduced and measured; it is never claimed to be zero.' },
      { q: 'Do we need clean, structured data first?', a: 'Not necessarily. Much of the value comes from unstructured documents. The assessment phase identifies any content quality issues that would materially affect results.' },
    ],
    related: ['ai-agents', 'data-analytics', 'managed-technology'],
  },
  {
    slug: 'software-engineering',
    name: 'Software Engineering',
    short: 'Software & APIs',
    summary: 'Custom applications, portals, internal tools, APIs and system integrations.',
    icon: Code2,
    hero: {
      title: 'Software engineered to be owned, operated and extended.',
      lede: 'We build web applications, client portals, internal tools and APIs with the documentation, tests and deployment pipelines that make them maintainable long after launch.',
    },
    intro: [
      'Off-the-shelf software covers the common case. The work that differentiates an organisation — its pricing logic, onboarding process, partner workflows or reporting obligations — usually ends up in spreadsheets and email because no product fits. That is where custom software earns its cost.',
      'Our engineering practice covers the full lifecycle: requirements, architecture, interface design, implementation, testing, deployment and support. We also build the connective tissue between systems — APIs, integration services and data synchronisation — so new software works with what you already run instead of becoming another silo.',
    ],
    diagram: {
      title: 'Application and integration layers',
      caption: 'A typical custom application, from interface to infrastructure.',
      nodes: [
        { id: 'web', label: 'Web & mobile interfaces', detail: 'Responsive web applications and client portals built with modern component frameworks and an accessible design system.', x: 10, y: 22, kind: 'source' },
        { id: 'admin', label: 'Internal tools', detail: 'Back-office screens for operations teams: queues, approvals, bulk actions and audit history.', x: 10, y: 64, kind: 'source' },
        { id: 'api', label: 'Application API', detail: 'A versioned API that enforces business rules, validation and authorisation. Every client, internal or external, goes through it.', x: 38, y: 42, kind: 'core' },
        { id: 'auth', label: 'Identity', detail: 'Single sign-on, role-based permissions and organisation-level tenancy, integrated with your identity provider.', x: 38, y: 82, kind: 'control' },
        { id: 'int', label: 'Integration services', detail: 'Connectors to ERP, CRM, payment, e-mail and third-party APIs with retries, idempotency and dead-letter handling.', x: 66, y: 22, kind: 'core' },
        { id: 'db', label: 'Data store', detail: 'Relational database with migrations, backups and row-level access policies where multi-tenancy requires it.', x: 66, y: 64, kind: 'core' },
        { id: 'ops', label: 'CI/CD & observability', detail: 'Automated tests, preview environments, production deploys and logging, metrics and error tracking.', x: 92, y: 42, kind: 'output' },
      ],
      edges: [['web', 'api'], ['admin', 'api'], ['auth', 'api'], ['api', 'int'], ['api', 'db'], ['int', 'ops'], ['db', 'ops']],
    },
    capabilities: [
      { title: 'Web applications and portals', body: 'Customer and partner portals, booking and ordering systems, case-management tools and multi-tenant SaaS products, built for performance and accessibility.' },
      { title: 'Internal business tools', body: 'Operations consoles, approval workflows, quoting tools and reporting interfaces that replace spreadsheets with validated, auditable processes.' },
      { title: 'API development', body: 'REST and event-driven APIs with OpenAPI specifications, versioning, authentication, rate limiting and developer documentation.' },
      { title: 'System integrations', body: 'Reliable data exchange between ERP, CRM, accounting, payment, logistics and identity platforms, with monitoring for every failed message.' },
      { title: 'Legacy modernisation', body: 'Incremental replacement of ageing applications using strangler patterns, so functionality moves to the new platform without a risky single cut-over.' },
      { title: 'Quality engineering', body: 'Automated unit, integration and end-to-end tests, code review, dependency scanning and performance testing as part of every release.' },
    ],
    applications: [
      { context: 'Service businesses', scenario: 'A client portal where customers submit requests, upload documents, track progress and pay invoices.', result: 'Fewer status e-mails and one record of every client interaction.' },
      { context: 'Distribution and trade', scenario: 'Integration between the e-commerce platform, warehouse system and accounting so orders, stock and invoices stay in sync.', result: 'Removal of manual re-keying between systems and earlier visibility of stock issues.' },
      { context: 'Growing operations teams', scenario: 'An internal tool that replaces a shared spreadsheet for approvals, with roles, history and notifications.', result: 'Clear ownership, audit history and no more conflicting copies.' },
      { context: 'Software companies', scenario: 'A public API and developer portal so partners can integrate with the product.', result: 'A documented, versioned interface partners can build on without bespoke support.' },
    ],
    process: [
      { stage: 'Discovery', body: 'Workshops with the people who will use and run the system to define users, workflows, integrations, constraints and what success looks like.', output: 'Requirements specification and scope' },
      { stage: 'Architecture and design', body: 'Technical architecture, data model and interface design are agreed before build, with clickable prototypes for key workflows.', output: 'Architecture document and interface prototypes' },
      { stage: 'Iterative build', body: 'Work is delivered in short iterations to a staging environment you can access, with a demonstration at the end of each iteration.', output: 'Working software every iteration' },
      { stage: 'Verification and launch', body: 'Acceptance testing against agreed criteria, security review, data migration rehearsal and a planned production release.', output: 'Production release and launch checklist' },
      { stage: 'Support and evolution', body: 'Warranty period for defects, followed by an optional support agreement for maintenance, monitoring and new features.', output: 'Support runbook and backlog' },
    ],
    deliverables: ['Requirements specification', 'Architecture and data-model documentation', 'Interface designs and prototypes', 'Source code in your repository', 'Automated test suites', 'CI/CD pipelines and environments', 'API specifications (OpenAPI)', 'Operations runbook and handover session'],
    considerations: [
      { title: 'You own the code', body: 'Unless agreed otherwise in the contract, source code is delivered to repositories you control, along with the documentation needed for another team to maintain it.' },
      { title: 'Built on mainstream technology', body: 'We choose well-supported languages, frameworks and cloud services so you can hire for them and are not dependent on us.' },
      { title: 'Security by default', body: 'Authentication, authorisation, input validation, secrets management and dependency scanning are standard, not optional extras.' },
    ],
    engagement: 'Delivered as fixed-scope projects for well-defined requirements, or as a dedicated team on a monthly basis for products that evolve continuously.',
    faqs: [
      { q: 'What technologies do you use?', a: 'Our default stack is TypeScript across front end and back end, React for interfaces, PostgreSQL for data and managed cloud services for hosting. We adapt to your existing stack where that is the better long-term choice.' },
      { q: 'Can you take over an existing application?', a: 'Yes. We start with a technical review covering code quality, dependencies, security, infrastructure and documentation, then propose a stabilisation plan before new feature work.' },
      { q: 'How do you estimate cost?', a: 'After discovery we provide an estimate broken down by feature and phase, with the assumptions stated. Fixed-price is available when scope is well defined; otherwise we work on agreed time-and-materials budgets.' },
      { q: 'Do you provide support after launch?', a: 'Every project includes a warranty period for defects. Ongoing maintenance, hosting management and enhancements can be covered by a managed-service agreement.' },
    ],
    related: ['business-automation', 'cloud-infrastructure', 'ai-agents'],
  },
  {
    slug: 'ai-agents',
    name: 'AI Agents',
    short: 'AI Agents',
    summary: 'Task-specific agents that act in your systems under defined permissions and approvals.',
    icon: Bot,
    hero: {
      title: 'Agents that do the work and show their working.',
      lede: 'We build AI agents for specific operational tasks — triage, research, reconciliation, onboarding — that use your tools through scoped permissions, pause for human approval where it matters and log every step.',
    },
    intro: [
      'An AI agent is software that uses a language model to decide which steps to take toward a goal, calling tools such as search, databases or business-system APIs along the way. Used well, agents absorb the multi-step, judgement-light work that consumes skilled people’s time. Used carelessly, they act unpredictably in systems that matter.',
      'We build agents the way we build any production software: narrow scope, explicit permissions, deterministic guardrails around non-deterministic reasoning, human checkpoints for consequential actions, and evaluation suites that catch regressions before deployment. The result is an agent your operations and risk teams can understand and supervise.',
    ],
    diagram: {
      title: 'Supervised agent loop',
      caption: 'Every action passes through policy checks; consequential actions wait for approval.',
      nodes: [
        { id: 'trg', label: 'Trigger', detail: 'A new ticket, e-mail, form submission, schedule or API call starts the agent with a defined goal and context.', x: 8, y: 44, kind: 'source' },
        { id: 'plan', label: 'Plan', detail: 'The model proposes the next step based on the goal, available tools and what it has observed so far.', x: 30, y: 18, kind: 'core' },
        { id: 'pol', label: 'Policy check', detail: 'A deterministic layer validates every proposed tool call against permissions, rate limits and business rules before execution.', x: 54, y: 18, kind: 'control' },
        { id: 'tool', label: 'Tool execution', detail: 'Approved calls run against scoped service accounts — read a record, search documents, draft a message, update a field.', x: 54, y: 70, kind: 'core' },
        { id: 'obs', label: 'Observe', detail: 'Results are returned to the agent and recorded in the run log, which captures inputs, outputs and reasoning summaries.', x: 30, y: 70, kind: 'core' },
        { id: 'hitl', label: 'Human approval', detail: 'Actions marked consequential — sending external communications, changing financial records — wait in an approval queue.', x: 78, y: 18, kind: 'control' },
        { id: 'done', label: 'Outcome & audit', detail: 'The run ends with a result, a full audit trail and metrics on duration, cost and success for continuous evaluation.', x: 92, y: 60, kind: 'output' },
      ],
      edges: [['trg', 'plan'], ['plan', 'pol'], ['pol', 'tool'], ['tool', 'obs'], ['obs', 'plan'], ['pol', 'hitl'], ['hitl', 'done'], ['tool', 'done']],
    },
    capabilities: [
      { title: 'Operational agents', body: 'Agents that triage support tickets, enrich leads, reconcile records between systems, prepare onboarding packs or compile research briefs.' },
      { title: 'Tool and API integration', body: 'Secure tool definitions over your business systems, with service accounts scoped to the minimum permissions each agent needs.' },
      { title: 'Human-in-the-loop design', body: 'Approval queues, confidence thresholds and escalation rules so people stay accountable for consequential decisions.' },
      { title: 'Multi-step orchestration', body: 'Coordination of several specialised agents or deterministic workflow steps where a single agent would be too broad to evaluate reliably.' },
      { title: 'Evaluation and red-teaming', body: 'Scenario-based test suites, adversarial inputs and regression testing that measure task success and policy compliance before release.' },
      { title: 'Observability and audit', body: 'Run-level logs, cost tracking, success metrics and replay tools so every action an agent took can be inspected after the fact.' },
    ],
    applications: [
      { context: 'Service desks', scenario: 'An agent reads incoming tickets, gathers account context, classifies urgency and drafts a first response for an agent to approve.', result: 'Shorter time to first response and consistent triage.' },
      { context: 'Finance operations', scenario: 'An agent matches bank transactions to open invoices and prepares exceptions with supporting evidence for review.', result: 'Reconciliation effort concentrated on genuine exceptions.' },
      { context: 'Sales and partnerships', scenario: 'An agent researches inbound companies from approved sources and populates CRM fields with cited findings.', result: 'Better-qualified pipeline without manual desk research.' },
      { context: 'People operations', scenario: 'An agent prepares accounts, documents and checklists for new joiners across HR, IT and facilities systems.', result: 'A complete onboarding pack ready for approval on day one.' },
    ],
    process: [
      { stage: 'Task definition', body: 'We document the task as it is done today: inputs, decisions, systems touched, exceptions and what a correct outcome looks like.', output: 'Task specification and success measures' },
      { stage: 'Permission and risk design', body: 'Each tool is assigned a risk level. We define which actions run automatically, which need approval and which are out of scope.', output: 'Permission matrix and guardrail rules' },
      { stage: 'Build and evaluate', body: 'The agent is built against a sandbox of your systems and tested on historical and synthetic cases until it meets the agreed threshold.', output: 'Agent, evaluation suite and results' },
      { stage: 'Supervised rollout', body: 'The agent runs in shadow mode or with approval on every action, then autonomy is extended step by step as evidence accumulates.', output: 'Rollout plan and monitoring' },
      { stage: 'Operate', body: 'Run metrics, failure reviews and model or prompt updates are handled under an operational agreement.', output: 'Monthly performance reports' },
    ],
    deliverables: ['Task specification and process map', 'Tool definitions and scoped service accounts', 'Permission matrix and approval workflow', 'Agent implementation and configuration', 'Evaluation suite with baseline results', 'Run-log and audit dashboard', 'Incident and rollback procedures', 'Operator training'],
    considerations: [
      { title: 'Narrow beats general', body: 'We scope agents to tasks that can be evaluated. A well-defined agent that completes one job reliably is more valuable than a general assistant nobody trusts.' },
      { title: 'Deterministic guardrails', body: 'Permissions, limits and business rules are enforced in code outside the model, so they hold regardless of what the model proposes.' },
      { title: 'Autonomy is earned', body: 'Agents start supervised. Autonomy increases only where measured performance and the cost of an error justify it.' },
    ],
    engagement: 'Most agent work begins with a fixed-scope pilot on one task, followed by production rollout and an operational agreement for monitoring and evaluation.',
    faqs: [
      { q: 'How is an agent different from an automation workflow?', a: 'A workflow follows fixed rules. An agent decides which steps to take based on the situation. We often combine them: deterministic workflows for predictable steps, agents for the parts that require reading and judgement.' },
      { q: 'Can an agent take actions without anyone approving them?', a: 'Only where you decide it should. Each action type is configured as automatic, approval-required or prohibited, and that configuration is enforced outside the model.' },
      { q: 'What happens when the agent gets something wrong?', a: 'Every run is logged and replayable. Failures are reviewed, added to the evaluation suite and addressed before the next release. Approval steps and rollback procedures limit the impact of errors.' },
      { q: 'Which systems can agents connect to?', a: 'Any system with an API or a supported connector — common examples are ticketing, CRM, ERP, e-mail, document storage and internal databases.' },
    ],
    related: ['enterprise-ai', 'business-automation', 'software-engineering'],
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    short: 'Automation',
    summary: 'Workflow orchestration and system-to-system automation with controlled exceptions.',
    icon: Workflow,
    hero: {
      title: 'Take the repetition out of operations. Keep the control in.',
      lede: 'We map how work actually moves through your organisation, then automate the predictable parts across your applications — with exceptions routed to the right person and every run recorded.',
    },
    intro: [
      'Repetitive processes hide in plain sight: copying order details between systems, chasing approvals by e-mail, generating the same monthly reports, onboarding customers through a checklist nobody owns. Each one is small. Together they consume a significant share of operational capacity and introduce errors.',
      'Our automation practice starts with process mapping, not tooling. Once the process is clear, we choose the right mechanism — an integration platform, a custom integration service, a workflow engine or an AI agent for unstructured steps — and build it with monitoring, error handling and ownership defined.',
    ],
    diagram: {
      title: 'Automated order-to-invoice workflow',
      caption: 'An example flow combining triggers, rules, approvals and integrations.',
      nodes: [
        { id: 't', label: 'Order received', detail: 'A new order arrives from the e-commerce platform, a partner API or an e-mail parsed into structured data.', x: 8, y: 40, kind: 'source' },
        { id: 'v', label: 'Validate', detail: 'Customer, pricing and stock are checked against the source systems. Invalid orders go to an exception queue with the reason attached.', x: 28, y: 40, kind: 'core' },
        { id: 'r', label: 'Business rules', detail: 'Rules determine credit terms, routing and whether approval is needed — for example, orders above a threshold or to new customers.', x: 48, y: 18, kind: 'control' },
        { id: 'a', label: 'Approval', detail: 'Approvers receive a task with all context in the tool they already use. Decisions and timestamps are recorded.', x: 48, y: 68, kind: 'control' },
        { id: 'e', label: 'ERP & warehouse', detail: 'The order is created in the ERP and released to the warehouse system; stock reservations are confirmed.', x: 70, y: 40, kind: 'core' },
        { id: 'i', label: 'Invoice & notify', detail: 'The invoice is issued in the accounting system and the customer receives confirmation with tracking details.', x: 92, y: 40, kind: 'output' },
      ],
      edges: [['t', 'v'], ['v', 'r'], ['r', 'a'], ['r', 'e'], ['a', 'e'], ['e', 'i']],
    },
    capabilities: [
      { title: 'Process discovery and mapping', body: 'Interviews and system analysis to document current processes, volumes, hand-offs and failure points, with automation candidates ranked by value and effort.' },
      { title: 'Workflow orchestration', body: 'Multi-step workflows with branching, approvals, timers and escalations, built on workflow engines or integration platforms suited to your environment.' },
      { title: 'Application integration', body: 'Event- and schedule-driven synchronisation between SaaS applications, databases and on-premise systems, with retries and reconciliation.' },
      { title: 'Document and e-mail processing', body: 'Capture of data from inbound e-mails, PDFs and forms, using AI extraction where documents vary and validation before data enters core systems.' },
      { title: 'Reporting automation', body: 'Scheduled assembly and distribution of operational and financial reports from source systems, replacing manual spreadsheet consolidation.' },
      { title: 'Exception management', body: 'Central queues where failed or uncertain items are reviewed and resolved, with metrics on exception rates and causes.' },
    ],
    applications: [
      { context: 'Finance', scenario: 'Supplier invoices captured from e-mail, matched to purchase orders and posted for approval.', result: 'Shorter processing cycle and a complete approval trail.' },
      { context: 'Sales operations', scenario: 'Closed deals in the CRM automatically create customer records, projects and billing schedules downstream.', result: 'No hand-off gaps between sales and delivery.' },
      { context: 'Human resources', scenario: 'Joiner, mover and leaver events provision and remove access across applications.', result: 'Timely access changes and an auditable access history.' },
      { context: 'Compliance', scenario: 'Periodic evidence collection — access reviews, configuration exports — assembled into a review pack.', result: 'Audit preparation measured in hours rather than weeks.' },
    ],
    process: [
      { stage: 'Map', body: 'We document the process end to end with the people who run it, including volumes, timings and exceptions.', output: 'Current-state process map' },
      { stage: 'Design', body: 'We design the future-state process, decide what is automated and what stays manual, and select the tooling.', output: 'Future-state design and tooling decision' },
      { stage: 'Build', body: 'Workflows and integrations are built with error handling, logging and test data that covers known edge cases.', output: 'Automation in a test environment' },
      { stage: 'Run in parallel', body: 'The automation runs alongside the manual process until results match and the team is confident in exception handling.', output: 'Parallel-run results' },
      { stage: 'Hand over and monitor', body: 'Ownership, alerting and runbooks are agreed. Monitoring tracks volumes, failures and processing times.', output: 'Monitoring dashboard and runbook' },
    ],
    deliverables: ['Current- and future-state process maps', 'Automation opportunity register', 'Workflow and integration implementations', 'Exception queues and alerting', 'Test cases and parallel-run report', 'Operational runbooks', 'Process owner training', 'Performance dashboard'],
    considerations: [
      { title: 'Fix the process first', body: 'Automating a broken process makes it fail faster. Mapping often reveals steps that can simply be removed.' },
      { title: 'Choose proportionate tooling', body: 'Not every workflow needs a platform licence. We recommend the simplest mechanism that will be reliable and maintainable at your volume.' },
      { title: 'Visible failure', body: 'Every automation has an owner, an alert and an exception queue. Silent failures are treated as defects.' },
    ],
    engagement: 'Typically a discovery engagement to map and prioritise processes, followed by implementation projects. Automations can be supported under a managed-service agreement.',
    faqs: [
      { q: 'Which automation platforms do you use?', a: 'We work with established integration and workflow platforms as well as custom code. The recommendation depends on your existing systems, volumes, in-house skills and licensing preferences.' },
      { q: 'Can you automate processes that involve unstructured documents?', a: 'Yes. AI extraction handles variable documents, with validation rules and confidence thresholds deciding which items need human review.' },
      { q: 'What if one of the connected systems changes?', a: 'Integrations are monitored and alert on failure. Under a managed agreement we maintain connectors as vendors update their APIs.' },
      { q: 'How do we measure the benefit?', a: 'We baseline volumes, processing time and error rates during mapping, then report the same measures after go-live.' },
    ],
    related: ['ai-agents', 'software-engineering', 'data-analytics'],
  },
  {
    slug: 'cloud-infrastructure',
    name: 'Cloud Infrastructure',
    short: 'Cloud',
    summary: 'Cloud architecture, infrastructure as code, deployment, observability and cost management.',
    icon: CloudCog,
    hero: {
      title: 'Infrastructure you can rebuild from a single repository.',
      lede: 'We design, deploy and operate cloud environments defined entirely as code — secure by default, observable from day one and sized to what you actually use.',
    },
    intro: [
      'Cloud platforms make it easy to start and easy to accumulate risk: hand-built resources nobody can reproduce, permissions broader than needed, untagged spend and no clear recovery plan. Those problems compound as more applications and teams arrive.',
      'Our cloud practice establishes a well-structured foundation — accounts, networking, identity, logging and guardrails — and then deploys workloads onto it through automated pipelines. We work across the major public clouds and edge platforms, and we operate environments on an ongoing basis for clients who prefer not to staff that capability internally.',
    ],
    diagram: {
      title: 'Multi-environment cloud foundation',
      caption: 'Separated environments, shared guardrails and a single deployment path.',
      nodes: [
        { id: 'repo', label: 'Infrastructure as code', detail: 'All networks, compute, databases and policies are defined in version-controlled code and reviewed like application changes.', x: 8, y: 40, kind: 'source' },
        { id: 'ci', label: 'Deployment pipeline', detail: 'Plans are generated on every change, reviewed and applied automatically to each environment in order.', x: 28, y: 40, kind: 'core' },
        { id: 'dev', label: 'Development', detail: 'Isolated environment for engineering with lower-cost sizing and synthetic data.', x: 52, y: 12, kind: 'core' },
        { id: 'stg', label: 'Staging', detail: 'Production-like environment for acceptance testing and release rehearsal.', x: 52, y: 42, kind: 'core' },
        { id: 'prd', label: 'Production', detail: 'Hardened environment with high availability, backups, restricted access and change control.', x: 52, y: 72, kind: 'core' },
        { id: 'grd', label: 'Guardrails', detail: 'Organisation-wide policies for encryption, region restrictions, tagging and prohibited services, plus centralised identity.', x: 78, y: 20, kind: 'control' },
        { id: 'obs', label: 'Observability & FinOps', detail: 'Central logs, metrics, alerts and cost reports by application, team and environment.', x: 90, y: 64, kind: 'output' },
      ],
      edges: [['repo', 'ci'], ['ci', 'dev'], ['ci', 'stg'], ['ci', 'prd'], ['grd', 'dev'], ['grd', 'stg'], ['grd', 'prd'], ['prd', 'obs'], ['stg', 'obs']],
    },
    capabilities: [
      { title: 'Cloud foundations', body: 'Account and subscription structure, network design, identity federation, centralised logging and preventive guardrails.' },
      { title: 'Infrastructure as code', body: 'Reproducible environments defined in code with modules, reviews, automated plans and drift detection.' },
      { title: 'Deployment pipelines', body: 'CI/CD for applications and infrastructure, with preview environments, automated testing and controlled promotion to production.' },
      { title: 'Containers and serverless', body: 'Container platforms and serverless architectures selected for the workload, not for fashion, with autoscaling and health management.' },
      { title: 'Observability and reliability', body: 'Logging, metrics, tracing, uptime checks and alert routing; service-level objectives and on-call runbooks.' },
      { title: 'Cost management', body: 'Tagging standards, budgets, right-sizing reviews and commitment planning, with cost visibility per application and team.' },
    ],
    applications: [
      { context: 'Scaling software products', scenario: 'Move from a single manually configured server to separated environments with automated deployment.', result: 'Repeatable releases and the ability to recover an environment from code.' },
      { context: 'Regulated organisations', scenario: 'Establish region restrictions, encryption policies and audit logging across all cloud accounts.', result: 'Evidence for security reviews generated from configuration, not screenshots.' },
      { context: 'Cost-conscious teams', scenario: 'Tag, measure and right-size an existing estate.', result: 'Spend attributed to owners and idle resources identified for removal.' },
      { context: 'Migrations', scenario: 'Move on-premise or hosted applications to managed cloud services in planned waves.', result: 'Reduced hardware dependency and a documented target architecture.' },
    ],
    process: [
      { stage: 'Assess', body: 'Review of current infrastructure, security posture, costs, deployment practices and recovery capability.', output: 'Assessment report and risk register' },
      { stage: 'Design', body: 'Target architecture, landing-zone structure, network and identity design, and migration or build plan.', output: 'Architecture and implementation plan' },
      { stage: 'Build foundation', body: 'Infrastructure code, pipelines, guardrails and observability are implemented and tested.', output: 'Operational foundation' },
      { stage: 'Deploy workloads', body: 'Applications are deployed or migrated in planned waves with rollback plans and validation checks.', output: 'Workloads in production' },
      { stage: 'Operate and optimise', body: 'Monitoring, patching, backup testing, cost reviews and change management under an agreed service level.', output: 'Monthly operations and cost report' },
    ],
    deliverables: ['Infrastructure assessment', 'Target architecture documentation', 'Infrastructure-as-code repositories', 'CI/CD pipelines', 'Guardrail and policy configuration', 'Monitoring dashboards and alert routing', 'Backup and recovery procedures, tested', 'Cost reporting and tagging standard'],
    considerations: [
      { title: 'Provider-neutral advice', body: 'We recommend platforms based on your requirements and existing investments. We do not resell cloud capacity.' },
      { title: 'Recovery is tested', body: 'Backups are only valuable if restores work. Recovery procedures are exercised, and results documented.' },
      { title: 'Least privilege', body: 'People and services receive only the access they need, through federated identity and short-lived credentials wherever possible.' },
    ],
    engagement: 'Foundations and migrations are delivered as projects. Ongoing operations, monitoring and cost management are delivered as recurring managed services.',
    faqs: [
      { q: 'Which cloud providers do you support?', a: 'We work with the major public cloud providers and edge platforms. Where you already have a provider relationship, we build on it.' },
      { q: 'Who owns the cloud accounts?', a: 'You do. Accounts and billing remain in your organisation’s name; we operate with delegated, auditable access that you can revoke.' },
      { q: 'Can you provide 24/7 monitoring?', a: 'Monitoring coverage and response times are defined in each managed-service agreement and depend on the scope you select.' },
      { q: 'Do you handle migrations from on-premise servers?', a: 'Yes, including discovery of dependencies, wave planning, data migration and decommissioning plans.' },
    ],
    related: ['managed-technology', 'software-engineering', 'data-analytics'],
  },
  {
    slug: 'managed-technology',
    name: 'Managed Technology',
    short: 'Managed IT & SaaS',
    summary: 'Managed IT, SaaS administration and AI workspace management under agreed service levels.',
    icon: LifeBuoy,
    hero: {
      title: 'Your technology estate, run properly. Every month.',
      lede: 'Recurring managed services for software subscriptions, AI workspaces, user access, devices and technical support — delivered against defined service levels and reported transparently.',
    },
    intro: [
      'As organisations grow, the number of applications, licences and AI tools grows faster than the capacity to manage them. Licences go unused, former staff keep access, AI usage is unmonitored and nobody is sure who to call when something breaks.',
      'Our managed technology services take ownership of that operational layer. We administer your SaaS applications and AI workspaces, manage identities and access, handle support requests, track subscriptions and spend, and report on all of it each month. Scope and response times are written into the agreement, so expectations are clear on both sides.',
    ],
    diagram: {
      title: 'Managed service operating model',
      caption: 'How requests, changes and reporting flow under a managed agreement.',
      nodes: [
        { id: 'req', label: 'Requests & incidents', detail: 'Users raise requests through the portal or e-mail. Each one is logged, categorised and prioritised against the agreed service levels.', x: 8, y: 30, kind: 'source' },
        { id: 'mon', label: 'Monitoring', detail: 'Proactive checks on service health, licence utilisation, security settings and AI workspace usage raise tickets automatically.', x: 8, y: 70, kind: 'source' },
        { id: 'desk', label: 'Service desk', detail: 'Requests are resolved or escalated by the assigned team, with progress visible to your nominated contacts.', x: 36, y: 50, kind: 'core' },
        { id: 'chg', label: 'Change control', detail: 'Changes to configurations, access policies and integrations are planned, approved and recorded.', x: 62, y: 22, kind: 'control' },
        { id: 'iam', label: 'Identity & access', detail: 'Joiners, movers and leavers are processed across applications; access reviews run on a fixed schedule.', x: 62, y: 76, kind: 'control' },
        { id: 'rpt', label: 'Monthly review', detail: 'Service-level performance, spend, licence optimisation and recommendations are reviewed with your stakeholders.', x: 90, y: 50, kind: 'output' },
      ],
      edges: [['req', 'desk'], ['mon', 'desk'], ['desk', 'chg'], ['desk', 'iam'], ['chg', 'rpt'], ['iam', 'rpt']],
    },
    capabilities: [
      { title: 'SaaS and software management', body: 'Administration of productivity suites, collaboration tools and line-of-business SaaS: configuration, security settings, licence assignment and vendor liaison.' },
      { title: 'Enterprise AI workspace management', body: 'Provisioning and governance of AI workspaces: user access, approved models, usage policies, data settings, spend monitoring and adoption reporting.' },
      { title: 'Identity and access management', body: 'Single sign-on, multi-factor enforcement, joiner-mover-leaver processing and periodic access reviews across your applications.' },
      { title: 'Technical support', body: 'User support for applications and devices through a ticketed service desk, with response and resolution targets defined by priority.' },
      { title: 'Subscription and spend management', body: 'A maintained register of subscriptions, renewal dates, owners and utilisation, with recommendations to consolidate or downgrade.' },
      { title: 'Endpoint and security baseline', body: 'Device enrolment, patch compliance, endpoint protection and secure configuration baselines, monitored and reported.' },
    ],
    applications: [
      { context: 'Organisations without an IT department', scenario: 'A complete outsourced function covering applications, accounts, devices and support.', result: 'One accountable provider and predictable monthly cost.' },
      { context: 'Lean internal IT teams', scenario: 'Co-managed service where we handle routine administration and the internal team focuses on projects.', result: 'Internal capacity freed for strategic work.' },
      { context: 'AI adoption programmes', scenario: 'Managed rollout and administration of an enterprise AI workspace across departments.', result: 'Controlled adoption with visible usage and cost.' },
      { context: 'Fast-growing companies', scenario: 'Standardised onboarding and offboarding across a growing application estate.', result: 'New staff productive on day one; leavers’ access removed promptly.' },
    ],
    process: [
      { stage: 'Onboarding assessment', body: 'Inventory of applications, accounts, devices, subscriptions and current support arrangements.', output: 'Estate inventory and risk findings' },
      { stage: 'Service design', body: 'Agreement on scope, service levels, escalation paths, nominated contacts and reporting cadence.', output: 'Service description and SLA schedule' },
      { stage: 'Transition', body: 'Access is established, documentation created, monitoring configured and quick-win remediations completed.', output: 'Operational documentation' },
      { stage: 'Steady-state operation', body: 'Requests, changes, monitoring and access management delivered day to day.', output: 'Ticket history and change records' },
      { stage: 'Review and improve', body: 'Monthly service reviews and quarterly roadmap discussions to reduce cost and risk.', output: 'Monthly service report' },
    ],
    deliverables: ['Estate inventory and subscription register', 'Service description and SLA schedule', 'Administrator documentation', 'Access-review records', 'Ticketed service desk with portal access', 'Monthly service and spend report', 'Security baseline reports', 'Quarterly improvement roadmap'],
    considerations: [
      { title: 'Defined scope', body: 'Every managed agreement lists exactly what is included, response targets by priority and what is chargeable separately.' },
      { title: 'Your accounts, your data', body: 'Licences and tenants remain in your organisation’s name. Administrative access is delegated, logged and revocable.' },
      { title: 'Transparent reporting', body: 'Service-level results are reported monthly, including misses and the actions taken.' },
    ],
    engagement: 'Delivered as a recurring monthly service with a minimum term defined in the agreement. Pricing depends on users, applications and service levels in scope.',
    faqs: [
      { q: 'What service hours do you cover?', a: 'Standard coverage hours and any extended or out-of-hours cover are specified in the service schedule for each agreement.' },
      { q: 'Can you manage software we already pay for?', a: 'Yes. Licences remain with you; we administer them through delegated access.' },
      { q: 'How do you manage AI tool usage?', a: 'We configure approved AI workspaces with single sign-on, group-based access and data settings, monitor usage and spend, and report adoption by team.' },
      { q: 'How is the service priced?', a: 'Managed services are priced per agreement based on scope, typically combining a per-user or per-application component with a base service fee. See our engagement models for details.' },
    ],
    related: ['cloud-infrastructure', 'enterprise-ai', 'business-automation'],
  },
  {
    slug: 'data-analytics',
    name: 'Data & Analytics',
    short: 'Data & BI',
    summary: 'Data pipelines, warehouse modelling and decision dashboards with consistent metrics.',
    icon: BarChart3,
    hero: {
      title: 'One set of numbers the whole organisation agrees on.',
      lede: 'We build the pipelines, models and dashboards that turn data scattered across applications into consistent, trustworthy metrics for decision-making.',
    },
    intro: [
      'When finance, sales and operations each produce their own version of revenue or margin, meetings are spent reconciling numbers instead of acting on them. The cause is rarely the dashboard tool. It is missing pipelines, undocumented logic and metric definitions that live in individual spreadsheets.',
      'Our data practice builds a governed foundation: automated ingestion from source systems, a modelled warehouse with tested transformations, a shared metric layer and dashboards designed around specific decisions. The same foundation then supports forecasting, AI use cases and self-service analysis.',
    ],
    diagram: {
      title: 'Modern analytics stack',
      caption: 'From operational systems to the decisions they inform.',
      nodes: [
        { id: 'apps', label: 'Operational systems', detail: 'CRM, ERP, finance, e-commerce, product databases, spreadsheets and third-party data sources.', x: 8, y: 40, kind: 'source' },
        { id: 'ing', label: 'Ingestion', detail: 'Managed connectors and custom extractors load data on a schedule or in near real time, with freshness monitoring.', x: 28, y: 40, kind: 'core' },
        { id: 'wh', label: 'Warehouse', detail: 'A cloud data warehouse stores raw and modelled data with access controls by domain and sensitivity.', x: 48, y: 40, kind: 'core' },
        { id: 'tx', label: 'Tested transformations', detail: 'Version-controlled models clean, join and aggregate data, with automated tests for uniqueness, completeness and business rules.', x: 66, y: 14, kind: 'control' },
        { id: 'met', label: 'Metric layer', detail: 'Metrics are defined once — with owners and documentation — and reused across every dashboard and report.', x: 66, y: 70, kind: 'control' },
        { id: 'bi', label: 'Dashboards & analysis', detail: 'Decision-focused dashboards, scheduled reports, ad-hoc analysis and data feeds for AI and planning tools.', x: 90, y: 40, kind: 'output' },
      ],
      edges: [['apps', 'ing'], ['ing', 'wh'], ['wh', 'tx'], ['tx', 'met'], ['wh', 'met'], ['met', 'bi'], ['tx', 'bi']],
    },
    capabilities: [
      { title: 'Data engineering', body: 'Reliable ingestion pipelines from SaaS applications, databases and files, with scheduling, monitoring and alerting on failures and stale data.' },
      { title: 'Warehouse and modelling', body: 'Cloud warehouse design and dimensional modelling with version-controlled, tested transformations.' },
      { title: 'Metric definitions', body: 'A documented metric layer with owners, so revenue, margin, churn and utilisation mean the same thing everywhere.' },
      { title: 'Dashboards and reporting', body: 'Executive, departmental and operational dashboards designed around the decisions they support, not around available charts.' },
      { title: 'Forecasting and advanced analytics', body: 'Statistical forecasting, cohort and funnel analysis, and predictive models where data volume and quality support them.' },
      { title: 'Data governance', body: 'Access policies, data classification, lineage documentation and quality monitoring proportionate to your regulatory context.' },
    ],
    applications: [
      { context: 'Executive teams', scenario: 'A weekly performance view combining sales, finance and operations metrics from their source systems.', result: 'Leadership meetings that start from agreed numbers.' },
      { context: 'Finance', scenario: 'Automated management reporting replacing manual month-end spreadsheet consolidation.', result: 'Earlier close and fewer reconciliation errors.' },
      { context: 'Commercial teams', scenario: 'Pipeline, conversion and customer-retention analysis across CRM and billing data.', result: 'Clear view of where revenue is won and lost.' },
      { context: 'Operations', scenario: 'Near-real-time dashboards for throughput, backlog and service levels.', result: 'Problems detected while they can still be addressed.' },
    ],
    process: [
      { stage: 'Decision mapping', body: 'We identify the decisions leadership needs to make and the metrics that inform them, then trace each metric to its source data.', output: 'Metric catalogue and source map' },
      { stage: 'Foundation', body: 'Ingestion, warehouse and transformation framework are implemented for the first set of sources.', output: 'Operational data platform' },
      { stage: 'Model and validate', body: 'Business logic is modelled and tested, and numbers are reconciled with finance and operations owners.', output: 'Validated data models' },
      { stage: 'Deliver insight', body: 'Dashboards and reports are built, reviewed with users and refined.', output: 'Production dashboards' },
      { stage: 'Extend', body: 'New sources, metrics and analysis are added in prioritised increments.', output: 'Roadmap and data documentation' },
    ],
    deliverables: ['Metric catalogue with definitions and owners', 'Data source inventory and lineage', 'Ingestion pipelines with monitoring', 'Warehouse and transformation code', 'Automated data-quality tests', 'Dashboards and scheduled reports', 'Access-control configuration', 'User and maintainer documentation'],
    considerations: [
      { title: 'Definitions before dashboards', body: 'Agreeing what a metric means is harder and more valuable than charting it. We facilitate that agreement and record it.' },
      { title: 'Tested like software', body: 'Transformations live in version control with automated tests, so changes are reviewed and regressions are caught.' },
      { title: 'Proportionate tooling', body: 'We size the stack to your data volumes and team. A smaller organisation does not need an enterprise data platform.' },
    ],
    engagement: 'Delivered as a foundation project followed by incremental extensions, with optional managed operation of pipelines and dashboards.',
    faqs: [
      { q: 'Which BI and warehouse tools do you use?', a: 'We work with leading cloud warehouses and BI tools, and can build on licences you already hold. Recommendations consider cost, skills and existing systems.' },
      { q: 'How long until we see the first dashboard?', a: 'That depends on the number and condition of source systems. The plan agreed after decision mapping sets out when each dashboard will be delivered.' },
      { q: 'Can our team maintain it afterwards?', a: 'Yes. Code, documentation and training are provided so internal analysts can extend models and dashboards.' },
      { q: 'Do you work with sensitive or personal data?', a: 'Yes, with access controls, masking and retention policies designed to your regulatory requirements, documented in the data-governance plan.' },
    ],
    related: ['enterprise-ai', 'business-automation', 'cloud-infrastructure'],
  },
]

export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug)
