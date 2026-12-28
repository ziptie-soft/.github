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

  /**
   * The track holds four copies of the list and scrolls by half its width, so
   * the loop is seamless and each visible half (two copies) is always wider
   * than the viewport. Only the first copy is exposed to assistive tech.
   */
  const copies = [0, 1, 2, 3];
</script>

<section class="clients container" aria-labelledby="clients-title">
  <h2 id="clients-title" class="label mono">{label}</h2>
  <div class="viewport">
    <div class="track">
      {#each copies as copy (copy)}
        <ul class="row" aria-hidden={copy === 0 ? undefined : 'true'}>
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
    /* Hairline across the content column, like the other section dividers. */
    background-image: linear-gradient(var(--line), var(--line));
    background-size: calc(100% - 2 * var(--gutter)) 1px;
    background-position: center top;
    background-repeat: no-repeat;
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
      #000 8%,
      #000 92%,
      transparent
    );
  }

  .track {
    --gap: clamp(3rem, 7vw, 5.5rem);

    display: flex;
    width: max-content;
    animation: marquee 50s linear infinite;
  }

  .viewport:hover .track,
  .viewport:focus-within .track {
    animation-play-state: paused;
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--gap);
    padding-right: var(--gap);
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

  /* Reduced motion: keep the strip moving, but at a calm, slow pace. */
  @media (prefers-reduced-motion: reduce) {
    .track {
      animation-duration: 150s;
    }
  }
</style>
