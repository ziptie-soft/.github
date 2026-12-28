/** Site-wide identity, copy and structured facts. Single source for the page, JSON-LD and llms.txt. */

export const SITE_URL = __SITE_URL__;
export const CONTACT_EMAIL = __CONTACT_EMAIL__;

export const company = {
  name: 'ZipTie Soft',
  legalName: 'ZipTie Soft',
  tagline: 'Software that holds together.',
  description:
    'ZipTie Soft is an independent software engineering studio. We design, build and rescue backend systems, web applications and developer tooling — with more than a decade of hands-on engineering experience behind every engagement.',
  shortDescription:
    'Independent software engineering studio: backend, web apps, developer tooling and cost-efficient production infrastructure, led by an engineer building software since 2012.',
  /** Year the founder started building software professionally. */
  careerStart: 2012,
  /** Year the studio itself was founded. */
  foundingYear: 2026,
  github: 'https://github.com/ziptie-soft',
  founder: {
    name: 'Alex',
    github: 'https://github.com/SkeLLLa',
    npm: 'https://www.npmjs.com/~m03geek',
  },
  areaServed: 'Worldwide',
  workMode: 'Remote-first, based in Europe',
} as const;

export const SINCE = company.careerStart;
export const YEARS = new Date().getFullYear() - SINCE;

/**
 * Companies worked with. Empty until names are cleared for publication; the
 * "Worked with" strip renders only when this list is non-empty.
 */
export const companies: readonly { name: string; url?: string }[] = [];

export interface Service {
  id: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export const services: readonly Service[] = [
  {
    id: 'ai',
    title: 'AI-era engineering guidance',
    summary:
      'AI can offer you thousands of ways to solve a problem — and will happily try every one of them. We help you choose the right path, then implement it properly.',
    points: [
      'Evaluate AI-generated options against real constraints',
      'Turn AI prototypes into secure, maintainable production code',
      'Set up AI coding agents, guardrails and review workflows',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & production infrastructure',
    summary:
      'We take your project all the way to live: infrastructure, deployments and monitoring, tuned so you pay for what you need and it stays fast under real load.',
    points: [
      'Production infrastructure set up as code, ready to scale',
      'Cost optimisation: right-sized resources, no idle spend',
      'Performance, reliability and observability (Prometheus, Grafana)',
      'CI/CD, signed releases and supply-chain security',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    summary:
      'Fast, observable, well-tested services in Node.js and TypeScript — from a first API to a platform that has to stay up.',
    points: [
      'REST and event-driven APIs (Fastify, Kafka)',
      'Access control, authentication, multi-tenancy',
      'Performance profiling and memory tuning',
    ],
  },
  {
    id: 'web',
    title: 'Web applications',
    summary:
      'Product-grade web apps that are quick to load and easy to maintain, including local-first apps that keep user data on the device.',
    points: [
      'SvelteKit and TypeScript front ends',
      'Static and edge deployments, SEO done right',
      'Privacy-first and offline-capable architecture',
    ],
  },
  {
    id: 'tooling',
    title: 'Developer tooling & native apps',
    summary:
      'CLIs, daemons and desktop utilities in Rust and Swift, built for speed and to fit the way engineers already work.',
    points: [
      'Rust CLIs and background daemons',
      'Linux (KDE Plasma, Wayland) and macOS integrations',
      'AI coding-agent tooling and automation',
    ],
  },
  {
    id: 'consulting',
    title: 'Architecture & consulting',
    summary:
      'A second pair of senior eyes: architecture reviews, code audits and a pragmatic plan to get a struggling project back on track.',
    points: [
      'Architecture and code reviews',
      'Legacy modernisation and migrations',
      'Hands-on mentoring for engineering teams',
    ],
  },
];

export interface Step {
  title: string;
  text: string;
}

export const approach: readonly Step[] = [
  {
    title: 'Understand the problem',
    text: 'Start from the business goal and the constraints, not the tech stack. Ask the awkward questions early.',
  },
  {
    title: 'Design the simplest thing that works',
    text: 'A small, explicit plan with measurable acceptance criteria — and a clear list of what is out of scope.',
  },
  {
    title: 'Build in small, verifiable steps',
    text: 'Short iterations, automated tests and CI from day one, so progress is visible and regressions are caught.',
  },
  {
    title: 'Hand over something you own',
    text: 'Readable code, documentation and pipelines your team can run without us. No lock-in.',
  },
];

export interface SkillGroup {
  title: string;
  items: readonly string[];
}

export const expertise: readonly SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      'TypeScript',
      'JavaScript / Node.js',
      'Rust',
      'Swift',
      'Python',
      'Shell',
    ],
  },
  {
    title: 'Backend & data',
    items: [
      'Fastify',
      'REST & OpenAPI',
      'Kafka',
      'PostgreSQL',
      'MongoDB',
      'Apache Pinot',
      'Redis',
      'RBAC',
    ],
  },
  {
    title: 'Front end',
    items: [
      'Svelte & SvelteKit',
      'Vite',
      'Local-first / IndexedDB',
      'Accessibility',
      'Technical SEO',
    ],
  },
  {
    title: 'DevOps & infrastructure',
    items: [
      'GitHub Actions',
      'Docker',
      'Prometheus & Grafana',
      'Linux packaging (deb, rpm)',
      'OpenPGP signing',
      'GitHub Pages',
      'Infrastructure as code',
      'Cloud cost optimisation',
      'Load testing & capacity planning',
    ],
  },
  {
    title: 'Practices',
    items: [
      'Architecture & design reviews',
      'Test automation',
      'Performance tuning',
      'Supply-chain security',
      'Open-source maintenance',
    ],
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const faq: readonly Faq[] = [
  {
    q: 'What does ZipTie Soft do?',
    a: 'ZipTie Soft is an independent software engineering studio. We build and maintain backend services, web applications and developer tools, run the production infrastructure behind them, and we help teams untangle hard technical problems.',
  },
  {
    q: 'How much experience is behind ZipTie Soft?',
    a: `Professional software development since ${SINCE} — more than ${YEARS} years across several product companies — plus long-running open-source libraries such as fastify-metrics and node-object-hash that are downloaded millions of times a month on npm and are dependencies of projects such as Gatsby, Plasmo, Netlify and Supabase.`,
  },
  {
    q: 'Which technologies do you work with?',
    a: 'Mainly TypeScript and Node.js (Fastify) for backends, Svelte and SvelteKit for the web, Rust and Swift for tooling and native apps, and GitHub Actions, Docker and Prometheus for delivery and operations.',
  },
  {
    q: 'Can you run the infrastructure for my project too?',
    a: 'Yes. Besides writing the software, ZipTie Soft sets up and runs the production infrastructure behind it: environments, CI/CD, deployments, monitoring and alerting. We size it for your real load and budget, then keep tuning cost, performance and reliability as the project grows — so you are not paying for idle capacity or firefighting outages.',
  },
  {
    q: 'Why hire engineers when AI can write the code?',
    a: 'AI can generate thousands of possible solutions and will try all of them, but it cannot tell which one fits your business, budget, security requirements and existing systems. ZipTie Soft uses AI tools daily and brings the judgement on top: we narrow the options down to the right path, then implement, test and ship it so it keeps working.',
  },
  {
    q: 'Can you work with an existing codebase?',
    a: 'Yes. A large part of the work is joining existing projects: auditing the code, fixing performance or reliability problems, modernising legacy parts and leaving the team with a clear path forward.',
  },
  {
    q: 'How does an engagement start?',
    a: 'With a short conversation about the problem you want solved. From there we agree on scope, a first milestone and how success is measured — then build in small, reviewable increments.',
  },
  {
    q: 'Do you work remotely?',
    a: 'Yes. ZipTie Soft is remote-first and based in Europe, and works with clients worldwide.',
  },
];
