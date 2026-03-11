<script lang="ts">
  import CardItem from "$lib/components/Cards/Item.svelte";
  import type { Card } from "$lib/types";

  let {
    cards,
    loading = false,
  }: {
    cards: Card[];
    loading?: boolean;
  } = $props();

  const skeletonItems = [
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
    { id: 5 },
    { id: 6 },
    { id: 7 },
    { id: 8 },
  ];
</script>

{#if loading}
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
    {#each skeletonItems as item (item.id)}
      <li
        class="border-secondary/30 animate-pulse overflow-hidden rounded-2xl border"
      >
        <div class="bg-secondary/15 h-44 w-full"></div>
        <div class="space-y-3 p-4">
          <div class="bg-secondary/20 h-4 w-3/4 rounded"></div>
          <div class="bg-secondary/15 h-4 w-2/3 rounded"></div>
          <div class="bg-secondary/10 h-16 w-full rounded"></div>
        </div>
      </li>
    {/each}
  </ul>
{:else if cards.length === 0}
  <p
    class=" text-text/80 mt-10 text-center text-sm font-semibold tracking-wide uppercase"
  >
    No cards match your filters
  </p>
{:else}
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
    {#each cards as card (card.id)}
      <li class="h-full">
        <CardItem {card} />
      </li>
    {/each}
  </ul>
{/if}
