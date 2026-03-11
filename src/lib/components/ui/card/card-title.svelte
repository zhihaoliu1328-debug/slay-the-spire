<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    children,
    class: className = "",
  }: { children?: Snippet; class?: string } = $props();
</script>

<h3 class={`leading-none font-semibold tracking-tight ${className}`}>
  {@render children?.()}
</h3>
