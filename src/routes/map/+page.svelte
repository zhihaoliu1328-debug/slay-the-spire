<script lang="ts">
  import { browser } from "$app/environment";
  import type { CharacterLocation } from "$lib/types";
  import type { Component } from "svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  type CharacterMapComponent = Component<{
    characters: CharacterLocation[];
  }>;

  let CharacterMap = $state<CharacterMapComponent | null>(null);

  $effect(() => {
    if (!browser) {
      return;
    }

    let isDisposed = false;

    void import("$lib/components/CharacterMap.svelte").then((module) => {
      if (!isDisposed) {
        CharacterMap = module.default as CharacterMapComponent;
      }
    });

    return () => {
      isDisposed = true;
    };
  });
</script>

<svelte:head>
  <title>Character Origins Map | Slay the Spire 2</title>
  <meta
    name="description"
    content="This map explores the possible cultural inspirations behind the different
character classes in Slay the Spire. The locations shown represent regions
whose aesthetics or themes I believe may have influenced the design of
certain characters.

Originally, I hoped to recreate a map of the Spire itself based on the game,
but that proved difficult with the available data. For now, this map serves
as a placeholder and a way to experiment with geographic visualization while
thinking about how game design draws from real-world cultural references."
  />
</svelte:head>

<section aria-labelledby="map-title" class="space-y-4">
  <header class="space-y-2">
    <h1
      id="map-title"
      class="text-3xl font-black tracking-wide uppercase sm:text-4xl"
    >
      Character Origins Map
    </h1>
    <p class="text-text/80 max-w-3xl text-sm leading-relaxed sm:text-base">
      Originally, I hoped to recreate a map of the Spire itself based on the game,
but that proved difficult with the available data. For now, this map serves
as a placeholder and a way to experiment with mapLibre visualization.
    </p>
  </header>

  {#if CharacterMap}
    <CharacterMap characters={data.characters} />
  {:else}
    <p
      class="text-text/70 map-canvas border-secondary/30 flex items-center justify-center rounded-2xl border text-sm"
    >
      Loading interactive map...
    </p>
  {/if}
</section>
