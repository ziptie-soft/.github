import { defineParams } from '@sveltejs/kit/params';

import { isPrefixedLocale, type PrefixedLocale } from '#lib/i18n/locales.js';

export const params = defineParams({
  /** Non-default locales get a URL prefix (/es/, /de/, /fr/, /pl/); English lives at the root. */
  lang: (param: string): PrefixedLocale | undefined =>
    isPrefixedLocale(param) ? param : undefined,
});
