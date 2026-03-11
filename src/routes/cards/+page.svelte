<script lang="ts">
  import CardChart from "$lib/components/Cards/Chart.svelte";
  import FilterBar from "$lib/components/Cards/Filter.svelte";
  import CardList from "$lib/components/Cards/List.svelte";
  import type {
    CardTypeFilter,
    CharacterFilter,
    RarityFilter,
  } from "$lib/types";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let initialCharacter = $derived(data.initialCharacter);

  let search = $state("");
  let rarity = $state<RarityFilter>("ALL");
  let character = $derived<CharacterFilter>(initialCharacter);
  let cardType = $state<CardTypeFilter>("ALL");

  let filteredCards = $derived(
    data.cards.filter((card) => {
      const matchesRarity = rarity === "ALL" || card.rarity === rarity;
      const matchesCharacter =
        character === "ALL" || card.character === character;
      const matchesType = cardType === "ALL" || card.type === cardType;
      const matchesSearch = card.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesRarity && matchesCharacter && matchesType && matchesSearch;
    }),
  );

  let rarityBreakdown = $derived(
    filteredCards.reduce<Record<string, number>>((counts, card) => {
      counts[card.rarity] = (counts[card.rarity] ?? 0) + 1;
      return counts;
    }, {}),
  );

  let characterBreakdown = $derived(
    filteredCards.reduce<Record<string, number>>((counts, card) => {
      counts[card.character] = (counts[card.character] ?? 0) + 1;
      return counts;
    }, {}),
  );
</script>

<svelte:head>
  <title>Browse Slay the Spire Cards</title>
  <meta
    name="description"
    content="Browse all Slay the Spire cards and filter by name, rarity, character, and card type."
  />
</svelte:head>

<section aria-labelledby="cards-title">
  <section class="mb-5">
    <h1
      id="cards-title"
      class="mb-2.5 text-3xl font-black tracking-wide uppercase sm:text-4xl"
    >
      Browse Cards
    </h1>
    <p class="text-text/80 text-sm leading-relaxed sm:text-base">
      Filter all Slay the Spire cards by name, rarity, character, and card type.
    </p>
  </section>

  <FilterBar bind:search bind:rarity bind:character bind:cardType />

  <CardChart {rarityBreakdown} {characterBreakdown} />

  <p
    aria-live="polite"
    class="text-text/80 my-5 text-sm font-semibold tracking-wide"
  >
    {filteredCards.length} of {data.cards.length} Cards
  </p>

  <CardList cards={filteredCards} />
</section>
