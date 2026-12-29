import type { ProjectId } from '#lib/data/projects.js';

export interface Service {
  id: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export interface Step {
  title: string;
  text: string;
}

export interface SkillGroup {
  title: string;
  items: readonly string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface SectionHead {
  /** Short label shown as "01 — <index>". */
  index: string;
  title: string;
  lead?: string;
}

/**
 * Every translatable string on the site. Each locale file must provide all of
 * it, so a missing translation is a type error rather than a silent fallback.
 */
export interface Messages {
  meta: {
    /** <title> of the home page. */
    title: string;
    /** Meta description (≈150–160 characters). */
    description: string;
  };
  company: {
    tagline: string;
    /** Longer description for structured data and llms-full.txt. */
    description: string;
    workMode: string;
    areaServed: string;
    founderJobTitle: string;
  };
  ui: {
    skipToContent: string;
    backToTop: string;
    primaryNav: string;
    nav: {
      services: string;
      expertise: string;
      work: string;
      about: string;
      faq: string;
    };
    startProject: string;
    language: string;
    breadcrumbs: string;
    home: string;
    stack: string;
    source: string;
    website: string;
    /** Footer: "Content licensed under CC BY 4.0" — the license name is appended as a link. */
    contentLicense: string;
    trademarks: string;
  };
  hero: {
    eyebrow: string;
    /** Headline split around the emphasised words. */
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    facts: {
      since: string;
      downloadsValue: string;
      downloads: string;
      dependents: string;
      projects: string;
    };
    usedByLabel: string;
    /** Tooltip on a dependent: "<package> depends on <via> (<n> downloads a month)". */
    usedByTitle: (pkg: string, via: string, downloads: string) => string;
  };
  clients: {
    label: string;
    /** Toggle that stops the logo animation (WCAG 2.2.2). */
    pause: string;
  };
  services: SectionHead & { items: readonly Service[] };
  approach: SectionHead & { steps: readonly Step[] };
  expertise: SectionHead & { groups: readonly SkillGroup[] };
  work: SectionHead & {
    more: string;
    allRepos: string;
    details: string;
  };
  about: SectionHead & {
    paragraphs: readonly string[];
    principles: readonly { title: string; text: string }[];
  };
  faq: SectionHead & { items: readonly Faq[] };
  contact: SectionHead & {
    /** Label of the e-mail button (the address itself is revealed by script). */
    email: string;
    github: string;
    org: string;
  };
  project: {
    /** <title> suffix for project pages, e.g. "open-source project". */
    titleSuffix: string;
    usedByTitle: string;
    /** "<package> (<n> downloads a month)". */
    usedByLine: (pkg: string, downloads: string) => string;
    linksTitle: string;
    otherProjects: string;
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  projects: Record<ProjectId, { description: string; highlight?: string }>;
  notFound: {
    title: string;
    text: string;
    back: string;
  };
}
