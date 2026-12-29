import { prefixedLocales, toLocale } from '#lib/i18n/locales.js';
import { legalMarkdown, markdownResponse } from '#lib/server/markdown.js';

import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => [
  {},
  ...prefixedLocales.map((lang) => ({ lang })),
];

export const GET: RequestHandler = ({ params }) =>
  markdownResponse(legalMarkdown(toLocale(params.lang), 'privacy'));
