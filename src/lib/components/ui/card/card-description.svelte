<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    children,
    class: className = "",
  }: { children?: Snippet; class?: string } = $props();
</script>

<p class={`text-text/75 text-sm ${className}`}>
  {@render children?.()}
</p>
