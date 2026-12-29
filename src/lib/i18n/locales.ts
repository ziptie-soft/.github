/** Supported locales. English is the default and lives at the site root; the others under /<locale>/. */
export const locales = ['en', 'es', 'de', 'fr', 'pl'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale = 'en' satisfies Locale;

export const localeInfo: Record<
  Locale,
  { name: string; english: string; ogLocale: string }
> = {
  en: { name: 'English', english: 'English', ogLocale: 'en_US' },
  es: { name: 'Español', english: 'Spanish', ogLocale: 'es_ES' },
  de: { name: 'Deutsch', english: 'German', ogLocale: 'de_DE' },
  fr: { name: 'Français', english: 'French', ogLocale: 'fr_FR' },
  pl: { name: 'Polski', english: 'Polish', ogLocale: 'pl_PL' },
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value);

/** Locales served under a /<locale>/ URL prefix. */
export type PrefixedLocale = Exclude<Locale, typeof defaultLocale>;
export const prefixedLocales = locales.filter(
  (l): l is PrefixedLocale => l !== defaultLocale,
);
export const isPrefixedLocale = (value: unknown): value is PrefixedLocale =>
  isLocale(value) && value !== defaultLocale;

/** Value of the optional `[[lang]]` route param for a locale. */
export const langParam = (locale: Locale): PrefixedLocale | undefined =>
  locale === defaultLocale ? undefined : locale;

/** Locale from the optional `[[lang]]` route param (absent = default locale). */
export const toLocale = (param: string | undefined): Locale =>
  isLocale(param) ? param : defaultLocale;

/**
 * Site-relative path for a locale, without the deployment base path.
 * `rest` is a path below the locale root without a leading slash, e.g. `work/memoru/`.
 */
export const localePath = (locale: Locale, rest = ''): string =>
  `${locale === defaultLocale ? '/' : `/${locale}/`}${rest}`;

/** Number formatting per locale (e.g. 390,000 / 390.000 / 390 000). */
export const formatNumber = (locale: Locale, n: number): string =>
  new Intl.NumberFormat(locale).format(n);

/** Compact number formatting per locale (e.g. 2.1M / 2,1 Mio.). */
export const formatCompact = (locale: Locale, n: number): string =>
  new Intl.NumberFormat(locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(n);
