export const SITE_CONFIG = {
  brandName: 'ROCKTECH',
  tagline: 'ROCKTECH – Engineering Technology. Empowering Business.',
  logoWhite: '/images/rocktech-logo-white.png',
  logoBlue: '/images/rocktech-logo-blue.png',
  logoOriginal: '/images/rocktech-logo-original.jpg',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'hello@rocktech.io',
  phone: import.meta.env.VITE_BUSINESS_PHONE || '+1 (555) 010-2400',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '15550102400',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://rocktech.io',
  contactEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  mapsEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
  officeAddress: 'Opp. Satyanarayana Temple, Tadepalligudem',
  locationLabel: 'Opp. Satyanarayana Temple, Tadepalligudem',
};

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  iconName: 'Globe' | 'Smartphone' | 'Layers' | 'Sparkles' | 'Cloud' | 'Compass';
  image: string;
  accent: string;
  items: string[];
  deliverables: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web-development',
    code: 'A',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    summary: 'High-converting corporate sites, e-commerce platforms, and resilient web applications built for speed and scale.',
    description:
      'From flagship corporate websites to complex multi-tenant SaaS platforms, we engineer fast, SEO-ready, mobile-first web experiences tuned for conversion and long-term maintainability.',
    iconName: 'Globe',
    image: '/images/solution-erp.jpg',
    accent: 'from-sky-500/25 to-blue-600/10',
    items: [
      'Business websites',
      'Corporate websites',
      'E-commerce websites',
      'Custom web applications',
      'Website maintenance',
    ],
    deliverables: ['Responsive UI/UX', 'Core Web Vitals Optimization', 'CMS / Admin Controls', 'Ongoing SLA Support'],
  },
  {
    id: 'mobile-app-development',
    code: 'B',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    summary: 'Native-feel Android, iOS, and cross-platform apps crafted for seamless performance across every screen.',
    description:
      'We design and ship intuitive mobile applications that keep customers engaged and field teams connected, backed by resilient APIs, push notifications, offline readiness, and continuous updates.',
    iconName: 'Smartphone',
    image: '/images/solution-mobile.jpg',
    accent: 'from-cyan-400/25 to-indigo-600/10',
    items: [
      'Android applications',
      'iOS applications',
      'Cross-platform applications',
      'Mobile app maintenance',
    ],
    deliverables: ['App Store & Play Store Launch', 'Biometric & Secure Auth', 'Push & Real-time Sync', 'Crash Monitoring'],
  },
  {
    id: 'custom-software',
    code: 'C',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    summary: 'Tailored ERP, CRM, school, and inventory systems engineered precisely around your operational workflows.',
    description:
      'Replace fragmented spreadsheets and rigid off-the-shelf software with unified business platforms built for how your teams actually work—with role-based access, audit trails, and real-time analytics.',
    iconName: 'Layers',
    image: '/images/solution-platform.jpg',
    accent: 'from-blue-500/25 to-slate-600/10',
    items: [
      'Business management software',
      'ERP solutions',
      'CRM solutions',
      'School management systems',
      'Inventory management systems',
    ],
    deliverables: ['Workflow Mapping', 'Role-Based Dashboards', 'Automated Reporting', 'Legacy Data Migration'],
  },
  {
    id: 'ai-automation',
    code: 'D',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    summary: 'Intelligent assistants, OpenAI-powered apps, and n8n workflow automation that eliminate repetitive manual work.',
    description:
      'Turn operational bottlenecks into autonomous workflows. We integrate modern LLMs, conversational AI chatbots, document intelligence, and event-driven API pipelines securely inside your stack.',
    iconName: 'Sparkles',
    image: '/images/solution-ai.jpg',
    accent: 'from-amber-400/20 to-blue-600/15',
    items: [
      'AI-powered applications',
      'Business process automation',
      'AI chatbot development',
      'Workflow automation',
      'API integrations',
    ],
    deliverables: ['OpenAI & Custom LLM Flows', 'n8n Orchestration', 'Knowledge-Base RAG Bots', 'Human-in-the-Loop Controls'],
  },
  {
    id: 'cloud-devops',
    code: 'E',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    summary: 'Production-grade AWS architecture, containerized deployments, automated CI/CD, and rock-solid uptime.',
    description:
      'Scale confidently with secure cloud infrastructure designed for high availability, cost visibility, automated backups, and zero-downtime releases across staging and production environments.',
    iconName: 'Cloud',
    image: '/images/solution-cloud.jpg',
    accent: 'from-sky-400/25 to-cyan-600/10',
    items: [
      'AWS cloud solutions',
      'Cloud deployment',
      'Server management',
      'Database management',
      'Application hosting',
    ],
    deliverables: ['Docker & CI/CD Pipelines', 'Automated Backups', 'SSL & Security Hardening', 'Monitoring & Alerts'],
  },
  {
    id: 'digital-solutions',
    code: 'F',
    title: 'Digital Solutions',
    shortTitle: 'Digital Solutions',
    summary: 'End-to-end UI/UX design, API engineering, technical consulting, and dependable long-term support.',
    description:
      'Bridge product vision and technical execution with human-centered design systems, clean REST/GraphQL APIs, seamless third-party integrations, and responsive engineering advisory.',
    iconName: 'Compass',
    image: '/images/solution-commerce.jpg',
    accent: 'from-indigo-400/25 to-sky-600/10',
    items: [
      'UI/UX design',
      'API development',
      'Software consulting',
      'Third-party integrations',
      'Technical support',
    ],
    deliverables: ['Figma Design Systems', 'OpenAPI / REST Specs', 'Payment & ERP Connectors', 'Dedicated Support Desk'],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Innovative Technology',
    description: 'Modern frameworks, cloud-native patterns, and practical AI integration focused on measurable business outcomes.',
    iconName: 'Cpu' as const,
  },
  {
    title: 'Customized Solutions',
    description: 'Every architecture, interface, and workflow is shaped around your specific goals—never cookie-cutter templates.',
    iconName: 'SlidersHorizontal' as const,
  },
  {
    title: 'Experienced Development Approach',
    description: 'Structured discovery, transparent milestones, rigorous code review, and thorough QA across every release.',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Reliable Support',
    description: 'Post-launch monitoring, responsive maintenance, security patching, and clear communication long after go-live.',
    iconName: 'Headphones' as const,
  },
  {
    title: 'Scalable Architecture',
    description: 'Clean modular codebases, containerized infrastructure, and optimized databases ready to grow with your user base.',
    iconName: 'TrendingUp' as const,
  },
  {
    title: 'Customer-Focused Delivery',
    description: 'On-time milestone demos, direct collaboration with builders, and solutions engineered for real team adoption.',
    iconName: 'Users' as const,
  },
];

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'CRM & Cloud' | 'Data' | 'AI & Automation';
  code: string;
  description: string;
}

export const TECH_STACK: TechItem[] = [
  { name: 'React.js', category: 'Frontend', code: 'Re', description: 'Component-driven interfaces & fast SPAs' },
  { name: 'Node.js', category: 'Backend', code: 'No', description: 'Scalable APIs & event-driven services' },
  { name: 'Python', category: 'Backend', code: 'Py', description: 'AI pipelines, automation & backend systems' },
  { name: 'Java', category: 'Backend', code: 'Jv', description: 'Enterprise-grade mission-critical software' },
  { name: 'Salesforce', category: 'CRM & Cloud', code: 'Sf', description: 'CRM customization, flows & integrations' },
  { name: 'PostgreSQL', category: 'Data', code: 'Pg', description: 'Reliable transactional relational storage' },
  { name: 'MySQL', category: 'Data', code: 'My', description: 'High-speed structured web databases' },
  { name: 'AWS', category: 'CRM & Cloud', code: 'AW', description: 'Cloud compute, storage, security & scaling' },
  { name: 'Docker', category: 'CRM & Cloud', code: 'Dk', description: 'Portable containers & consistent deploys' },
  { name: 'n8n', category: 'AI & Automation', code: 'n8', description: 'Visual workflow & API orchestration' },
  { name: 'OpenAI APIs', category: 'AI & Automation', code: 'AI', description: 'Smart copilots, RAG & intelligent chat' },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web & SaaS' | 'AI & Automation' | 'Mobile Apps' | 'Custom Software' | 'Cloud & DevOps';
  subtitle: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string[];
  technologies: string[];
  image: string;
  status: 'Concept Showcase' | 'Reference Blueprint';
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-erp-suite',
    title: 'Unified Enterprise ERP Suite',
    category: 'Custom Software',
    subtitle: 'Modular operations platform for finance, HR, procurement, and live executive analytics.',
    description:
      'A centralized business management system designed to replace fragmented spreadsheets with role-based dashboards, automated approval chains, and real-time KPI visibility.',
    challenge: 'Growing organizations often struggle with disconnected accounting, inventory, and reporting tools that slow down decisions.',
    solution: 'Built a modular React.js + Node.js + PostgreSQL architecture with strict RBAC permissions, audit logging, and export-ready executive reporting.',
    impact: ['Single source of operational truth', 'Automated multi-step approvals', 'Real-time executive telemetry'],
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    image: '/images/solution-erp.jpg',
    status: 'Reference Blueprint',
  },
  {
    id: 'ai-workflow-copilot',
    title: 'Autonomous AI Workflow Hub',
    category: 'AI & Automation',
    subtitle: 'Intelligent customer support chatbot and cross-app n8n automation engine.',
    description:
      'An AI-powered operations layer connecting OpenAI APIs, n8n workflows, CRM lead routing, and instant document summarization to free teams from repetitive manual triage.',
    challenge: 'Manual inquiry qualification, ticket routing, and follow-ups drain team bandwidth and delay response times.',
    solution: 'Engineered a secure Python & n8n orchestration backend with OpenAI knowledge retrieval, human escalation triggers, and full CRM sync.',
    impact: ['24/7 instant first-response capability', 'Automated lead enrichment & routing', 'Auditable AI guardrails'],
    technologies: ['Python', 'OpenAI APIs', 'n8n', 'PostgreSQL', 'Salesforce'],
    image: '/images/solution-ai.jpg',
    status: 'Reference Blueprint',
  },
  {
    id: 'omni-commerce-engine',
    title: 'Modern E-Commerce Platform',
    category: 'Web & SaaS',
    subtitle: 'Fast, mobile-first storefront with live inventory sync, checkout UX, and admin studio.',
    description:
      'A custom online commerce platform built for speed, SEO visibility, frictionless checkout, and unified product, order, and customer management.',
    challenge: 'Slow template storefronts hurt mobile conversion rates and struggle to sync across warehouse and payment tools.',
    solution: 'Architected a responsive React storefront backed by RESTful APIs, automated inventory updates, payment gateway hooks, and Core Web Vitals tuning.',
    impact: ['Sub-second interactive navigation', 'Streamlined mobile checkout flow', 'Automated order notifications'],
    technologies: ['React.js', 'Node.js', 'MySQL', 'AWS', 'Docker'],
    image: '/images/solution-commerce.jpg',
    status: 'Reference Blueprint',
  },
  {
    id: 'connected-mobile-platform',
    title: 'Cross-Platform Service Mobile App',
    category: 'Mobile Apps',
    subtitle: 'iOS and Android companion app for real-time bookings, notifications, and customer tracking.',
    description:
      'A sleek dark-and-light ready mobile experience enabling customers to book services, track status updates live, and communicate securely from anywhere.',
    challenge: 'Teams needed a unified mobile presence across Android and iOS without maintaining two separate expensive codebases.',
    solution: 'Delivered a cross-platform mobile architecture connected to hardened REST APIs with token auth, push alerts, and offline-friendly caching.',
    impact: ['Unified iOS & Android delivery', 'Live order & booking visibility', 'High engagement push workflows'],
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'AWS'],
    image: '/images/solution-mobile.jpg',
    status: 'Reference Blueprint',
  },
  {
    id: 'smart-campus-portal',
    title: 'School & Institution Management System',
    category: 'Custom Software',
    subtitle: 'Integrated platform for admissions, attendance, timetables, grading, and parent portals.',
    description:
      'A comprehensive campus digitization blueprint uniting administrators, faculty, students, and families inside one intuitive, secure web portal.',
    challenge: 'Educational institutions rely on paper registers and siloed messaging tools, making progress tracking and fee reconciliation error-prone.',
    solution: 'Designed modular attendance, assessment, timetable, and communication services with automated notifications and role-specific dashboards.',
    impact: ['Centralized academic records', 'Transparent parent-teacher updates', 'Faster administrative reporting'],
    technologies: ['React.js', 'Java', 'MySQL', 'AWS', 'Docker'],
    image: '/images/solution-platform.jpg',
    status: 'Reference Blueprint',
  },
  {
    id: 'cloud-devops-backbone',
    title: 'Zero-Downtime Cloud Infrastructure',
    category: 'Cloud & DevOps',
    subtitle: 'Containerized AWS deployment blueprint with CI/CD pipelines, monitoring, and backups.',
    description:
      'An enterprise cloud foundation engineered for high availability, automated staging-to-production releases, encrypted secrets management, and real-time uptime visibility.',
    challenge: 'Manual server deployments cause downtime, configuration drift, and unpredictable scaling costs during traffic spikes.',
    solution: 'Standardized Dockerized services on AWS with automated CI/CD, health checks, automated database snapshots, and strict IAM security.',
    impact: ['Predictable repeatable deployments', 'Automated backup & recovery readiness', 'Elastic traffic scaling'],
    technologies: ['AWS', 'Docker', 'Python', 'PostgreSQL'],
    image: '/images/solution-cloud.jpg',
    status: 'Reference Blueprint',
  },
];

export const INDUSTRIES = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary: 'Appointment portals, patient workflows, secure records dashboards, and automated clinic communications.',
    capabilities: ['Patient Portals', 'Scheduling Automation', 'Secure API Sync'],
    iconName: 'HeartPulse' as const,
    gradient: 'linear-gradient(135deg, #0f766e 0%, #0891b2 55%, #0284c7 100%)',
    glow: 'bg-cyan-300/35',
  },
  {
    id: 'education',
    name: 'Education',
    summary: 'School management systems, LMS portals, attendance tracking, digital assessments, and parent communication hubs.',
    capabilities: ['Campus ERP', 'LMS Platforms', 'Student Analytics'],
    iconName: 'GraduationCap' as const,
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #4f46e5 55%, #7c3aed 100%)',
    glow: 'bg-indigo-300/35',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    summary: 'High-speed storefronts, inventory automation, omnichannel order pipelines, and personalized customer journeys.',
    capabilities: ['Custom Storefronts', 'Inventory Sync', 'Checkout Optimization'],
    iconName: 'ShoppingBag' as const,
    gradient: 'linear-gradient(135deg, #be185d 0%, #e11d48 55%, #f97316 100%)',
    glow: 'bg-amber-200/35',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    summary: 'Production planning software, warehouse & inventory control, supplier portals, and real-time operations tracking.',
    capabilities: ['Inventory Systems', 'ERP Workflows', 'Process Automation'],
    iconName: 'Factory' as const,
    gradient: 'linear-gradient(135deg, #1e293b 0%, #0f766e 58%, #0369a1 100%)',
    glow: 'bg-teal-300/30',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    summary: 'Property listing platforms, CRM lead nurturing, virtual inquiry capture, and automated broker workflows.',
    capabilities: ['Listing Portals', 'CRM Pipelines', 'Lead Automation'],
    iconName: 'Building2' as const,
    gradient: 'linear-gradient(135deg, #b45309 0%, #ea580c 55%, #db2777 100%)',
    glow: 'bg-yellow-200/35',
  },
  {
    id: 'finance',
    name: 'Finance',
    summary: 'Secure client dashboards, automated reconciliation workflows, compliance-ready reporting, and API integrations.',
    capabilities: ['Reporting Suites', 'Secure APIs', 'Audit Trails'],
    iconName: 'Landmark' as const,
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #0369a1 55%, #059669 100%)',
    glow: 'bg-emerald-300/35',
  },
  {
    id: 'smb',
    name: 'Small & Medium Businesses',
    summary: 'Right-sized digital foundations—websites, CRMs, AI chatbots, and custom tools that scale without enterprise bloat.',
    capabilities: ['Growth Websites', 'Workflow Automation', 'Cloud Hosting'],
    iconName: 'Briefcase' as const,
    gradient: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 55%, #db2777 100%)',
    glow: 'bg-fuchsia-300/35',
  },
];

export const SOLUTIONS_SHOWCASE = [
  {
    id: 'rocktech-erp',
    badge: 'Flagship Platform',
    title: 'Business & ERP Core',
    description:
      'Consolidate finance, HR, sales pipelines, procurement, and inventory into a unified cloud platform tailored to your exact approval hierarchies.',
    features: ['Custom KPI dashboards', 'Multi-branch access control', 'Automated invoices & reports', 'Third-party accounting APIs'],
    image: '/images/solution-erp.jpg',
    stack: ['React.js', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    id: 'rocktech-ai',
    badge: 'Intelligent Automation',
    title: 'AI Copilot & Workflow Studio',
    description:
      'Embed OpenAI-powered chat assistants, smart lead routing, and automated n8n pipelines that connect your website, email, CRM, and databases.',
    features: ['Custom AI support chatbots', 'Automated lead qualification', 'Document extraction & summaries', 'n8n + webhook orchestration'],
    image: '/images/solution-ai.jpg',
    stack: ['Python', 'OpenAI APIs', 'n8n', 'Salesforce'],
  },
  {
    id: 'rocktech-campus',
    badge: 'Education & Institutions',
    title: 'School & Campus Management',
    description:
      'Streamline admissions, attendance, grading, scheduling, fee tracking, and parent communication inside one clean, role-based system.',
    features: ['Student & faculty portals', 'Automated attendance logs', 'Timetable & exam scheduling', 'Instant parent notifications'],
    image: '/images/solution-platform.jpg',
    stack: ['React.js', 'Java', 'MySQL', 'Docker'],
  },
  {
    id: 'rocktech-cloud',
    badge: 'Infrastructure & Reliability',
    title: 'Cloud Launch & DevOps Foundation',
    description:
      'Deploy applications with confidence using containerized AWS hosting, automated CI/CD workflows, SSL hardening, and proactive monitoring.',
    features: ['Zero-downtime releases', 'Automated database backups', 'Cost & uptime observability', 'HTTPS & secret management'],
    image: '/images/solution-cloud.jpg',
    stack: ['AWS', 'Docker', 'PostgreSQL', 'Python'],
  },
];

export const PHASE_TWO_ROADMAP = [
  'Client login portal',
  'Online project tracking',
  'Online quotation system',
  'Customer support ticketing',
  'Embedded AI chatbot',
  'Blog & technology articles',
  'Careers & recruitment page',
  'Online payment integration',
];

