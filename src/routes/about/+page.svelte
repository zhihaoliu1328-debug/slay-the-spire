<script lang="ts">
  import ApiReference from "$lib/components/About/ApiReference.svelte";
  import DataSources from "$lib/components/About/DataSources.svelte";
  import Overview from "$lib/components/About/Overview.svelte";
</script>

<svelte:head>
  <title>About | Slay the Spire Card Explorer</title>
  <meta
    name="description"
    content="About the Slay the Spire Card Explorer, its data source, API references, and technology stack."
  />
</svelte:head>

<section aria-labelledby="about-title" class="space-y-10">
  <Overview />
  <DataSources />
  <ApiReference />
</section>
