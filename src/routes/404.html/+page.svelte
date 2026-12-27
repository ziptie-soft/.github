<script lang="ts">
  import { resolve } from '$app/paths';
  import Logo from '#lib/components/Logo.svelte';
  import { company } from '#lib/data/site.js';
</script>

<svelte:head>
  <title>Page not found — {company.name}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main class="container error">
  <a class="brand" href={resolve('/')}><Logo /> <span>{company.name}</span></a>
  <p class="mono code">404</p>
  <h1>This page does not exist.</h1>
  <p><a class="button" href={resolve('/')}>Back to the home page</a></p>
</main>

<style>
  .error {
    min-height: 100svh;
    display: grid;
    align-content: center;
    gap: 1.5rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.625rem;
    font-weight: 600;
    text-decoration: none;
  }

  .code {
    color: var(--accent);
    font-size: 1rem;
  }

  h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    letter-spacing: -0.035em;
  }
</style>
