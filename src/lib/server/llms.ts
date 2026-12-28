import {
  DEPENDENT_REPOS,
  featured,
  more,
  usedBy,
  type Project,
} from '#lib/data/projects.js';
import {
  CONTACT_EMAIL,
  SINCE,
  SITE_URL,
  YEARS,
  approach,
  company,
  expertise,
  faq,
  services,
} from '#lib/data/site.js';

const projectLine = (p: Project): string => {
  const links = [`[source](${p.repo})`];
  if (p.homepage) links.push(`[website](${p.homepage})`);
  if (p.npm) links.push(`[npm](https://www.npmjs.com/package/${p.npm})`);
  return `- **${p.name}** (${p.stack.join(', ')}): ${p.description} ${links.join(' · ')}`;
};

const contactLines = (): string[] => [
  ...(CONTACT_EMAIL ? [`- E-mail: ${CONTACT_EMAIL}`] : []),
  `- GitHub (founder): ${company.founder.github}`,
  `- GitHub (organisation): ${company.github}`,
];

/** Short llms.txt: what the site is, and where the facts live. https://llmstxt.org */
export function llmsTxt(): string {
  return [
    `# ${company.name}`,
    '',
    `> ${company.shortDescription}`,
    '',
    `${company.name} is led by ${company.founder.name}, a software engineer working professionally since ${SINCE} (${YEARS}+ years) across several product companies. ${company.workMode}; works with clients worldwide. Focus: solving hard technical problems pragmatically.`,
    '',
    '## Pages',
    '',
    `- [Home: services, expertise, portfolio, FAQ](${SITE_URL})`,
    `- [Full text for LLMs](${SITE_URL}llms-full.txt)`,
    '',
    '## Services',
    '',
    ...services.map(
      (s) => `- [${s.title}](${SITE_URL}#services): ${s.summary}`,
    ),
    '',
    '## Used by',
    '',
    `${DEPENDENT_REPOS} public GitHub repositories depend on ZipTie Soft open source (GitHub dependency graph). Most popular dependents, by monthly npm downloads:`,
    '',
    ...usedBy.map(
      (d) =>
        `- [${d.name}](${d.url}): ${d.package} depends on ${d.via} (~${d.downloads} npm downloads a month)`,
    ),
    '',
    '## Selected open source',
    '',
    ...featured.map(projectLine),
    '',
    '## Contact',
    '',
    ...contactLines(),
    '',
  ].join('\n');
}

/** Everything on the page as Markdown, for answer engines and LLM context. */
export function llmsFullTxt(): string {
  return [
    `# ${company.name} — ${company.tagline}`,
    '',
    `> ${company.description}`,
    '',
    `Canonical URL: ${SITE_URL}`,
    '',
    '## About',
    '',
    `${company.name} is an independent software engineering studio led by ${company.founder.name}, who has built production software since ${SINCE}. That experience spans several product companies of different sizes and every layer of the stack: backend, frontend, data and infrastructure. Clients work directly with the engineer who does the work. ${company.workMode}.`,
    '',
    '## Services',
    '',
    ...services.flatMap((s) => [
      `### ${s.title}`,
      '',
      s.summary,
      '',
      s.points.map((p) => `- ${p}`).join('\n'),
      '',
    ]),
    '## Approach',
    '',
    ...approach.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`),
    '',
    '## Expertise',
    '',
    ...expertise.map((g) => `- **${g.title}:** ${g.items.join(', ')}`),
    '',
    '## Used by',
    '',
    `${DEPENDENT_REPOS} public GitHub repositories depend on ZipTie Soft open source (GitHub dependency graph). Most popular dependents, by monthly npm downloads:`,
    '',
    ...usedBy.map(
      (d) =>
        `- [${d.name}](${d.url}): ${d.package} depends on ${d.via} (~${d.downloads} npm downloads a month)`,
    ),
    '',
    '## Open-source portfolio',
    '',
    ...featured.map(projectLine),
    ...more.map(projectLine),
    '',
    '## FAQ',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Contact',
    '',
    ...contactLines(),
    '',
  ].join('\n');
}
