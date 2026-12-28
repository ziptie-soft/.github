<script lang="ts">
  import { asset } from '$app/paths';
  import { clients } from '#lib/data/site.js';

  let { label }: { label: string } = $props();

  /**
   * Logos share roughly the same visual weight: wide wordmarks get shorter,
   * compact marks taller, within readable bounds.
   */
  const sized = clients.map((c) => {
    const h = Math.min(2, Math.max(1, 3 / Math.sqrt(c.ratio)));
    return {
      name: c.name,
      slug: c.slug,
      style: `--h:${h.toFixed(3)}rem;--w:${(h * c.ratio).toFixed(3)}rem;--src:url('${asset(`clients/${c.slug}.svg`)}')`,
    };
  });
</script>

<section class="clients" aria-labelledby="clients-title">
  <div class="container">
    <h2 id="clients-title" class="label mono">{label}</h2>
  </div>
  <div class="viewport">
    <div class="track">
      {#each [0, 1] as copy (copy)}
        <ul class="row" aria-hidden={copy === 1 ? 'true' : undefined}>
          {#each sized as c (c.slug)}
            <li>
              <span
                class="logo"
                role="img"
                aria-label={copy === 0 ? c.name : undefined}
                style={c.style}
              ></span>
            </li>
          {/each}
        </ul>
      {/each}
    </div>
  </div>
</section>

<style>
  .clients {
    padding-block: clamp(2.5rem, 6vw, 4rem);
    border-block: 1px solid var(--line);
  }

  .label {
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1.75rem;
  }

  .viewport {
    overflow: hidden;
    mask-image: linear-gradient(
      90deg,
      transparent,
      #000 12%,
      #000 88%,
      transparent
    );
  }

  .track {
    display: flex;
    width: max-content;
    animation: marquee 40s linear infinite;
  }

  .viewport:hover .track {
    animation-play-state: paused;
  }

  .row {
    display: flex;
    align-items: center;
    gap: clamp(3rem, 7vw, 5.5rem);
    padding-right: clamp(3rem, 7vw, 5.5rem);
    list-style: none;
    margin: 0;
  }

  .logo {
    display: block;
    width: var(--w);
    height: var(--h);
    background: var(--ink-2, var(--ink));
    opacity: 0.72;
    mask: var(--src) center / contain no-repeat;
    transition: opacity 0.2s ease;
  }

  .logo:hover {
    opacity: 1;
  }

  @keyframes marquee {
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .viewport {
      mask-image: none;
    }

    .track {
      animation: none;
      width: auto;
    }

    .row {
      flex-wrap: wrap;
      justify-content: center;
      padding-inline: var(--gutter);
      row-gap: 2rem;
    }

    .row[aria-hidden='true'] {
      display: none;
    }
  }
</style>
