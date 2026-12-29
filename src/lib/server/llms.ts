import {
  DEPENDENT_REPOS,
  featured,
  more,
  usedBy,
  type Project,
} from '#lib/data/projects.js';
import {
  SINCE,
  SITE_URL,
  YEARS,
  clients,
  company,
  contentLicense,
} from '#lib/data/site.js';
import { t } from '#lib/i18n/index.js';
import {
  formatCompact,
  localeInfo,
  locales,
  type Locale,
} from '#lib/i18n/locales.js';
import { projectRest } from '#lib/seo.js';
import { absUrl } from '#lib/urls.js';

/** LLM-facing files are written in English, the site's primary language. */
const locale: Locale = 'en';
const m = t(locale);

const projectLine = (p: Project): string => {
  const links = [`[source](${p.repo})`];
  if (featured.includes(p))
    links.unshift(`[page](${absUrl(locale, projectRest(p))})`);
  if (p.homepage) links.push(`[website](${p.homepage})`);
  if (p.npm) links.push(`[npm](https://www.npmjs.com/package/${p.npm})`);
  return `- **${p.name}** (${p.stack.join(', ')}): ${m.projects[p.id].description} ${links.join(' · ')}`;
};

const usedByLines = (): string[] => [
  `${DEPENDENT_REPOS.toLocaleString('en')}+ public GitHub repositories depend on ${company.name} open source (GitHub dependency graph). Most popular dependents, by monthly npm downloads:`,
  '',
  ...usedBy.map(
    (d) =>
      `- [${d.name}](${d.url}): ${d.package} depends on ${d.via} (~${formatCompact(locale, d.downloads)} npm downloads a month)`,
  ),
];

const clientsLine = (): string =>
  `Companies the founder has delivered software for: ${clients.map((c) => c.name).join(', ')}.`;

const languageLines = (): string[] =>
  locales.map((l) => `- [${localeInfo[l].name}](${absUrl(l)})`);

const licenseLine = (): string =>
  `Content license: [${contentLicense.name}](${contentLicense.url}) — reuse and quote with attribution to ${company.name} (${SITE_URL}). Logos and trademarks are excluded.`;

const contactLines = (): string[] => [
  `- E-mail: shown in the contact section of ${SITE_URL}#contact (not published in plain text)`,
  `- GitHub (founder): ${company.founder.github}`,
  `- GitHub (organisation): ${company.github}`,
  `- Legal notice (business details, VAT ID): ${SITE_URL}legal/`,
  `- Privacy notice: ${SITE_URL}privacy/`,
];

/** Short llms.txt: what the site is, and where the facts live. https://llmstxt.org */
export function llmsTxt(): string {
  return [
    `# ${company.name}`,
    '',
    `> ${m.meta.description}`,
    '',
    `${company.name} is led by ${company.founder.name}, a software engineer working professionally since ${SINCE} (${YEARS}+ years) across several product companies. ${m.company.workMode}; works with clients worldwide. Focus: solving hard technical problems pragmatically, from code to cost-efficient production infrastructure. ${clientsLine()}`,
    '',
    '## Pages',
    '',
    `- [Home: services, expertise, portfolio, FAQ](${SITE_URL})`,
    `- [Full text for LLMs](${SITE_URL}llms-full.txt)`,
    `- [Sitemap](${SITE_URL}sitemap.xml)`,
    ...featured.map(
      (p) =>
        `- [${p.name}](${absUrl(locale, projectRest(p))}): ${m.projects[p.id].description}`,
    ),
    '',
    '## Languages',
    '',
    ...languageLines(),
    '',
    '## Services',
    '',
    ...m.services.items.map(
      (s) => `- [${s.title}](${SITE_URL}#services): ${s.summary}`,
    ),
    '',
    '## Used by',
    '',
    ...usedByLines(),
    '',
    '## Selected open source',
    '',
    ...featured.map(projectLine),
    '',
    '## Contact',
    '',
    ...contactLines(),
    '',
    '## License',
    '',
    licenseLine(),
    '',
  ].join('\n');
}

/** Everything on the site as Markdown, for answer engines and LLM context. */
export function llmsFullTxt(): string {
  return [
    `# ${company.name} — ${m.company.tagline}`,
    '',
    `> ${m.company.description}`,
    '',
    `Canonical URL: ${SITE_URL}`,
    '',
    '## About',
    '',
    ...m.about.paragraphs.flatMap((p) => [p, '']),
    clientsLine(),
    '',
    '## Services',
    '',
    ...m.services.items.flatMap((s) => [
      `### ${s.title}`,
      '',
      s.summary,
      '',
      s.points.map((p) => `- ${p}`).join('\n'),
      '',
    ]),
    '## Approach',
    '',
    ...m.approach.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}`),
    '',
    '## Expertise',
    '',
    ...m.expertise.groups.map((g) => `- **${g.title}:** ${g.items.join(', ')}`),
    '',
    '## Used by',
    '',
    ...usedByLines(),
    '',
    '## Open-source portfolio',
    '',
    ...featured.map(projectLine),
    ...more.map(projectLine),
    '',
    '## FAQ',
    '',
    ...m.faq.items.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Languages',
    '',
    ...languageLines(),
    '',
    '## Contact',
    '',
    ...contactLines(),
    '',
    '## License',
    '',
    licenseLine(),
    '',
  ].join('\n');
}
