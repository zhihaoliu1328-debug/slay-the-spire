<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    value,
    children,
  }: {
    value: string;
    children?: Snippet;
  } = $props();
</script>

<option {value}>
  {@render children?.()}
</option>
