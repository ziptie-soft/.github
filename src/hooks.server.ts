import type { Handle } from '@sveltejs/kit/hooks';

import { toLocale } from '#lib/i18n/locales.js';

/** Sets <html lang> from the `[[lang]]` route param; English for every other route. */
export const handle: Handle = ({ event, resolve }) => {
  const lang = toLocale(event.params['lang']);
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', lang),
  });
};
