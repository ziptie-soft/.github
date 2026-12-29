import { allProjects, type Project } from '#lib/data/projects.js';
import {
  SITE_URL,
  clients,
  company,
  contentLicense,
  legalEntity,
} from '#lib/data/site.js';
import { t } from '#lib/i18n/index.js';
import { localeInfo, locales, type Locale } from '#lib/i18n/locales.js';
import {
  legalBreadcrumbs,
  legalDescription,
  legalRest,
  legalTitle,
  type LegalPage,
} from '#lib/legal.js';
import { absUrl } from '#lib/urls.js';

/** Language-independent node IDs, shared by every localised page. */
const orgId = `${SITE_URL}#organization`;
const founderId = `${SITE_URL}#founder`;
const siteId = `${SITE_URL}#website`;

const availableLanguage = locales.map((l) => ({
  '@type': 'Language',
  'name': localeInfo[l].english,
  'alternateName': l,
}));

/** Path of a project page below the locale root. */
export const projectRest = (p: Project): string => `work/${p.id}/`;

function organization(locale: Locale): Record<string, unknown> {
  const m = t(locale);
  return {
    '@type': 'Organization',
    '@id': orgId,
    'name': company.name,
    // Owner, address and tax IDs are deliberately left out (see #lib/legal.js).
    'address': {
      '@type': 'PostalAddress',
      'addressCountry': legalEntity.address.country,
    },
    'foundingDate': String(company.foundingYear),
    'url': SITE_URL,
    'logo': `${SITE_URL}icon-512.png`,
    'image': `${SITE_URL}og-image.png`,
    'description': m.company.description,
    'slogan': m.company.tagline,
    'areaServed': m.company.areaServed,
    'founder': { '@id': founderId },
    'knowsAbout': m.expertise.groups.flatMap((g) => g.items),
    'knowsLanguage': availableLanguage,
    'sameAs': [company.github],
    // No e-mail here on purpose (spam harvesting); the contact section has it.
    'contactPoint': {
      '@type': 'ContactPoint',
      'contactType': 'sales',
      'url': `${SITE_URL}#contact`,
      'availableLanguage': availableLanguage,
    },
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': m.services.title,
      'itemListElement': m.services.items.map((s) => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': s.title,
          'description': s.summary,
          'provider': { '@id': orgId },
        },
      })),
    },
  };
}

function founder(locale: Locale): Record<string, unknown> {
  const m = t(locale);
  return {
    '@type': 'Person',
    '@id': founderId,
    'name': company.founder.name,
    'jobTitle': m.company.founderJobTitle,
    'worksFor': { '@id': orgId },
    'knowsAbout': m.expertise.groups.flatMap((g) => g.items),
    'sameAs': [company.founder.github, company.founder.npm],
    // Companies the founder has delivered software for (the client carousel).
    'affiliation': clients.map((c) => ({
      '@type': 'Organization',
      'name': c.name,
      'url': c.url,
    })),
  };
}

const website = (): Record<string, unknown> => ({
  '@type': 'WebSite',
  '@id': siteId,
  'url': SITE_URL,
  'name': company.name,
  'inLanguage': locales,
  'publisher': { '@id': orgId },
  'copyrightHolder': { '@id': orgId },
  'copyrightYear': company.foundingYear,
  'license': contentLicense.url,
});

const sourceCode = (locale: Locale, p: Project): Record<string, unknown> => ({
  '@type': 'SoftwareSourceCode',
  'name': p.name,
  'description': t(locale).projects[p.id].description,
  'codeRepository': p.repo,
  ...(p.homepage ? { url: p.homepage } : {}),
  ...(p.language ? { programmingLanguage: p.language } : {}),
  'author': { '@id': founderId },
});

/** schema.org graph for a localised home page. */
export function homeJsonLd(locale: Locale): Record<string, unknown> {
  const m = t(locale);
  const url = absUrl(locale);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      founder(locale),
      website(),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        'url': url,
        'name': m.meta.title,
        'description': m.meta.description,
        'isPartOf': { '@id': siteId },
        'about': { '@id': orgId },
        'inLanguage': locale,
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#open-source`,
        'name': m.work.title,
        'itemListElement': allProjects.map((p, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'item': sourceCode(locale, p),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        'inLanguage': locale,
        'mainEntity': m.faq.items.map((f) => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
        })),
      },
    ],
  };
}

/** Breadcrumb trail for a project page: Home › Work › Project (absolute URLs). */
export function projectBreadcrumbs(
  locale: Locale,
  p: Project,
): { name: string; url: string }[] {
  const m = t(locale);
  return [
    { name: m.ui.home, url: absUrl(locale) },
    { name: m.ui.nav.work, url: `${absUrl(locale)}#work` },
    { name: p.name, url: absUrl(locale, projectRest(p)) },
  ];
}

/** schema.org graph for a localised project page. */
export function projectJsonLd(
  locale: Locale,
  p: Project,
): Record<string, unknown> {
  const m = t(locale);
  const url = absUrl(locale, projectRest(p));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        'url': url,
        'name': `${p.name} — ${m.project.titleSuffix}`,
        'description': m.projects[p.id].description,
        'isPartOf': { '@id': siteId },
        'inLanguage': locale,
        'breadcrumb': { '@id': `${url}#breadcrumb` },
        'mainEntity': { '@id': `${url}#software` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        'itemListElement': projectBreadcrumbs(locale, p).map((b, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'name': b.name,
          'item': b.url,
        })),
      },
      {
        ...sourceCode(locale, p),
        '@id': `${url}#software`,
        'publisher': { '@id': orgId },
      },
      website(),
      { '@type': 'Organization', '@id': orgId, 'name': company.name },
    ],
  };
}

/** Serialises JSON-LD for an inline <script>, escaping `<` so content can never close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', String.raw`\u003c`);
}

/** schema.org graph for the legal notice or privacy page. */
export function legalJsonLd(
  locale: Locale,
  page: LegalPage,
): Record<string, unknown> {
  const url = absUrl(locale, legalRest(page));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        'url': url,
        'name': legalTitle(locale, page),
        'description': legalDescription(locale, page),
        'isPartOf': { '@id': siteId },
        'about': { '@id': orgId },
        'inLanguage': locale,
        'dateModified': legalEntity.revised,
        'breadcrumb': { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        'itemListElement': legalBreadcrumbs(locale, page).map((b, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'name': b.name,
          'item': b.url,
        })),
      },
      website(),
      organization(locale),
    ],
  };
}
