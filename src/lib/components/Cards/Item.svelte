<script lang="ts">
  import type { Card } from "$lib/types";

  let { card }: { card: Card } = $props();

  let hasImageError = $state(false);
  let imageUrl = $derived(card.image_url?.trim() ?? "");
  let hasImage = $derived(imageUrl.length > 0 && !hasImageError);
  let costLabel = $derived(card.cost === null ? "X" : String(card.cost));

  function rarityBottomBorderClass(rarity: Card["rarity"]): string {
    if (rarity === "COMMON") {
      return "border-b-zinc-500/70";
    }

    if (rarity === "UNCOMMON") {
      return "border-b-green-500/80";
    }

    if (rarity === "RARE") {
      return "border-b-secondary";
    }

    return "border-b-text/50";
  }

  function typeChipClass(type: Card["type"]): string {
    if (type === "ATTACK") {
      return "border-secondary/60 bg-secondary/10 text-secondary";
    }

    if (type === "POWER") {
      return "border-green-500/60 bg-green-700/25 text-green-100";
    }

    if (type === "STATUS") {
      return "border-zinc-500/60 bg-zinc-700/25 text-zinc-100";
    }

    if (type === "CURSE") {
      return "border-text/45 bg-text/10 text-text";
    }

    return "border-text/35 bg-text/10 text-text";
  }

  function handleImageError(): void {
    hasImageError = true;
  }
</script>

<article
  class={`border-secondary/30 ${rarityBottomBorderClass(card.rarity)} relative flex h-full cursor-default flex-col overflow-hidden rounded-2xl border border-b-8 bg-transparent`}
>
  <span
    class="border-secondary bg-secondary text-primary absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold"
    aria-label={`Cost ${costLabel}`}
  >
    {costLabel}
  </span>

  {#if hasImage}
    <img
      alt={card.name}
      class="h-44 w-full object-cover"
      loading="lazy"
      onerror={handleImageError}
      src={imageUrl}
    />
  {:else}
    <div
      class="text-text/70 flex h-44 w-full items-center justify-center text-sm font-semibold tracking-wide uppercase"
    >
      Image unavailable
    </div>
  {/if}

  <div class="flex flex-1 flex-col p-4">
    <header class="pr-12">
      <h3 class="text-base leading-tight font-bold">{card.name}</h3>
    </header>

    <p class="text-text/70 mt-2 text-xs font-semibold tracking-wide uppercase">
      {card.rarity}
    </p>

    <div class="mt-2 flex flex-wrap gap-2">
      <span
        class={`inline-flex items-center rounded-sm border border-dashed px-2 py-0.5 text-xs font-bold tracking-wider uppercase ${typeChipClass(card.type)}`}
      >
        {card.type}
      </span>
    </div>

    <p class="text-text/80 mt-3 text-sm leading-relaxed whitespace-pre-line">
      {card.description || "No description available."}
    </p>
  </div>
</article>
