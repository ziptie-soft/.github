<script lang="ts">
  import { resolve } from '$app/paths';
  import { SITE_URL, company } from '#lib/data/site.js';
  import {
    defaultLocale,
    localeInfo,
    locales,
    type Locale,
  } from '#lib/i18n/locales.js';
  import { serializeJsonLd } from '#lib/seo.js';
  import { absUrl } from '#lib/urls.js';

  let {
    locale,
    title,
    description,
    rest = '',
    ogType = 'website',
    jsonLd,
  }: {
    locale: Locale;
    title: string;
    description: string;
    /** Path below the locale root, e.g. `work/memoru/`; same for every locale. */
    rest?: string;
    ogType?: string;
    jsonLd: unknown;
  } = $props();

  const canonical = $derived(absUrl(locale, rest));
  const ogImage = `${SITE_URL}og-image.png`;
  const script = $derived(
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</` +
      'script>',
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  {#each locales as l (l)}
    <link rel="alternate" hreflang={l} href={absUrl(l, rest)} />
  {/each}
  <link
    rel="alternate"
    hreflang="x-default"
    href={absUrl(defaultLocale, rest)}
  />
  <meta
    name="robots"
    content="index, follow, max-image-preview:large, max-snippet:-1"
  />
  <meta name="author" content={company.name} />
  <link
    rel="alternate"
    type="text/plain"
    title="LLM summary"
    href={resolve('/llms.txt')}
  />

  <meta property="og:type" content={ogType} />
  <meta property="og:site_name" content={company.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={company.name} />
  <meta property="og:locale" content={localeInfo[locale].ogLocale} />
  {#each locales.filter((l) => l !== locale) as l (l)}
    <meta property="og:locale:alternate" content={localeInfo[l].ogLocale} />
  {/each}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON-LD built at prerender -->
  {@html script}
</svelte:head>
