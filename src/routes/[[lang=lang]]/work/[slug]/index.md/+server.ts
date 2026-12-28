import { error } from '@sveltejs/kit';

import { featured, findFeatured } from '#lib/data/projects.js';
import { prefixedLocales, toLocale } from '#lib/i18n/locales.js';
import { markdownResponse, projectMarkdown } from '#lib/server/markdown.js';

import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
  featured.flatMap((p) =>
    [undefined, ...prefixedLocales].map((lang) =>
      lang ? { lang, slug: p.id } : { slug: p.id },
    ),
  );

export const GET: RequestHandler = ({ params }) => {
  const project = findFeatured(params.slug);
  if (!project) error(404, 'Not found');
  return markdownResponse(projectMarkdown(toLocale(params.lang), project));
};
