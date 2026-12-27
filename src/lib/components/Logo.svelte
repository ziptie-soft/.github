<script lang="ts">
  let { size = 28 }: { size?: number } = $props();
</script>

<!-- A zip tie: a closed loop with its tail pulled through the head. -->
<svg
  width={size}
  height={size}
  viewBox="0 0 32 32"
  fill="none"
  aria-hidden="true"
  focusable="false"
>
  <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" />
  <circle cx="15" cy="18.5" r="7.5" stroke="var(--bg)" stroke-width="2.5" />
  <path
    d="M18.5 10 L26.5 10"
    stroke="var(--bg)"
    stroke-width="2.5"
    stroke-linecap="round"
  />
  <rect x="11.5" y="7" width="7" height="6" rx="1.5" fill="var(--accent)" />
</svg>
