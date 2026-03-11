<script lang="ts">
  import { setContext } from "svelte";
  import type { Snippet } from "svelte";
  import { SELECT_CONTEXT_KEY, type SelectContext } from "./context";

  let {
    value = $bindable(""),
    children,
  }: {
    value?: string;
    children?: Snippet;
  } = $props();

  const selectContext: SelectContext = {
    getValue: () => value,
    setValue: (nextValue) => {
      value = nextValue;
    },
  };

  setContext(SELECT_CONTEXT_KEY, selectContext);
</script>

{@render children?.()}
