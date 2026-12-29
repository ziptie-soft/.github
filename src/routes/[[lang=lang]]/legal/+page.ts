import { prefixedLocales, toLocale } from '#lib/i18n/locales.js';

import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
  prefixedLocales.map((lang) => ({ lang }));

export const load: PageLoad = ({ params }) => ({
  locale: toLocale(params.lang),
});
