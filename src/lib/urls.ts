import { resolve } from '$app/paths';

import { SITE_URL } from '#lib/data/site.js';
import { langParam, localePath, type Locale } from '#lib/i18n/locales.js';

const PROJECT = /^work\/([^/]+)\/$/;

/** Every route ends with a slash (trailingSlash: 'always'). */
const slash = (path: string): string =>
  path.endsWith('/') ? path : `${path}/`;

/**
 * In-site href (with the deployment base path) for a locale page.
 * `rest` is the path below the locale root: '' (home) or `work/<id>/`.
 */
export function href(locale: Locale, rest = ''): string {
  const lang = langParam(locale);
  const params = lang ? { lang } : {};
  if (rest === '') return slash(resolve('/[[lang=lang]]', params));
  if (rest === 'legal/') return slash(resolve('/[[lang=lang]]/legal', params));
  if (rest === 'privacy/') {
    return slash(resolve('/[[lang=lang]]/privacy', params));
  }
  const slug = PROJECT.exec(rest)?.[1];
  if (slug) {
    return slash(resolve('/[[lang=lang]]/work/[slug]', { ...params, slug }));
  }
  throw new Error(`No route for "${rest}"`);
}

/** Absolute canonical URL for a locale page. */
export const absUrl = (locale: Locale, rest = ''): string =>
  SITE_URL + localePath(locale, rest).slice(1);
