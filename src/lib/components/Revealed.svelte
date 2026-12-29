<script lang="ts">
  import { reverse } from '#lib/reveal.js';

  /** `value` is shown by static/reveal.js; crawlers that skip JS see only `fallback`. */
  let { value, fallback }: { value: string; fallback: string } = $props();
</script>

<span data-reveal={reverse(value)} data-nosnippet>{fallback}</span>
