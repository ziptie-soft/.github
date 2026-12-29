<script lang="ts">
  import { asset } from '$app/paths';
  import { clients } from '#lib/data/site.js';

  let { label, pause }: { label: string; pause: string } = $props();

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
  <div class="head">
    <h2 id="clients-title" class="label mono">{label}</h2>
    <!-- CSS-only pause control (no JS): checking it stops the marquee. -->
    <input id="clients-pause" class="pause-input" type="checkbox" />
    <label for="clients-pause" class="pause mono">
      <span aria-hidden="true" class="pause-icon"></span>{pause}
    </label>
  </div>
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

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.75rem;
  }

  .label {
    font-size: 0.75rem;
    font-weight: 400;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* Visually hidden but focusable; the label is the visible control. */
  .pause-input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  .pause {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    color: var(--muted);
    cursor: pointer;
    white-space: nowrap;
  }

  .pause:hover {
    color: var(--ink);
  }

  .pause-input:focus-visible + .pause {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    border-radius: 0.25rem;
  }

  /* Two bars when running ("pause"), a play triangle when paused. */
  .pause-icon {
    width: 0.625rem;
    height: 0.625rem;
    border-inline: 3px solid currentColor;
  }

  .pause-input:checked + .pause .pause-icon {
    border-inline-end: 0;
    border-block: 0.3125rem solid transparent;
    border-inline-start: 0.5rem solid currentColor;
    width: 0;
    height: 0;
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
  .viewport:active .track,
  .clients:has(.pause-input:checked) .track {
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
