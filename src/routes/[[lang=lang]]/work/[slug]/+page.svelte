<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import SiteFooter from '#lib/components/SiteFooter.svelte';
  import SiteHeader from '#lib/components/SiteHeader.svelte';
  import { featured, usedBy } from '#lib/data/projects.js';
  import { company } from '#lib/data/site.js';
  import { t } from '#lib/i18n/index.js';
  import { formatCompact } from '#lib/i18n/locales.js';
  import { projectJsonLd, projectRest } from '#lib/seo.js';
  import { href } from '#lib/urls.js';

  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const p = $derived(data.project);
  const m = $derived(t(locale));
  const pm = $derived(m.projects[p.id]);
  const rest = $derived(projectRest(p));
  const dependents = $derived(usedBy.filter((d) => d.via === p.npm));
  const others = $derived(featured.filter((o) => o.id !== p.id));
  const crumbs = $derived([
    { name: m.ui.home, href: href(locale) },
    { name: m.ui.nav.work, href: `${href(locale)}#work` },
    { name: p.name, href: href(locale, rest) },
  ]);
</script>

<SeoHead
  {locale}
  {rest}
  title="{p.name} — {m.project.titleSuffix} · {company.name}"
  description={pm.description}
  jsonLd={projectJsonLd(locale, p)}
/>

<SiteHeader {locale} {rest} />

<main id="main" class="container project">
  <Breadcrumbs label={m.ui.breadcrumbs} items={crumbs} />

  <header class="head">
    <h1>{p.name}</h1>
    {#if pm.highlight}
      <p class="highlight mono">{pm.highlight}</p>
    {/if}
    <p class="lead">{pm.description}</p>
    <ul class="tags" aria-label={m.ui.stack}>
      {#each p.stack as tag (tag)}
        <li>{tag}</li>
      {/each}
    </ul>
  </header>

  <div class="grid">
    <section aria-labelledby="links-title">
      <h2 id="links-title" class="label mono">{m.project.linksTitle}</h2>
      <ul class="links">
        <li><a href={p.repo} rel="noopener">{m.ui.source} — GitHub</a></li>
        {#if p.homepage}
          <li><a href={p.homepage} rel="noopener">{m.ui.website}</a></li>
        {/if}
        {#if p.npm}
          <li>
            <a href="https://www.npmjs.com/package/{p.npm}" rel="noopener">
              npm — {p.npm}
            </a>
          </li>
        {/if}
      </ul>
    </section>

    {#if dependents.length > 0}
      <section aria-labelledby="used-title">
        <h2 id="used-title" class="label mono">{m.project.usedByTitle}</h2>
        <ul class="links">
          {#each dependents as d (d.name)}
            <li>
              <a href={d.url} rel="noopener">{d.name}</a>
              <span class="muted mono">
                {m.project.usedByLine(
                  d.package,
                  formatCompact(locale, d.downloads),
                )}
              </span>
            </li>
          {/each}
        </ul>
      </section>
    {/if}
  </div>

  <section class="cta" aria-labelledby="cta-title">
    <h2 id="cta-title">{m.project.ctaTitle}</h2>
    <p>{m.project.ctaText}</p>
    <p>
      <a class="button" href="{href(locale)}#contact">{m.project.ctaButton}</a>
    </p>
  </section>

  <nav class="others" aria-labelledby="others-title">
    <h2 id="others-title" class="label mono">{m.project.otherProjects}</h2>
    <ul>
      {#each others as o (o.id)}
        <li><a href={href(locale, projectRest(o))}>{o.name}</a></li>
      {/each}
    </ul>
  </nav>
</main>

<SiteFooter {locale} />

<style>
  .project {
    display: grid;
    gap: clamp(2.5rem, 6vw, 4rem);
    padding-block: 2rem clamp(4rem, 10vw, 6rem);
  }

  .head {
    display: grid;
    gap: 1.25rem;
    max-width: 48rem;
  }

  h1 {
    font-size: clamp(2.5rem, 7vw, 4.5rem);
    letter-spacing: -0.045em;
    line-height: 1;
  }

  .highlight {
    color: var(--accent);
    font-size: 0.8125rem;
  }

  .lead {
    font-size: clamp(1.125rem, 2vw, 1.3125rem);
    color: var(--ink-2);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
  }

  .tags li {
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 0.875rem;
    color: var(--ink-2);
    background: var(--surface);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
    gap: 2rem;
  }

  .label {
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1rem;
  }

  .links {
    display: grid;
    gap: 0.75rem;
    list-style: none;
    padding: 0;
  }

  .links li {
    display: grid;
    gap: 0.125rem;
  }

  .muted {
    color: var(--muted);
    font-size: 0.8125rem;
  }

  .cta {
    display: grid;
    gap: 1rem;
    padding: clamp(1.5rem, 4vw, 2.5rem);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
  }

  .cta h2 {
    font-size: clamp(1.5rem, 3.5vw, 2.25rem);
    letter-spacing: -0.03em;
  }

  .cta p {
    color: var(--ink-2);
  }

  .others ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    list-style: none;
    padding: 0;
  }
</style>
