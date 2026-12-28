/**
 * Open-source portfolio: language-neutral facts. Descriptions and highlights
 * are translated per locale in `#lib/i18n/<locale>.ts` under `projects`.
 */

export const projectIds = [
  'node-object-hash',
  'fastify-metrics',
  'klopit',
  'local-decider',
  'pkg-pages',
  'plasma-drop',
  'pinot-noir',
  'cainary',
  'quartz-drop',
  'fast-rbac',
  'star-forge',
  'memoru',
  'calmemo',
  'hass-airmaster7plus',
  'fastify-rbac',
  'gulp-version-append',
] as const;

export type ProjectId = (typeof projectIds)[number];

export interface Project {
  /** URL slug and translation key. */
  id: ProjectId;
  name: string;
  repo: string;
  /** Technologies, shown as tags. */
  stack: readonly string[];
  /** Primary programming language (schema.org programmingLanguage). */
  language?: string;
  homepage?: string;
  /** Package on npm, when published there. */
  npm?: string;
}

const gh = (path: string) => `https://github.com/${path}`;

/** Shown as cards with their own detail pages, most impactful first. */
export const featured: readonly Project[] = [
  {
    id: 'node-object-hash',
    name: 'node-object-hash',
    language: 'TypeScript',
    repo: gh('SkeLLLa/node-object-hash'),
    npm: 'node-object-hash',
    stack: ['TypeScript', 'Node.js'],
  },
  {
    id: 'fastify-metrics',
    name: 'fastify-metrics',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fastify-metrics'),
    npm: 'fastify-metrics',
    stack: ['TypeScript', 'Fastify', 'Prometheus'],
  },
  {
    id: 'klopit',
    name: 'kloPIT',
    language: 'TypeScript',
    repo: gh('SkeLLLa/klopit'),
    homepage: 'https://klopit.co.pl/',
    stack: ['SvelteKit', 'TypeScript', 'Local-first'],
  },
  {
    id: 'local-decider',
    name: 'local-decider',
    language: 'TypeScript',
    repo: gh('ziptie-soft/local-decider'),
    npm: '@ziptie-soft/local-decider',
    stack: ['TypeScript', 'AI agents'],
  },
  {
    id: 'pkg-pages',
    name: 'pkg-pages',
    language: 'Shell',
    repo: gh('ziptie-soft/pkg-pages'),
    stack: ['GitHub Actions', 'Shell', 'OpenPGP'],
  },
  {
    id: 'plasma-drop',
    name: 'plasma-drop',
    language: 'Rust',
    repo: gh('SkeLLLa/plasma-drop'),
    homepage: 'https://skellla.github.io/plasma-drop/',
    stack: ['Rust', 'KDE Plasma', 'Wayland'],
  },
  {
    id: 'pinot-noir',
    name: 'pinot-noir',
    language: 'TypeScript',
    repo: gh('SkeLLLa/pinot-noir'),
    npm: 'pinot-noir',
    stack: ['TypeScript', 'Node.js', 'Apache Pinot'],
  },
  {
    id: 'cainary',
    name: 'cainary',
    language: 'Rust',
    repo: gh('SkeLLLa/cainary'),
    homepage: 'https://skellla.github.io/cainary/',
    stack: ['Rust', 'Privacy'],
  },
  {
    id: 'quartz-drop',
    name: 'quartz-drop',
    language: 'Swift',
    repo: gh('SkeLLLa/quartz-drop'),
    stack: ['Swift', 'macOS'],
  },
];

/** Compact list below the cards. */
export const more: readonly Project[] = [
  {
    id: 'fast-rbac',
    name: 'fast-rbac',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fast-rbac'),
    npm: 'fast-rbac',
    stack: ['TypeScript'],
  },
  {
    id: 'star-forge',
    name: 'star-forge',
    language: 'Rust',
    repo: gh('SkeLLLa/star-forge'),
    homepage: 'https://skellla.github.io/star-forge/',
    stack: ['Rust'],
  },
  {
    id: 'memoru',
    name: 'memoru',
    language: 'TypeScript',
    repo: gh('SkeLLLa/memoru'),
    npm: 'memoru',
    stack: ['TypeScript'],
  },
  {
    id: 'calmemo',
    name: 'calmemo',
    language: 'Rust',
    repo: gh('SkeLLLa/calmemo'),
    stack: ['Rust'],
  },
  {
    id: 'hass-airmaster7plus',
    name: 'hass-airmaster7plus',
    language: 'Python',
    repo: gh('SkeLLLa/hass-airmaster7plus'),
    stack: ['Python', 'Home Assistant'],
  },
  {
    id: 'fastify-rbac',
    name: 'fastify-rbac',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fastify-rbac'),
    npm: 'fastify-rbac',
    stack: ['TypeScript', 'Fastify'],
  },
  {
    id: 'gulp-version-append',
    name: 'gulp-version-append',
    language: 'JavaScript',
    repo: gh('SkeLLLa/gulp-version-append'),
    npm: 'gulp-version-append',
    stack: ['JavaScript'],
  },
];

export const allProjects: readonly Project[] = [...featured, ...more];

export const findFeatured = (id: string): Project | undefined =>
  featured.find((p) => p.id === id);

export interface Dependent {
  name: string;
  url: string;
  /** Their npm package that depends on ours. */
  package: string;
  /** Our package they depend on. */
  via: string;
  /** Approximate monthly npm downloads of their package (Dec 2026). */
  downloads: number;
}

/**
 * Most popular projects whose published npm packages list ours as a runtime
 * dependency, ranked by monthly downloads (ties broken by GitHub stars).
 * Verified with `npm view <pkg> dependencies` in December 2026.
 */
export const usedBy: readonly Dependent[] = [
  {
    name: 'Gatsby',
    url: 'https://github.com/gatsbyjs/gatsby',
    package: 'gatsby-core-utils',
    via: 'node-object-hash',
    downloads: 2_100_000,
  },
  {
    name: 'Plasmo',
    url: 'https://github.com/PlasmoHQ/plasmo',
    package: 'plasmo',
    via: 'node-object-hash',
    downloads: 2_000_000,
  },
  {
    name: 'hard-source-webpack-plugin',
    url: 'https://github.com/mzgoddard/hard-source-webpack-plugin',
    package: 'hard-source-webpack-plugin',
    via: 'node-object-hash',
    downloads: 950_000,
  },
  {
    name: 'Supabase',
    url: 'https://github.com/supabase/postgres-meta',
    package: '@supabase/postgres-meta',
    via: 'fastify-metrics',
    downloads: 390_000,
  },
  {
    name: 'Netlify',
    url: 'https://www.npmjs.com/package/@netlify/content-engine',
    package: '@netlify/content-engine',
    via: 'node-object-hash',
    downloads: 210_000,
  },
  {
    name: 'FlowFuse',
    url: 'https://github.com/FlowFuse/flowfuse',
    package: '@flowfuse/flowfuse',
    via: 'fastify-metrics',
    downloads: 50_000,
  },
  {
    name: 'Azure',
    url: 'https://github.com/Azure/avocado',
    package: '@azure/avocado',
    via: 'node-object-hash',
    downloads: 48_000,
  },
  {
    name: 'Lokalise',
    url: 'https://github.com/lokalise/fastify-extras',
    package: '@lokalise/fastify-extras',
    via: 'fastify-metrics',
    downloads: 25_000,
  },
];

/** Floor of public GitHub repositories depending on our packages (GitHub dependency graph, Dec 2026: ~395k). */
export const DEPENDENT_REPOS = 390_000;
