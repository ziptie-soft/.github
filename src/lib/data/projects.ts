/** Open-source portfolio. Curated by hand: what each project does and why it matters. */

export interface Project {
  name: string;
  repo: string;
  description: string;
  /** Technologies, shown as tags. */
  stack: readonly string[];
  /** Primary programming language (schema.org programmingLanguage). */
  language?: string;
  homepage?: string;
  /** Package on npm, when published there. */
  npm?: string;
  /** Extra one-liner that explains the impact. */
  highlight?: string;
}

const gh = (path: string) => `https://github.com/${path}`;

/** Shown as cards, most impactful first. */
export const featured: readonly Project[] = [
  {
    name: 'node-object-hash',
    language: 'TypeScript',
    repo: gh('SkeLLLa/node-object-hash'),
    npm: 'node-object-hash',
    description:
      'Stable object hashing for Node.js: sorts keys, arrays and nested structures so equal objects always produce the same hash.',
    stack: ['TypeScript', 'Node.js'],
    highlight: 'Millions of downloads a month',
  },
  {
    name: 'fastify-metrics',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fastify-metrics'),
    npm: 'fastify-metrics',
    description:
      'Prometheus metrics exporter for Fastify: request durations, route-level histograms and process metrics with one plugin.',
    stack: ['TypeScript', 'Fastify', 'Prometheus'],
    highlight: '1M+ downloads a month',
  },
  {
    name: 'kloPIT',
    language: 'TypeScript',
    repo: gh('SkeLLLa/klopit'),
    homepage: 'https://klopit.co.pl/',
    description:
      'Polish PIT-38 tax calculator for foreign brokerage income. Imports statements, fetches NBP rates, applies FIFO — entirely in the browser, no data leaves the device.',
    stack: ['SvelteKit', 'TypeScript', 'Local-first'],
    highlight: 'Privacy-first web app',
  },
  {
    name: 'local-decider',
    language: 'TypeScript',
    repo: gh('ziptie-soft/local-decider'),
    npm: '@ziptie-soft/local-decider',
    description:
      'Lets a small local model answer routine coding-agent questions — permission prompts, command risk, model routing — for Claude Code, Codex and others. Shadow by default, fails open.',
    stack: ['TypeScript', 'AI agents'],
  },
  {
    name: 'pkg-pages',
    language: 'Shell',
    repo: gh('ziptie-soft/pkg-pages'),
    description:
      'GitHub Actions that sign .deb and .rpm packages and publish them as APT and DNF repositories on GitHub Pages, with fail-closed OpenPGP signing.',
    stack: ['GitHub Actions', 'Shell', 'OpenPGP'],
  },
  {
    name: 'plasma-drop',
    language: 'Rust',
    repo: gh('SkeLLLa/plasma-drop'),
    homepage: 'https://skellla.github.io/plasma-drop/',
    description:
      'Dropdown app launcher for KDE Plasma 6 on Wayland: Yakuake-style toggle for any application you configure.',
    stack: ['Rust', 'KDE Plasma', 'Wayland'],
  },
  {
    name: 'fastify-oas',
    language: 'JavaScript',
    repo: gh('SkeLLLa/fastify-oas'),
    npm: 'fastify-oas',
    description:
      'OpenAPI documentation generator for Fastify, serving the spec and an interactive UI straight from route schemas.',
    stack: ['JavaScript', 'Fastify', 'OpenAPI'],
  },
  {
    name: 'cainary',
    language: 'Rust',
    repo: gh('SkeLLLa/cainary'),
    homepage: 'https://skellla.github.io/cainary/',
    description:
      'Shows what your AI tools and the device monitoring around them track and send, and where it goes. Read-only, offline scanner for macOS and Linux.',
    stack: ['Rust', 'Privacy'],
  },
  {
    name: 'quartz-drop',
    language: 'Swift',
    repo: gh('SkeLLLa/quartz-drop'),
    description:
      'Quake-style dropdown windows for any Mac app on a global hotkey; the macOS sibling of plasma-drop.',
    stack: ['Swift', 'macOS'],
  },
];

/** Compact list below the cards. */
export const more: readonly Project[] = [
  {
    name: 'fast-rbac',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fast-rbac'),
    npm: 'fast-rbac',
    description: 'Fast role-based access control for Node.js and browsers.',
    stack: ['TypeScript'],
  },
  {
    name: 'pinot-noir',
    language: 'TypeScript',
    repo: gh('SkeLLLa/pinot-noir'),
    npm: 'pinot-noir',
    description: 'Apache Pinot client library for Node.js.',
    stack: ['TypeScript'],
  },
  {
    name: 'star-forge',
    language: 'Rust',
    repo: gh('SkeLLLa/star-forge'),
    homepage: 'https://skellla.github.io/star-forge/',
    description:
      'Never-blocking shell prompt badges: a caching Rust daemon and a tiny client that always answers before the deadline.',
    stack: ['Rust'],
  },
  {
    name: 'memoru',
    language: 'TypeScript',
    repo: gh('SkeLLLa/memoru'),
    npm: 'memoru',
    description:
      'Hash-based LRU cache that evicts entries by memory usage instead of time or item count.',
    stack: ['TypeScript'],
  },
  {
    name: 'calmemo',
    language: 'Rust',
    repo: gh('SkeLLLa/calmemo'),
    description:
      'Local-first calendar CLI for holidays, vacations and working-day time sheets on iCalendar files.',
    stack: ['Rust'],
  },
  {
    name: 'hass-airmaster7plus',
    language: 'Python',
    repo: gh('SkeLLLa/hass-airmaster7plus'),
    description:
      'Home Assistant integration for the AirMaster 7 Plus air quality monitor.',
    stack: ['Python', 'Home Assistant'],
  },
  {
    name: 'fastify-rbac',
    language: 'TypeScript',
    repo: gh('SkeLLLa/fastify-rbac'),
    npm: 'fastify-rbac',
    description: 'Role-based access control plugin for Fastify.',
    stack: ['TypeScript', 'Fastify'],
  },
  {
    name: 'kafka-uroboros',
    language: 'TypeScript',
    repo: gh('SkeLLLa/kafka-uroboros'),
    npm: 'kafka-uroboros',
    description: 'Non-blocking retries for Kafka.js consumers.',
    stack: ['TypeScript', 'Kafka'],
  },
  {
    name: 'gulp-version-append',
    language: 'JavaScript',
    repo: gh('SkeLLLa/gulp-version-append'),
    npm: 'gulp-version-append',
    description:
      'Gulp plugin that appends the package version to static asset URLs for cache busting.',
    stack: ['JavaScript'],
  },
  {
    name: 'docker-opencv-dlib',
    language: 'Shell',
    repo: gh('SkeLLLa/docker-opencv-dlib'),
    homepage: 'https://hub.docker.com/r/m03geek/opencv-dlib/',
    description:
      'Family of Docker images bundling OpenCV, dlib, FFmpeg and Node.js for computer-vision workloads.',
    stack: ['Docker', 'Computer vision'],
  },
];

export const allProjects: readonly Project[] = [...featured, ...more];
