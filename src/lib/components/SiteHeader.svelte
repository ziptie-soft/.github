<script lang="ts">
  import Logo from '#lib/components/Logo.svelte';
  import { company } from '#lib/data/site.js';
  import { t } from '#lib/i18n/index.js';
  import { localeInfo, locales, type Locale } from '#lib/i18n/locales.js';
  import { href } from '#lib/urls.js';

  let {
    locale,
    rest = '',
    onHome = false,
  }: {
    locale: Locale;
    /** Current path below the locale root, used by the language switcher. */
    rest?: string;
    /** On the home page section links are plain anchors. */
    onHome?: boolean;
  } = $props();

  const m = $derived(t(locale));
  const home = $derived(onHome ? '' : href(locale));
  const nav = $derived([
    { id: 'services', label: m.ui.nav.services },
    { id: 'expertise', label: m.ui.nav.expertise },
    { id: 'work', label: m.ui.nav.work },
    { id: 'about', label: m.ui.nav.about },
    { id: 'faq', label: m.ui.nav.faq },
  ]);
</script>

<a class="skip-link" href="#main">{m.ui.skipToContent}</a>

<header class="site-header">
  <div class="container bar">
    <a
      class="brand"
      href={onHome ? '#top' : href(locale)}
      aria-label="{company.name} — {m.ui.backToTop}"
    >
      <Logo />
      <span>{company.name}</span>
    </a>
    <nav aria-label={m.ui.primaryNav}>
      <ul>
        {#each nav as item (item.id)}
          <li><a href="{home}#{item.id}">{item.label}</a></li>
        {/each}
      </ul>
    </nav>
    <ul class="langs mono" aria-label={m.ui.language}>
      {#each locales as l (l)}
        <li>
          <a
            href={href(l, rest)}
            hreflang={l}
            lang={l}
            title={localeInfo[l].name}
            aria-current={l === locale ? 'true' : undefined}
          >
            {l}
          </a>
        </li>
      {/each}
    </ul>
    <a class="button header-cta" href="{home}#contact">{m.ui.startProject}</a>
  </div>
</header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--bg) 85%, transparent);
    backdrop-filter: saturate(1.4) blur(12px);
    border-bottom: 1px solid var(--line);
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 2rem;
    height: 4rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    text-decoration: none;
    color: var(--ink);
    white-space: nowrap;
  }

  nav {
    margin-left: auto;
  }

  nav ul {
    display: flex;
    gap: 1.75rem;
    list-style: none;
    padding: 0;
    font-size: 0.9375rem;
  }

  nav a {
    color: var(--ink-2);
    text-decoration: none;
  }

  nav a:hover {
    color: var(--ink);
  }

  .langs {
    display: flex;
    gap: 0.125rem;
    list-style: none;
    padding: 0;
    font-size: 0.75rem;
    text-transform: uppercase;
  }

  .langs a {
    display: inline-block;
    padding: 0.25rem 0.375rem;
    border-radius: 0.375rem;
    color: var(--muted);
    text-decoration: none;
  }

  .langs a:hover {
    color: var(--ink);
  }

  .langs a[aria-current='true'] {
    color: var(--ink);
    background: var(--surface);
    box-shadow: inset 0 0 0 1px var(--line);
  }

  .header-cta {
    padding: 0.5rem 1rem;
    white-space: nowrap;
  }

  @media (max-width: 64rem) {
    nav {
      display: none;
    }

    .langs {
      margin-left: auto;
    }
  }

  @media (max-width: 30rem) {
    .bar {
      gap: 0.75rem;
    }

    .header-cta {
      display: none;
    }
  }
</style>
