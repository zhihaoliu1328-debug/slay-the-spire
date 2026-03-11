<script lang="ts">
  import { page } from "$app/state";
  import "../app.css";
  import Footer from "$lib/components/Footer.svelte";
  import Header from "$lib/components/Header.svelte";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="/favicon.ico" type="image/x-icon" />
</svelte:head>

<div class="flex min-h-screen flex-col">
  <Header />
  <main
    class="2xl:max-w-8xl mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
  >
    {#if page.error}
      <p
        role="alert"
        class="border-secondary/30 text-text mb-4 rounded-lg border px-3 py-2 text-sm"
      >
        An unexpected error occurred while loading this page.
      </p>
    {/if}

    {@render children?.()}
  </main>
  <Footer />
</div>
