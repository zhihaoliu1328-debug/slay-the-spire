<script lang="ts">
  let {
    value = $bindable(""),
    type = "text",
    placeholder = "",
    class: className = "",
    "aria-label": ariaLabel,
  }: {
    value?: string;
    type?: "text" | "search" | "email" | "password" | "url" | "tel";
    placeholder?: string;
    class?: string;
    "aria-label": string;
  } = $props();
</script>

<input
  bind:value
  aria-label={ariaLabel}
  class={`border-secondary/35 bg-primary focus:border-secondary text-text w-full rounded-sm border px-3 py-2 text-sm outline-none ${className}`}
  {placeholder}
  {type}
/>
