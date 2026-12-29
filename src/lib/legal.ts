/** Shared data for the legal notice and privacy pages (HTML, Markdown and JSON-LD). */
import { legalEntity } from '#lib/data/site.js';
import { t, tLegal } from '#lib/i18n/index.js';
import type { Locale } from '#lib/i18n/locales.js';
import { reverse } from '#lib/reveal.js';
import { absUrl } from '#lib/urls.js';

export const legalPages = ['legal', 'privacy'] as const;
export type LegalPage = (typeof legalPages)[number];

export const legalRest = (page: LegalPage): `${LegalPage}/` => `${page}/`;

export const legalTitle = (locale: Locale, page: LegalPage): string =>
  page === 'legal' ? tLegal(locale).notice.title : tLegal(locale).privacy.title;

export const legalDescription = (locale: Locale, page: LegalPage): string =>
  page === 'legal'
    ? tLegal(locale).notice.description
    : tLegal(locale).privacy.description;

/** Plain values of the reversed personal fields in `legalEntity`. */
export function legalDetails(): {
  owner: string;
  street: string;
  postalCode: string;
  city: string;
  nip: string;
  vatEu: string;
  eDelivery: string | undefined;
} {
  const e = legalEntity;
  return {
    owner: reverse(e.owner),
    street: reverse(e.address.street),
    postalCode: reverse(e.address.postalCode),
    city: reverse(e.address.city),
    nip: reverse(e.nip),
    vatEu: reverse(e.vatEu),
    eDelivery: e.eDelivery ? reverse(e.eDelivery) : undefined,
  };
}

/** Postal address on one line, with the country name in the page language. */
export function postalAddress(locale: Locale): string {
  const d = legalDetails();
  const code = legalEntity.address.country;
  const country = new Intl.DisplayNames([locale], { type: 'region' }).of(code);
  return `${d.street}, ${d.postalCode} ${d.city}, ${country ?? code}`;
}

export interface EntityRow {
  label: string;
  value: string;
  /**
   * Personal data: kept out of crawlable output. HTML carries it obfuscated
   * (assembled by static/reveal.js); Markdown, JSON-LD and llms.txt omit it.
   */
  private: boolean;
}

/** Identification rows of the legal notice; contact details are rendered separately. */
export function entityRows(locale: Locale): readonly EntityRow[] {
  const l = tLegal(locale).notice;
  const d = legalDetails();
  return [
    { label: l.labels.provider, value: d.owner, private: true },
    { label: l.labels.form, value: l.formValue, private: false },
    { label: l.labels.address, value: postalAddress(locale), private: true },
    { label: l.labels.nip, value: d.nip, private: true },
    { label: l.labels.vatEu, value: d.vatEu, private: true },
    ...(d.eDelivery
      ? [
          {
            label: l.labels.eDelivery,
            value: d.eDelivery,
            private: true,
          },
        ]
      : []),
  ];
}

export const formatRevised = (locale: Locale): string =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(legalEntity.revised));

export function legalBreadcrumbs(
  locale: Locale,
  page: LegalPage,
): { name: string; url: string }[] {
  return [
    { name: t(locale).ui.home, url: absUrl(locale) },
    { name: legalTitle(locale, page), url: absUrl(locale, legalRest(page)) },
  ];
}
