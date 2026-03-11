<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    children,
    class: className = "",
  }: { children?: Snippet; class?: string } = $props();
</script>

<article
  class={`border-secondary/30 bg-primary rounded-xl border ${className}`}
>
  {@render children?.()}
</article>
