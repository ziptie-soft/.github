/**
 * Markdown twins of every HTML page, for agents that send
 * `Accept: text/markdown`. Prerendered as `<page>/index.md`; Cloudflare
 * rewrites markdown requests for `<page>/` to them (scripts/cloudflare-headers.ts).
 * Built from the same localised data as the HTML, not converted from it.
 */
import {
  DEPENDENT_REPOS,
  featured,
  more,
  usedBy,
  type Project,
} from '#lib/data/projects.js';
import { SINCE, clients, company, contentLicense } from '#lib/data/site.js';
import { t, tLegal } from '#lib/i18n/index.js';
import {
  formatCompact,
  formatNumber,
  locales,
  type Locale,
} from '#lib/i18n/locales.js';
import {
  entityRows,
  formatRevised,
  legalDescription,
  legalRest,
  legalTitle,
  type LegalPage,
} from '#lib/legal.js';
import { projectRest } from '#lib/seo.js';
import { absUrl } from '#lib/urls.js';

/** YAML front matter; JSON strings are valid YAML scalars. */
function frontMatter(
  locale: Locale,
  rest: string,
  title: string,
  description: string,
): string[] {
  return [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `lang: ${locale}`,
    `canonical: ${absUrl(locale, rest)}`,
    'alternates:',
    ...locales.map((l) => `  ${l}: ${absUrl(l, rest)}`),
    `license: ${contentLicense.url}`,
    '---',
    '',
  ];
}

function footer(locale: Locale): string[] {
  const m = t(locale);
  const l = tLegal(locale).links;
  return [
    '---',
    '',
    `${m.ui.contentLicense} [${contentLicense.name}](${contentLicense.url}). ${m.ui.trademarks}`,
    '',
    `[${l.notice}](${absUrl(locale, legalRest('legal'))}) · [${l.privacy}](${absUrl(locale, legalRest('privacy'))})`,
    '',
  ];
}

const projectLinks = (locale: Locale, p: Project): string => {
  const m = t(locale);
  const links = [`[${m.ui.source}](${p.repo})`];
  if (p.homepage) links.push(`[${m.ui.website}](${p.homepage})`);
  if (p.npm) links.push(`[npm](https://www.npmjs.com/package/${p.npm})`);
  return links.join(' · ');
};

const contactLines = (locale: Locale): string[] => {
  const m = t(locale);
  return [
    `- [${m.contact.email}](${absUrl(locale)}#contact)`,
    `- [${m.contact.github}](${company.founder.github})`,
    `- [${m.contact.org}](${company.github})`,
  ];
};

/** Home page as Markdown. */
export function homeMarkdown(locale: Locale): string {
  const m = t(locale);
  const h = m.hero;
  return [
    ...frontMatter(locale, '', m.meta.title, m.meta.description),
    `# ${h.titleBefore}${h.titleEm}${h.titleAfter}`.replaceAll(/\s+/g, ' '),
    '',
    h.lead,
    '',
    `- **${SINCE}**: ${h.facts.since}`,
    `- **${h.facts.downloadsValue}**: ${h.facts.downloads}`,
    `- **${formatNumber(locale, DEPENDENT_REPOS)}+**: ${h.facts.dependents}`,
    `- **${featured.length + more.length}+**: ${h.facts.projects}`,
    '',
    `## ${h.usedByLabel}`,
    '',
    ...usedBy.map(
      (d) =>
        `- [${d.name}](${d.url}): ${h.usedByTitle(d.package, d.via, formatCompact(locale, d.downloads))}`,
    ),
    '',
    `## ${m.clients.label}`,
    '',
    clients.map((c) => c.name).join(', '),
    '',
    `## ${m.services.title}`,
    '',
    ...(m.services.lead ? [m.services.lead, ''] : []),
    ...m.services.items.flatMap((s) => [
      `### ${s.title}`,
      '',
      s.summary,
      '',
      ...s.points.map((p) => `- ${p}`),
      '',
    ]),
    `## ${m.approach.title}`,
    '',
    ...(m.approach.lead ? [m.approach.lead, ''] : []),
    ...m.approach.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}`),
    '',
    `## ${m.expertise.title}`,
    '',
    ...(m.expertise.lead ? [m.expertise.lead, ''] : []),
    ...m.expertise.groups.map((g) => `- **${g.title}:** ${g.items.join(', ')}`),
    '',
    `## ${m.work.title}`,
    '',
    ...(m.work.lead ? [m.work.lead, ''] : []),
    ...featured.flatMap((p) => [
      `### [${p.name}](${absUrl(locale, projectRest(p))})`,
      '',
      ...(m.projects[p.id].highlight
        ? [`*${m.projects[p.id].highlight}*`, '']
        : []),
      m.projects[p.id].description,
      '',
      `${p.stack.join(' · ')} — ${projectLinks(locale, p)}`,
      '',
    ]),
    `### ${m.work.more}`,
    '',
    ...more.map(
      (p) =>
        `- **[${p.name}](${p.repo})** (${p.stack.join(', ')}): ${m.projects[p.id].description}`,
    ),
    '',
    `## ${m.about.title}`,
    '',
    ...m.about.paragraphs.flatMap((p) => [p, '']),
    ...m.about.principles.map((p) => `- **${p.title}** ${p.text}`),
    '',
    `## ${m.faq.title}`,
    '',
    ...m.faq.items.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `## ${m.contact.title}`,
    '',
    ...(m.contact.lead ? [m.contact.lead, ''] : []),
    ...contactLines(locale),
    '',
    ...footer(locale),
  ].join('\n');
}

/** Project page as Markdown. */
export function projectMarkdown(locale: Locale, p: Project): string {
  const m = t(locale);
  const pm = m.projects[p.id];
  const home = absUrl(locale);
  const dependents = usedBy.filter((d) => d.via === p.npm);
  return [
    ...frontMatter(
      locale,
      projectRest(p),
      `${p.name} — ${m.project.titleSuffix} · ${company.name}`,
      pm.description,
    ),
    `[${m.ui.home}](${home}) / [${m.ui.nav.work}](${home}#work) / ${p.name}`,
    '',
    `# ${p.name}`,
    '',
    ...(pm.highlight ? [`*${pm.highlight}*`, ''] : []),
    pm.description,
    '',
    `${m.ui.stack}: ${p.stack.join(', ')}`,
    '',
    `## ${m.project.linksTitle}`,
    '',
    `- [${m.ui.source} — GitHub](${p.repo})`,
    ...(p.homepage ? [`- [${m.ui.website}](${p.homepage})`] : []),
    ...(p.npm
      ? [`- [npm — ${p.npm}](https://www.npmjs.com/package/${p.npm})`]
      : []),
    '',
    ...(dependents.length > 0
      ? [
          `## ${m.project.usedByTitle}`,
          '',
          ...dependents.map(
            (d) =>
              `- [${d.name}](${d.url}): ${m.project.usedByLine(d.package, formatCompact(locale, d.downloads))}`,
          ),
          '',
        ]
      : []),
    `## ${m.project.ctaTitle}`,
    '',
    m.project.ctaText,
    '',
    `[${m.project.ctaButton}](${home}#contact)`,
    '',
    `## ${m.project.otherProjects}`,
    '',
    ...featured
      .filter((o) => o.id !== p.id)
      .map((o) => `- [${o.name}](${absUrl(locale, projectRest(o))})`),
    '',
    ...footer(locale),
  ].join('\n');
}

/** Legal notice or privacy page as Markdown (the e-mail stays on the HTML page). */
export function legalMarkdown(locale: Locale, page: LegalPage): string {
  const m = t(locale);
  const l = tLegal(locale);
  const title = legalTitle(locale, page);
  const home = absUrl(locale);
  const email = `[${m.contact.email}](${absUrl(locale, legalRest(page))})`;
  const intro =
    page === 'legal'
      ? [
          ...entityRows(locale).map(
            (r) => `- **${r.label}:** ${r.private ? l.onPage : r.value}`,
          ),
          `- **${l.notice.labels.contact}:** ${email} · [${m.contact.org}](${company.github})`,
        ]
      : [
          `## ${l.privacy.controllerTitle}`,
          '',
          l.privacy.controllerText,
          '',
          `${company.name}: [${l.links.notice}](${absUrl(locale, legalRest('legal'))}) (${l.onPage}). ${email}`,
        ];
  const sections = page === 'legal' ? l.notice.sections : l.privacy.sections;
  return [
    ...frontMatter(
      locale,
      legalRest(page),
      `${title} · ${company.name}`,
      legalDescription(locale, page),
    ),
    `[${m.ui.home}](${home}) / ${title}`,
    '',
    `# ${title}`,
    '',
    `${l.revised}: ${formatRevised(locale)}`,
    '',
    ...intro,
    '',
    ...sections.flatMap((s) =>
      [`## ${s.title}`, ''].concat(s.body.flatMap((b) => [b, ''])),
    ),
    ...footer(locale),
  ].join('\n');
}

export const markdownResponse = (body: string): Response =>
  new Response(body, {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
