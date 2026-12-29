import { SINCE, YEARS, company } from '#lib/data/site.js';

import type { Messages } from './types.js';

const { name } = company;

export const en: Messages = {
  meta: {
    title: `${name} — software development studio`,
    description: `Independent software engineering studio: backend, web apps, developer tooling and cost-efficient production infrastructure, led by an engineer building software since ${SINCE}.`,
  },
  company: {
    tagline: 'Software that holds together.',
    description: `${name} is an independent software engineering studio. We design, build and rescue backend systems, web applications and developer tooling, and run the production infrastructure behind them — with more than a decade of hands-on engineering experience behind every engagement.`,
    workMode: 'Remote-first, based in Europe',
    areaServed: 'Worldwide',
    founderJobTitle: 'Founder, software engineer',
  },
  ui: {
    skipToContent: 'Skip to content',
    backToTop: 'back to top',
    primaryNav: 'Primary',
    nav: {
      services: 'Services',
      expertise: 'Expertise',
      work: 'Work',
      about: 'About',
      faq: 'FAQ',
    },
    startProject: 'Start a project',
    language: 'Language',
    breadcrumbs: 'Breadcrumbs',
    home: 'Home',
    stack: 'Stack',
    source: 'Source',
    website: 'Website',
    contentLicense: 'Content licensed under',
    trademarks: 'Logos and trademarks belong to their respective owners.',
  },
  hero: {
    eyebrow: 'Independent software engineering studio',
    titleBefore: 'Problem solvers who build software that ',
    titleEm: 'holds together',
    titleAfter: '.',
    lead: `${name} designs, builds and rescues backend systems, web applications and developer tooling — and runs them on infrastructure tuned for cost and performance. More than ${YEARS} years of hands-on engineering, open-source libraries used by millions, and a habit of finding the simplest thing that actually works.`,
    ctaPrimary: 'Discuss your project',
    ctaSecondary: 'See the work',
    facts: {
      since: 'Building software since',
      downloadsValue: 'Millions',
      downloads: 'npm downloads every month',
      dependents: 'GitHub repos depend on our code',
      projects: 'Open-source projects',
    },
    usedByLabel: 'Our open source runs inside',
    usedByTitle: (pkg, via, downloads) =>
      `${pkg} depends on ${via} (${downloads} downloads a month)`,
  },
  clients: {
    label: 'Teams we have delivered for',
    pause: 'Pause animation',
  },
  services: {
    index: 'Services',
    title: 'What we can build for you',
    lead: 'From a single critical service to a complete product — or a hard problem nobody on the team has time for.',
    items: [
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
    ],
  },
  approach: {
    index: 'Approach',
    title: 'Problem first, technology second',
    lead: 'Every engagement starts by understanding what has to change for your business — then choosing the tools, not the other way round.',
    steps: [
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
    ],
  },
  expertise: {
    index: 'Expertise',
    title: 'A broad toolbox, used with judgement',
    lead: 'Deep in the TypeScript and Node.js ecosystem, fluent in Rust, and comfortable all the way down to packaging, CI and production monitoring.',
    groups: [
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
    ],
  },
  work: {
    index: 'Selected work',
    title: 'Open source, in production',
    lead: 'Public work is the best reference: libraries other companies depend on every day, products, and tools built to scratch real itches. Client work is shared on request.',
    more: 'More open source',
    allRepos: 'All repositories on GitHub →',
    details: 'Details',
  },
  about: {
    index: 'About',
    title: 'Senior engineering, without the overhead',
    paragraphs: [
      `${name} is led by Alex, a software engineer who has been building production software since ${SINCE}. That experience spans several product companies of different sizes and every layer of the stack — backend, frontend, data and infrastructure.`,
      'The common thread is solving problems: tracking down the memory leak nobody can reproduce, making a slow API fast, turning a fragile release process into a boring one, or shipping a new product from an empty repository.',
      `Working with ${name} means talking directly to the engineer who does the work. No account managers, no hand-offs, and a clear written record of every decision.`,
    ],
    principles: [
      {
        title: 'Pragmatic.',
        text: 'The right amount of engineering for the problem.',
      },
      {
        title: 'Transparent.',
        text: 'Small increments, visible progress, honest estimates.',
      },
      {
        title: 'Secure by default.',
        text: 'Pinned dependencies, least privilege, signed releases.',
      },
      {
        title: 'Built to hand over.',
        text: 'Docs, tests and pipelines your team can own.',
      },
    ],
  },
  faq: {
    index: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: `What does ${name} do?`,
        a: `${name} is an independent software engineering studio. We build and maintain backend services, web applications and developer tools, run the production infrastructure behind them, and we help teams untangle hard technical problems.`,
      },
      {
        q: `How much experience is behind ${name}?`,
        a: `Professional software development since ${SINCE} — more than ${YEARS} years across several product companies — plus long-running open-source libraries such as fastify-metrics and node-object-hash that are downloaded millions of times a month on npm and are dependencies of projects such as Gatsby, Plasmo, Netlify and Supabase.`,
      },
      {
        q: 'Which technologies do you work with?',
        a: 'Mainly TypeScript and Node.js (Fastify) for backends, Svelte and SvelteKit for the web, Rust and Swift for tooling and native apps, and GitHub Actions, Docker and Prometheus for delivery and operations.',
      },
      {
        q: 'Can you run the infrastructure for my project too?',
        a: `Yes. Besides writing the software, ${name} sets up and runs the production infrastructure behind it: environments, CI/CD, deployments, monitoring and alerting. We size it for your real load and budget, then keep tuning cost, performance and reliability as the project grows — so you are not paying for idle capacity or firefighting outages.`,
      },
      {
        q: 'Why hire engineers when AI can write the code?',
        a: `AI can generate thousands of possible solutions and will try all of them, but it cannot tell which one fits your business, budget, security requirements and existing systems. ${name} uses AI tools daily and brings the judgement on top: we narrow the options down to the right path, then implement, test and ship it so it keeps working.`,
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
        a: `Yes. ${name} is remote-first and based in Europe, and works with clients worldwide.`,
      },
    ],
  },
  contact: {
    index: 'Contact',
    title: 'Have a problem worth solving?',
    lead: 'Tell us what you are building or what is getting in the way. You will get a reply from an engineer, not a sales pipeline.',
    email: 'Email us',
    github: 'Reach out on GitHub',
    org: `${name} on GitHub`,
  },
  project: {
    titleSuffix: 'open-source project',
    usedByTitle: 'Used by',
    usedByLine: (pkg, downloads) => `${pkg} · ${downloads} downloads a month`,
    linksTitle: 'Links',
    otherProjects: 'Other projects',
    ctaTitle: 'Need something like this built?',
    ctaText: `${name} builds and maintains software like this for clients. Tell us about your problem.`,
    ctaButton: 'Start a project',
  },
  projects: {
    'node-object-hash': {
      description:
        'Stable object hashing for Node.js: sorts keys, arrays and nested structures so equal objects always produce the same hash.',
      highlight:
        'Used by Gatsby, Plasmo and Netlify · millions of downloads a month',
    },
    'fastify-metrics': {
      description:
        'Prometheus metrics exporter for Fastify: request durations, route-level histograms and process metrics with one plugin.',
      highlight:
        'Used by Supabase, FlowFuse and Lokalise · 1M+ downloads a month',
    },
    'klopit': {
      description:
        'Polish PIT-38 tax calculator for foreign brokerage income. Imports statements, fetches NBP rates, applies FIFO — entirely in the browser, no data leaves the device.',
      highlight: 'Privacy-first web app',
    },
    'local-decider': {
      description:
        'Lets a small local model answer routine coding-agent questions — permission prompts, command risk, model routing — for Claude Code, Codex and others. Shadow by default, fails open.',
    },
    'pkg-pages': {
      description:
        'GitHub Actions that sign .deb and .rpm packages and publish them as APT and DNF repositories on GitHub Pages, with fail-closed OpenPGP signing.',
    },
    'plasma-drop': {
      description:
        'Dropdown app launcher for KDE Plasma 6 on Wayland: Yakuake-style toggle for any application you configure.',
    },
    'pinot-noir': {
      description:
        'Fast Apache Pinot client for Node.js on undici: a safe-escaping sql template tag, multi-stage engine support and connection pooling for real-time analytics.',
      highlight: 'Real-time analytics client',
    },
    'cainary': {
      description:
        'Shows what your AI tools and the device monitoring around them track and send, and where it goes. Read-only, offline scanner for macOS and Linux.',
    },
    'quartz-drop': {
      description:
        'Quake-style dropdown windows for any Mac app on a global hotkey; the macOS sibling of plasma-drop.',
    },
    'fast-rbac': {
      description: 'Fast role-based access control for Node.js and browsers.',
    },
    'star-forge': {
      description:
        'Never-blocking shell prompt badges: a caching Rust daemon and a tiny client that always answers before the deadline.',
    },
    'memoru': {
      description:
        'Hash-based LRU cache that evicts entries by memory usage instead of time or item count.',
    },
    'calmemo': {
      description:
        'Local-first calendar CLI for holidays, vacations and working-day time sheets on iCalendar files.',
    },
    'hass-airmaster7plus': {
      description:
        'Home Assistant integration for the AirMaster 7 Plus air quality monitor.',
    },
    'fastify-rbac': {
      description: 'Role-based access control plugin for Fastify.',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist.',
    back: 'Back to the home page',
  },
};
