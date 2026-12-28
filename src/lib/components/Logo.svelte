<script lang="ts">
  import { asset } from '$app/paths';

  let { size = 32 }: { size?: number } = $props();
</script>

<!-- The zip-tie butterfly (same artwork as the GitHub avatar). Decorative: the
     company name always sits next to it. -->
<img
  class="logo"
  src={asset('logo.svg')}
  width={size}
  height={size}
  alt=""
  aria-hidden="true"
/>

<style>
  .logo {
    display: block;
    flex: none;
  }
</style>
