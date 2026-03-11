<script lang="ts">
  import { getContext } from "svelte";
  import type { Snippet } from "svelte";
  import { SELECT_CONTEXT_KEY, type SelectContext } from "./context";

  let {
    children,
    class: className = "",
    "aria-label": ariaLabel,
  }: {
    children?: Snippet;
    class?: string;
    "aria-label": string;
  } = $props();

  const selectContext = getContext<SelectContext>(SELECT_CONTEXT_KEY);

  function handleChange(event: Event): void {
    const target = event.currentTarget;

    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    selectContext.setValue(target.value);
  }
</script>

<div class="relative">
  <select
    aria-label={ariaLabel}
    class={`border-secondary/35 bg-primary focus:border-secondary text-text w-full appearance-none rounded-sm border py-2 pr-10 pl-3 text-sm outline-none ${className}`}
    onchange={handleChange}
    value={selectContext.getValue()}
  >
    {@render children?.()}
  </select>
  <span
    aria-hidden="true"
    class="text-text/70 pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-base"
    >&#9662;</span
  >
</div>
