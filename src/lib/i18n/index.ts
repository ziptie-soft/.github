import { de } from './de.js';
import { en } from './en.js';
import { es } from './es.js';
import { fr } from './fr.js';
import type { Locale } from './locales.js';
import type { Messages } from './types.js';

export * from './locales.js';
export type * from './types.js';

const messages: Record<Locale, Messages> = { en, es, de, fr };

export const t = (locale: Locale): Messages => messages[locale];
