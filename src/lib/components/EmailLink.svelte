<script lang="ts">
  import { company, contactEmail } from '#lib/data/site.js';
  import { reverse } from '#lib/reveal.js';

  let { label, class: cls }: { label: string; class?: string } = $props();
</script>

<!-- Address assembled by static/reveal.js; without JS this links to GitHub. -->
<a
  class={cls}
  href={company.founder.github}
  rel="noopener"
  data-email-u={reverse(contactEmail.user)}
  data-email-d={reverse(contactEmail.domain)}
>
  {label}
</a>
