<script lang="ts">
  import ClientsCarousel from '#lib/components/ClientsCarousel.svelte';
  import SeoHead from '#lib/components/SeoHead.svelte';
  import SiteFooter from '#lib/components/SiteFooter.svelte';
  import SiteHeader from '#lib/components/SiteHeader.svelte';
  import {
    DEPENDENT_REPOS,
    featured,
    more,
    usedBy,
  } from '#lib/data/projects.js';
  import { asset } from '$app/paths';
  import { SINCE, clients, company, contactEmail } from '#lib/data/site.js';
  import { t } from '#lib/i18n/index.js';
  import { formatCompact, formatNumber } from '#lib/i18n/locales.js';
  import { homeJsonLd, projectRest } from '#lib/seo.js';
  import { href } from '#lib/urls.js';

  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const m = $derived(t(locale));

  const facts = $derived([
    { value: String(SINCE), label: m.hero.facts.since },
    { value: m.hero.facts.downloadsValue, label: m.hero.facts.downloads },
    {
      value: `${formatNumber(locale, DEPENDENT_REPOS)}+`,
      label: m.hero.facts.dependents,
    },
    {
      value: `${featured.length + more.length}+`,
      label: m.hero.facts.projects,
    },
  ]);

  const n = (i: number): string => String(i).padStart(2, '0');
  const reverse = (v: string): string => [...v].toReversed().join('');
  // Split so the literal can't close this <script> block.
  const scriptEnd = ['</', 'script>'].join('');
  const emailScript = `<script src="${asset('contact-email.js')}" defer>${scriptEnd}`;
</script>

<SeoHead
  {locale}
  title={m.meta.title}
  description={m.meta.description}
  jsonLd={homeJsonLd(locale)}
/>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static same-origin script tag -->
  {@html emailScript}
</svelte:head>

<SiteHeader {locale} onHome />

<main id="main">
  <!-- Hero -->
  <section id="top" class="hero container" aria-labelledby="hero-title">
    <p class="eyebrow mono">{m.hero.eyebrow}</p>
    <h1 id="hero-title">
      {m.hero.titleBefore}<em>{m.hero.titleEm}</em>{m.hero.titleAfter}
    </h1>
    <p class="lead">{m.hero.lead}</p>
    <div class="actions">
      <a class="button" href="#contact">{m.hero.ctaPrimary}</a>
      <a class="button ghost" href="#work">{m.hero.ctaSecondary}</a>
    </div>

    <dl class="facts">
      {#each facts as f (f.label)}
        <div>
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      {/each}
    </dl>

    <div class="used-by">
      <p class="used-by-label mono">{m.hero.usedByLabel}</p>
      <ul>
        {#each usedBy as d (d.name)}
          <li>
            <a
              href={d.url}
              rel="noopener"
              title={m.hero.usedByTitle(
                d.package,
                d.via,
                formatCompact(locale, d.downloads),
              )}
            >
              {d.name}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  {#if clients.length > 0}
    <ClientsCarousel label={m.clients.label} pause={m.clients.pause} />
  {/if}

  <!-- Services -->
  <section
    id="services"
    class="section container"
    aria-labelledby="services-title"
  >
    <div class="section-head">
      <p class="index mono">{n(1)} — {m.services.index}</p>
      <h2 id="services-title">{m.services.title}</h2>
      <p class="section-lead">{m.services.lead}</p>
    </div>
    <ul class="services">
      {#each m.services.items as s (s.id)}
        <li class="service">
          <h3>{s.title}</h3>
          <p>{s.summary}</p>
          <ul class="points">
            {#each s.points as point (point)}
              <li>{point}</li>
            {/each}
          </ul>
        </li>
      {/each}
    </ul>
  </section>

  <!-- Approach -->
  <section
    id="approach"
    class="section container"
    aria-labelledby="approach-title"
  >
    <div class="section-head">
      <p class="index mono">{n(2)} — {m.approach.index}</p>
      <h2 id="approach-title">{m.approach.title}</h2>
      <p class="section-lead">{m.approach.lead}</p>
    </div>
    <ol class="steps">
      {#each m.approach.steps as step, i (step.title)}
        <li>
          <span class="step-n mono">{n(i + 1)}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      {/each}
    </ol>
  </section>

  <!-- Expertise -->
  <section
    id="expertise"
    class="section container"
    aria-labelledby="expertise-title"
  >
    <div class="section-head">
      <p class="index mono">{n(3)} — {m.expertise.index}</p>
      <h2 id="expertise-title">{m.expertise.title}</h2>
      <p class="section-lead">{m.expertise.lead}</p>
    </div>
    <dl class="skills">
      {#each m.expertise.groups as group (group.title)}
        <div>
          <dt>{group.title}</dt>
          <dd>
            <ul class="tags">
              {#each group.items as item (item)}
                <li>{item}</li>
              {/each}
            </ul>
          </dd>
        </div>
      {/each}
    </dl>
  </section>

  <!-- Work -->
  <section id="work" class="section container" aria-labelledby="work-title">
    <div class="section-head">
      <p class="index mono">{n(4)} — {m.work.index}</p>
      <h2 id="work-title">{m.work.title}</h2>
      <p class="section-lead">{m.work.lead}</p>
    </div>

    <ul class="cards">
      {#each featured as p (p.id)}
        <li class="card">
          <div class="card-top">
            <h3><a href={href(locale, projectRest(p))}>{p.name}</a></h3>
            {#if m.projects[p.id].highlight}
              <p class="highlight mono">{m.projects[p.id].highlight}</p>
            {/if}
            <p>{m.projects[p.id].description}</p>
          </div>
          <div class="card-bottom">
            <ul class="tags small" aria-label={m.ui.stack}>
              {#each p.stack as tag (tag)}
                <li>{tag}</li>
              {/each}
            </ul>
            <p class="links mono">
              <a href={href(locale, projectRest(p))}>{m.work.details}</a>
              <a href={p.repo} rel="noopener">{m.ui.source}</a>
              {#if p.homepage}
                <a href={p.homepage} rel="noopener">{m.ui.website}</a>
              {/if}
              {#if p.npm}
                <a href="https://www.npmjs.com/package/{p.npm}" rel="noopener">
                  npm
                </a>
              {/if}
            </p>
          </div>
        </li>
      {/each}
    </ul>

    <h3 class="more-title">{m.work.more}</h3>
    <ul class="more">
      {#each more as p (p.id)}
        <li>
          <a href={p.repo} rel="noopener" class="more-name">{p.name}</a>
          <span class="more-desc">{m.projects[p.id].description}</span>
          <span class="more-stack mono">{p.stack.join(' · ')}</span>
        </li>
      {/each}
    </ul>
    <p class="all-link">
      <a href={company.founder.github} rel="noopener">{m.work.allRepos}</a>
    </p>
  </section>

  <!-- About -->
  <section id="about" class="section container" aria-labelledby="about-title">
    <div class="section-head">
      <p class="index mono">{n(5)} — {m.about.index}</p>
      <h2 id="about-title">{m.about.title}</h2>
    </div>
    <div class="about">
      <div class="about-text">
        {#each m.about.paragraphs as para (para)}
          <p>{para}</p>
        {/each}
      </div>
      <ul class="principles">
        {#each m.about.principles as pr (pr.title)}
          <li><strong>{pr.title}</strong> {pr.text}</li>
        {/each}
      </ul>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" class="section container" aria-labelledby="faq-title">
    <div class="section-head">
      <p class="index mono">{n(6)} — {m.faq.index}</p>
      <h2 id="faq-title">{m.faq.title}</h2>
    </div>
    <div class="faq">
      {#each m.faq.items as item (item.q)}
        <details>
          <summary><h3>{item.q}</h3></summary>
          <p>{item.a}</p>
        </details>
      {/each}
    </div>
  </section>

  <!-- Contact -->
  <section
    id="contact"
    class="contact container"
    aria-labelledby="contact-title"
  >
    <p class="index mono">{n(7)} — {m.contact.index}</p>
    <h2 id="contact-title">{m.contact.title}</h2>
    <p class="section-lead">{m.contact.lead}</p>
    <div class="actions">
      <!-- Address assembled by static/contact-email.js; without JS this links to GitHub. -->
      <a
        class="button"
        href={company.founder.github}
        rel="noopener"
        data-email-u={reverse(contactEmail.user)}
        data-email-d={reverse(contactEmail.domain)}
      >
        {m.contact.email}
      </a>
      <a class="button ghost" href={company.founder.github} rel="noopener">
        {m.contact.github}
      </a>
      <a class="button ghost" href={company.github} rel="noopener">
        {m.contact.org}
      </a>
    </div>
  </section>
</main>

<SiteFooter {locale} />

<style>
  /* Hero */
  .hero {
    padding-block: clamp(4rem, 12vw, 8rem) clamp(3rem, 8vw, 5rem);
  }

  .eyebrow {
    color: var(--muted);
    margin-bottom: 1.5rem;
  }

  h1 {
    font-size: clamp(2.5rem, 6.5vw, 4.75rem);
    letter-spacing: -0.04em;
    line-height: 1.02;
    max-width: 18ch;
  }

  h1 em {
    font-style: normal;
    color: var(--accent);
  }

  .lead {
    margin-top: 1.75rem;
    max-width: 40rem;
    font-size: clamp(1.125rem, 1.6vw, 1.3125rem);
    color: var(--ink-2);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 2.25rem;
  }

  .facts {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    margin-top: clamp(3rem, 8vw, 5rem);
    padding-top: 2rem;
    border-top: 1px solid var(--line);
  }

  .facts div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
    gap: 0.25rem;
  }

  .facts dt {
    color: var(--muted);
    font-size: 0.9375rem;
  }

  .facts dd {
    font-size: clamp(1.75rem, 3.5vw, 2.5rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  @media (max-width: 44rem) {
    .facts {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  .used-by {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.75rem 2rem;
    margin-top: 2.5rem;
  }

  .used-by-label {
    color: var(--muted);
  }

  .used-by ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 2rem;
    list-style: none;
    padding: 0;
  }

  .used-by a {
    font-weight: 600;
    font-size: 1.0625rem;
    letter-spacing: -0.01em;
    color: var(--ink-2);
    text-decoration: none;
  }

  .used-by a:hover {
    color: var(--accent);
  }

  /* Sections */
  .section {
    padding-block: clamp(3.5rem, 9vw, 6.5rem);
    background-image: linear-gradient(var(--line), var(--line));
    background-size: calc(100% - 2 * var(--gutter)) 1px;
    background-position: center top;
    background-repeat: no-repeat;
  }

  .section-head {
    max-width: 42rem;
    margin-bottom: clamp(2rem, 5vw, 3.5rem);
  }

  .index {
    color: var(--accent);
    margin-bottom: 0.875rem;
  }

  h2 {
    font-size: clamp(1.875rem, 4vw, 2.75rem);
    letter-spacing: -0.035em;
  }

  .section-lead {
    margin-top: 1rem;
    color: var(--ink-2);
    font-size: 1.125rem;
  }

  ul,
  ol {
    list-style: none;
    padding: 0;
  }

  /* Services */
  .services {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr));
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
  }

  .service {
    background: var(--bg);
    padding: clamp(1.5rem, 3vw, 2.25rem);
  }

  .service h3 {
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
  }

  .service p {
    color: var(--ink-2);
  }

  .points {
    margin-top: 1.25rem;
    display: grid;
    gap: 0.375rem;
    font-size: 0.9375rem;
    color: var(--muted);
  }

  .points li::before {
    content: '—';
    margin-right: 0.5rem;
    color: var(--accent);
  }

  /* Approach */
  .steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    gap: 2rem;
  }

  .steps li {
    border-top: 2px solid var(--ink);
    padding-top: 1.25rem;
  }

  .step-n {
    color: var(--muted);
  }

  .steps h3 {
    font-size: 1.125rem;
    margin: 0.5rem 0 0.625rem;
  }

  .steps p {
    color: var(--ink-2);
    font-size: 0.9875rem;
  }

  /* Expertise */
  .skills {
    display: grid;
  }

  .skills > div {
    display: grid;
    grid-template-columns: 14rem 1fr;
    gap: 1.5rem;
    padding-block: 1.25rem;
    border-bottom: 1px solid var(--line);
  }

  .skills > div:first-child {
    border-top: 1px solid var(--line);
  }

  .skills dt {
    font-weight: 600;
  }

  @media (max-width: 44rem) {
    .skills > div {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tags li {
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 0.9375rem;
    color: var(--ink-2);
    background: var(--surface);
  }

  .tags.small li {
    font-size: 0.8125rem;
    padding: 0.125rem 0.625rem;
  }

  /* Work */
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr));
    gap: 1rem;
  }

  .card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.5rem;
    padding: 1.5rem;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    transition: border-color 0.15s ease;
  }

  .card:hover {
    border-color: var(--ink-2);
  }

  .card h3 {
    font-size: 1.1875rem;
    margin-bottom: 0.5rem;
  }

  .card h3 a {
    text-decoration: none;
  }

  .card h3 a:hover {
    color: var(--accent);
  }

  .card p {
    color: var(--ink-2);
    font-size: 0.9375rem;
  }

  .card .highlight {
    font-size: 0.75rem;
    color: var(--accent);
    margin-bottom: 0.5rem;
  }

  .card-bottom {
    display: grid;
    gap: 1rem;
  }

  .links {
    display: flex;
    gap: 1rem;
  }

  .links a {
    color: var(--muted);
  }

  .links a:hover {
    color: var(--ink);
  }

  .more-title {
    font-size: 1.125rem;
    margin: clamp(2.5rem, 6vw, 4rem) 0 1rem;
  }

  .more li {
    display: grid;
    grid-template-columns: 13rem 1fr auto;
    gap: 1.5rem;
    align-items: baseline;
    padding-block: 0.875rem;
    border-bottom: 1px solid var(--line);
  }

  .more li:first-child {
    border-top: 1px solid var(--line);
  }

  .more-name {
    font-weight: 600;
    text-decoration: none;
  }

  .more-name:hover {
    color: var(--accent);
  }

  .more-desc {
    color: var(--ink-2);
    font-size: 0.9375rem;
  }

  .more-stack {
    color: var(--muted);
    white-space: nowrap;
  }

  @media (max-width: 52rem) {
    .more li {
      grid-template-columns: 1fr;
      gap: 0.25rem;
    }
  }

  .all-link {
    margin-top: 1.5rem;
  }

  /* About */
  .about {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: clamp(2rem, 6vw, 5rem);
  }

  .about-text {
    display: grid;
    gap: 1.25rem;
    color: var(--ink-2);
    font-size: 1.125rem;
  }

  .principles {
    display: grid;
    gap: 1rem;
    align-content: start;
  }

  .principles li {
    padding: 1rem 1.25rem;
    border-left: 2px solid var(--accent);
    background: var(--surface);
    border-radius: 0 var(--radius) var(--radius) 0;
    color: var(--ink-2);
  }

  .principles strong {
    color: var(--ink);
  }

  @media (max-width: 52rem) {
    .about {
      grid-template-columns: 1fr;
    }
  }

  /* FAQ */
  .faq {
    max-width: 48rem;
    border-top: 1px solid var(--line);
  }

  details {
    border-bottom: 1px solid var(--line);
  }

  summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-block: 1.25rem;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: '+';
    font-family: var(--font-mono);
    font-size: 1.25rem;
    color: var(--muted);
    transition: transform 0.2s ease;
  }

  details[open] summary::after {
    transform: rotate(45deg);
  }

  summary h3 {
    font-size: 1.0625rem;
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  details p {
    padding-bottom: 1.5rem;
    color: var(--ink-2);
    max-width: 42rem;
  }

  /* Contact */
  .contact {
    padding-block: clamp(4rem, 10vw, 7rem);
    background-image: linear-gradient(var(--line), var(--line));
    background-size: calc(100% - 2 * var(--gutter)) 1px;
    background-position: center top;
    background-repeat: no-repeat;
  }

  .contact h2 {
    font-size: clamp(2.25rem, 5.5vw, 3.75rem);
    letter-spacing: -0.04em;
    max-width: 16ch;
  }

  .contact .section-lead {
    max-width: 36rem;
  }
</style>
