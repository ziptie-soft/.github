import { allProjects } from '#lib/data/projects.js';
import {
  SITE_URL,
  CONTACT_EMAIL,
  company,
  expertise,
  faq,
  services,
} from '#lib/data/site.js';

const orgId = `${SITE_URL}#organization`;
const founderId = `${SITE_URL}#founder`;
const siteId = `${SITE_URL}#website`;

/** schema.org graph for the home page: organisation, founder, services, portfolio and FAQ. */
export function homeJsonLd(): Record<string, unknown> {
  const knowsAbout = expertise.flatMap((g) => g.items);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        'name': company.name,
        'foundingDate': String(company.foundingYear),
        'url': SITE_URL,
        'logo': `${SITE_URL}icon-512.png`,
        'image': `${SITE_URL}og-image.png`,
        'description': company.description,
        'slogan': company.tagline,
        'areaServed': company.areaServed,
        'founder': { '@id': founderId },
        'knowsAbout': knowsAbout,
        'sameAs': [company.github],
        ...(CONTACT_EMAIL
          ? {
              email: CONTACT_EMAIL,
              contactPoint: {
                '@type': 'ContactPoint',
                'contactType': 'sales',
                'email': CONTACT_EMAIL,
              },
            }
          : {}),
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'Software development services',
          'itemListElement': services.map((s) => ({
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': s.title,
              'description': s.summary,
              'provider': { '@id': orgId },
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': founderId,
        'name': company.founder.name,
        'jobTitle': 'Founder, software engineer',
        'worksFor': { '@id': orgId },
        'knowsAbout': knowsAbout,
        'sameAs': [company.founder.github, company.founder.npm],
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        'url': SITE_URL,
        'name': company.name,
        'inLanguage': 'en',
        'publisher': { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}#webpage`,
        'url': SITE_URL,
        'name': `${company.name} — software development studio`,
        'description': company.shortDescription,
        'isPartOf': { '@id': siteId },
        'about': { '@id': orgId },
        'inLanguage': 'en',
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}#open-source`,
        'name': 'Open-source projects',
        'itemListElement': allProjects.map((p, i) => ({
          '@type': 'ListItem',
          'position': i + 1,
          'item': {
            '@type': 'SoftwareSourceCode',
            'name': p.name,
            'description': p.description,
            'codeRepository': p.repo,
            ...(p.homepage ? { url: p.homepage } : {}),
            ...(p.language ? { programmingLanguage: p.language } : {}),
            'author': { '@id': founderId },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        'mainEntity': faq.map((f) => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
        })),
      },
    ],
  };
}

/** Serialises JSON-LD for an inline <script>, escaping `<` so content can never close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', String.raw`\u003c`);
}
