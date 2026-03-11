<script lang="ts">
  import HomeCharacters from "$lib/components/Home/Characters.svelte";
  import HomeHero from "$lib/components/Home/Hero.svelte";
  import HomeStats from "$lib/components/Home/Stats.svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>Slay the Spire 2 - Card Database</title>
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

<section aria-label="Homepage content">
  <HomeHero />
  <HomeStats stats={data.stats} />
  <HomeCharacters characters={data.characters} />
</section>
