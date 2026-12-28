import { error } from '@sveltejs/kit';

import { featured, findFeatured } from '#lib/data/projects.js';
import { prefixedLocales, toLocale } from '#lib/i18n/locales.js';

import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
  featured.flatMap((p) =>
    [undefined, ...prefixedLocales].map((lang) =>
      lang ? { lang, slug: p.id } : { slug: p.id },
    ),
  );

export const load: PageLoad = ({ params }) => {
  const project = findFeatured(params.slug);
  if (!project) error(404, 'Not found');
  return { locale: toLocale(params.lang), project };
};
