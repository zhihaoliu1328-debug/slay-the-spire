<script lang="ts">
  import { resolve } from "$app/paths";
  import type { Character } from "$lib/types";

  let { characters }: { characters: Character[] } = $props();

  let failedImages = $state<Record<number, boolean>>({});

  function resolveCharacterImageUrl(
    imageUrl: string | undefined,
    code: Character["code"],
  ): string {
    if (imageUrl && imageUrl.includes("/char_select_")) {
      return imageUrl.replace("/char_select_", "/combat_");
    }

    if (imageUrl && imageUrl.length > 0) {
      return imageUrl;
    }

    return `https://spire-codex.com/static/images/characters/combat_${code.toLowerCase()}.png`;
  }

  let characterCards = $derived(
    characters.map((character) => ({
      id: character.id,
      name: character.name,
      code: character.code,
      image_url: resolveCharacterImageUrl(character.image_url, character.code),
      card_count: character.card_count ?? 0,
    })),
  );

  function handleImageError(id: number): void {
    failedImages = {
      ...failedImages,
      [id]: true,
    };
  }
</script>

<section aria-label="Characters" class="mb-12 lg:mb-16">
  <h2 class="mb-4 text-2xl font-bold tracking-wide uppercase">Characters</h2>

  <ul class="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
    {#each characterCards as character (character.id)}
      <li>
        <a
          aria-label={`View ${character.name} cards`}
          class="border-secondary/30 hover:border-secondary block overflow-hidden rounded-xl border transition-transform duration-200 hover:scale-105"
          href={resolve(
            `/cards?color=${encodeURIComponent(character.code)}` as "/cards",
          )}
        >
          {#if character.image_url && !failedImages[character.id]}
            <img
              alt={character.name}
              class="h-44 w-full object-contain p-3 sm:h-56"
              loading="lazy"
              onerror={() => handleImageError(character.id)}
              src={character.image_url}
            />
          {:else}
            <div
              class="text-text/70 flex h-44 items-center justify-center text-sm font-semibold tracking-wide uppercase sm:h-56"
            >
              Image unavailable
            </div>
          {/if}

          <div class="px-4 py-4">
            <h3 class="text-base font-bold tracking-wide uppercase">
              {character.name}
            </h3>
            <p class="text-text/70 mt-1 text-sm">
              {character.card_count} cards
            </p>
          </div>
        </a>
      </li>
    {/each}
  </ul>
</section>
