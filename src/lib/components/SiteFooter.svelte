<script lang="ts">
  import Logo from '#lib/components/Logo.svelte';
  import { company, contentLicense } from '#lib/data/site.js';
  import { t, tLegal } from '#lib/i18n/index.js';
  import type { Locale } from '#lib/i18n/locales.js';
  import { href } from '#lib/urls.js';

  let { locale }: { locale: Locale } = $props();

  const year = new Date().getFullYear();
  const years =
    company.foundingYear === year ? year : `${company.foundingYear}–${year}`;
</script>

<footer class="site-footer">
  <div class="container foot">
    <p class="brand"><Logo size={20} /> <span>{company.name}</span></p>
    <p class="mono">© {years} {company.name}. {t(locale).company.workMode}.</p>
    <p class="legal">
      {t(locale).ui.contentLicense}
      <a href={contentLicense.url} rel="license noopener">
        {contentLicense.name}
      </a>. {t(locale).ui.trademarks}
    </p>
    <ul class="links">
      <li>
        <a href={href(locale, 'legal/')}>{tLegal(locale).links.notice}</a>
      </li>
      <li>
        <a href={href(locale, 'privacy/')}>{tLegal(locale).links.privacy}</a>
      </li>
    </ul>
  </div>
</footer>

<style>
  .site-footer {
    border-top: 1px solid var(--line);
    padding-block: 2rem;
    color: var(--muted);
  }

  .foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .legal {
    flex-basis: 100%;
    font-size: 0.8125rem;
  }

  .legal a,
  .links a {
    color: inherit;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.5rem;
    list-style: none;
    padding: 0;
    font-size: 0.8125rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    font-weight: 600;
    font-size: 0.9375rem;
    color: var(--ink-2);
  }
</style>
