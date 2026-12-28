<script lang="ts">
  let {
    label,
    items,
  }: {
    label: string;
    /** Trail from the home page; the last item is the current page. */
    items: readonly { name: string; href: string }[];
  } = $props();
</script>

<nav class="breadcrumbs mono" aria-label={label}>
  <ol>
    {#each items as item, i (item.href)}
      <li>
        {#if i === items.length - 1}
          <span aria-current="page">{item.name}</span>
        {:else}
          <a href={item.href}>{item.name}</a>
        {/if}
      </li>
    {/each}
  </ol>
</nav>

<style>
  ol {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    padding: 0;
    font-size: 0.8125rem;
    color: var(--muted);
  }

  li + li::before {
    content: '/';
    margin-right: 0.5rem;
    color: var(--line-strong, var(--muted));
  }

  a {
    color: var(--ink-2);
    text-decoration: none;
  }

  a:hover {
    color: var(--accent);
  }

  [aria-current='page'] {
    color: var(--ink);
  }
</style>
