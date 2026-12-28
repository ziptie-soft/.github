<script lang="ts">
  import { resolve } from '$app/paths';
  import Logo from '#lib/components/Logo.svelte';
  import {
    DEPENDENT_REPOS,
    featured,
    more,
    usedBy,
  } from '#lib/data/projects.js';
  import {
    CONTACT_EMAIL,
    SINCE,
    SITE_URL,
    YEARS,
    approach,
    companies,
    company,
    expertise,
    faq,
    services,
  } from '#lib/data/site.js';
  import { homeJsonLd, serializeJsonLd } from '#lib/seo.js';

  const title = `${company.name} — software development studio`;
  const description = company.shortDescription;
  const ogImage = `${SITE_URL}og-image.png`;
  const jsonLd =
    `<script type="application/ld+json">${serializeJsonLd(homeJsonLd())}</` +
    'script>';

  const nav = [
    { href: '#services', label: 'Services' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#work', label: 'Work' },
    { href: '#about', label: 'About' },
    { href: '#faq', label: 'FAQ' },
  ];

  const facts = [
    { value: String(SINCE), label: 'Building software since' },
    { value: 'Millions', label: 'npm downloads every month' },
    { value: DEPENDENT_REPOS, label: 'GitHub repos depend on our code' },
    {
      value: `${featured.length + more.length}+`,
      label: 'Open-source projects',
    },
  ];

  const year = new Date().getFullYear();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={SITE_URL} />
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

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={company.name} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:image" content={ogImage} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="{company.name} — {company.tagline}" />
  <meta property="og:locale" content="en_US" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={ogImage} />

  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, escaped JSON-LD built at prerender -->
  {@html jsonLd}
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
  <div class="container bar">
    <a class="brand" href="#top" aria-label="{company.name} — back to top">
      <Logo />
      <span>{company.name}</span>
    </a>
    <nav aria-label="Primary">
      <ul>
        {#each nav as item (item.href)}
          <li><a href={item.href}>{item.label}</a></li>
        {/each}
      </ul>
    </nav>
    <a class="button header-cta" href="#contact">Start a project</a>
  </div>
</header>

<main id="main">
  <!-- Hero -->
  <section id="top" class="hero container" aria-labelledby="hero-title">
    <p class="eyebrow mono">Independent software engineering studio</p>
    <h1 id="hero-title">
      Problem solvers who build software that <em>holds together</em>.
    </h1>
    <p class="lead">
      {company.name} designs, builds and rescues backend systems, web
      applications and developer tooling — and runs them on infrastructure tuned
      for cost and performance. More than {YEARS} years of hands-on engineering,
      open-source libraries used by millions, and a habit of finding the
      simplest thing that actually works.
    </p>
    <div class="actions">
      <a class="button" href="#contact">Discuss your project</a>
      <a class="button ghost" href="#work">See the work</a>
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
      <p class="used-by-label mono">Our open source runs inside</p>
      <ul>
        {#each usedBy as d (d.name)}
          <li>
            <a
              href={d.url}
              rel="noopener"
              title="{d.package} depends on {d.via} ({d.downloads} downloads a month)"
            >
              {d.name}
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </section>

  <!-- Services -->
  <section
    id="services"
    class="section container"
    aria-labelledby="services-title"
  >
    <div class="section-head">
      <p class="index mono">01 — Services</p>
      <h2 id="services-title">What we can build for you</h2>
      <p class="section-lead">
        From a single critical service to a complete product — or a hard problem
        nobody on the team has time for.
      </p>
    </div>
    <ul class="services">
      {#each services as s (s.id)}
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
      <p class="index mono">02 — Approach</p>
      <h2 id="approach-title">Problem first, technology second</h2>
      <p class="section-lead">
        Every engagement starts by understanding what has to change for your
        business — then choosing the tools, not the other way round.
      </p>
    </div>
    <ol class="steps">
      {#each approach as step, i (step.title)}
        <li>
          <span class="step-n mono">{String(i + 1).padStart(2, '0')}</span>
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
      <p class="index mono">03 — Expertise</p>
      <h2 id="expertise-title">A broad toolbox, used with judgement</h2>
      <p class="section-lead">
        Deep in the TypeScript and Node.js ecosystem, fluent in Rust, and
        comfortable all the way down to packaging, CI and production monitoring.
      </p>
    </div>
    <dl class="skills">
      {#each expertise as group (group.title)}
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
      <p class="index mono">04 — Selected work</p>
      <h2 id="work-title">Open source, in production</h2>
      <p class="section-lead">
        Public work is the best reference: libraries other companies depend on
        every day, products, and tools built to scratch real itches. Client work
        is shared on request.
      </p>
    </div>

    <ul class="cards">
      {#each featured as p (p.name)}
        <li class="card">
          <div class="card-top">
            <h3><a href={p.repo} rel="noopener">{p.name}</a></h3>
            {#if p.highlight}
              <p class="highlight mono">{p.highlight}</p>
            {/if}
            <p>{p.description}</p>
          </div>
          <div class="card-bottom">
            <ul class="tags small" aria-label="Stack">
              {#each p.stack as t (t)}
                <li>{t}</li>
              {/each}
            </ul>
            <p class="links mono">
              <a href={p.repo} rel="noopener">Source</a>
              {#if p.homepage}
                <a href={p.homepage} rel="noopener">Website</a>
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

    <h3 class="more-title">More open source</h3>
    <ul class="more">
      {#each more as p (p.name)}
        <li>
          <a href={p.repo} rel="noopener" class="more-name">{p.name}</a>
          <span class="more-desc">{p.description}</span>
          <span class="more-stack mono">{p.stack.join(' · ')}</span>
        </li>
      {/each}
    </ul>
    <p class="all-link">
      <a href={company.founder.github} rel="noopener">
        All repositories on GitHub →
      </a>
    </p>
  </section>

  <!-- About -->
  <section id="about" class="section container" aria-labelledby="about-title">
    <div class="section-head">
      <p class="index mono">05 — About</p>
      <h2 id="about-title">Senior engineering, without the overhead</h2>
    </div>
    <div class="about">
      <div class="about-text">
        <p>
          {company.name} is led by Alex, a software engineer who has been
          building production software since {SINCE}. That experience spans
          several product companies of different sizes and every layer of the
          stack — backend, frontend, data and infrastructure.
        </p>
        <p>
          The common thread is solving problems: tracking down the memory leak
          nobody can reproduce, making a slow API fast, turning a fragile
          release process into a boring one, or shipping a new product from an
          empty repository.
        </p>
        <p>
          Working with {company.name} means talking directly to the engineer who
          does the work. No account managers, no hand-offs, and a clear written
          record of every decision.
        </p>
      </div>
      <ul class="principles">
        <li>
          <strong>Pragmatic.</strong> The right amount of engineering for the
          problem.
        </li>
        <li>
          <strong>Transparent.</strong> Small increments, visible progress,
          honest estimates.
        </li>
        <li>
          <strong>Secure by default.</strong> Pinned dependencies, least
          privilege, signed releases.
        </li>
        <li>
          <strong>Built to hand over.</strong> Docs, tests and pipelines your
          team can own.
        </li>
      </ul>
    </div>
    {#if companies.length > 0}
      <div class="companies">
        <p class="index mono">Worked with</p>
        <ul>
          {#each companies as c (c.name)}
            <li>
              {#if c.url}
                <a href={c.url} rel="noopener">{c.name}</a>
              {:else}
                {c.name}
              {/if}
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>

  <!-- FAQ -->
  <section id="faq" class="section container" aria-labelledby="faq-title">
    <div class="section-head">
      <p class="index mono">06 — FAQ</p>
      <h2 id="faq-title">Frequently asked questions</h2>
    </div>
    <div class="faq">
      {#each faq as item (item.q)}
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
    <p class="index mono">07 — Contact</p>
    <h2 id="contact-title">Have a problem worth solving?</h2>
    <p class="section-lead">
      Tell us what you are building or what is getting in the way. You will get
      a reply from an engineer, not a sales pipeline.
    </p>
    <div class="actions">
      {#if CONTACT_EMAIL}
        <a class="button" href="mailto:{CONTACT_EMAIL}">{CONTACT_EMAIL}</a>
      {/if}
      <a
        class="button {CONTACT_EMAIL ? 'ghost' : ''}"
        href={company.founder.github}
        rel="noopener"
      >
        Reach out on GitHub
      </a>
      <a class="button ghost" href={company.github} rel="noopener">
        ZipTie Soft on GitHub
      </a>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div class="container foot">
    <p class="brand small"><Logo size={20} /> <span>{company.name}</span></p>
    <p class="mono">
      ©
      {company.foundingYear === year ? year : `${company.foundingYear}–${year}`}
      {company.name}. {company.workMode}.
    </p>
  </div>
</footer>

<style>
  /* Header */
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

  .header-cta {
    padding: 0.5rem 1rem;
  }

  @media (max-width: 52rem) {
    nav {
      display: none;
    }

    .header-cta {
      margin-left: auto;
    }
  }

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

  .companies {
    margin-top: 3rem;
  }

  .companies ul {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2.5rem;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--ink-2);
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

  /* Footer */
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

  .brand.small {
    font-size: 0.9375rem;
    color: var(--ink-2);
  }
</style>
