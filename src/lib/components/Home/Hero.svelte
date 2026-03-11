<script lang="ts">
  import { resolve } from "$app/paths";
</script>

<section aria-label="Hero section" class="mt-8 mb-16 lg:mt-10 lg:mb-20">
  <h1
    id="home-title"
    class="text-text text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl"
  >
    Slay the Spire 2 - Card Database
  </h1>

  <p class="text-text/85 mt-4 max-w-4xl text-base leading-relaxed sm:text-lg">
    A student project exploring the cards, characters, and mechanics of Slay the
    Spire 2 using the Spire Codex API.
  </p>

  <a
    class="border-secondary bg-secondary text-primary mt-6 inline-flex items-center justify-center rounded-md border px-5 py-2.5 text-sm font-medium"
    href={resolve("/cards")}>Browse Cards</a
  >
</section>
