<script lang="ts">
  import { browser } from "$app/environment";
  import type { Map as MapLibreInstance } from "maplibre-gl";
  import { DefaultMarker, MapLibre, Popup } from "svelte-maplibre";
  import type { CharacterLocation } from "$lib/types";

  let { characters }: { characters: CharacterLocation[] } = $props();

  let map = $state<MapLibreInstance | undefined>(undefined);

  const mapCenter: [number, number] = [35, 40];
  const mapStyle =
    "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

  $effect(() => {
    if (!browser) {
      return;
    }

    const currentMap = map;

    return () => {
      if (!currentMap) {
        return;
      }

      try {
        currentMap.remove();
      } catch {
        // no-op: the map instance may already be removed by the wrapper
      }
    };
  });
</script>

<div role="region" aria-label="Character origins map">
  {#if browser}
    <MapLibre
      bind:map
      center={mapCenter}
      class="map-canvas border-secondary/30 overflow-hidden rounded-2xl border"
      style={mapStyle}
      zoom={1.3}
      minZoom={0.8}
      standardControls
    >
      {#each characters as character (character.id)}
        <DefaultMarker lngLat={character.lngLat}>
          <Popup maxWidth="18rem" popupClass="character-map-popup">
            <article class="max-w-56 space-y-2">
              <p class="text-primary text-sm font-bold tracking-wide uppercase">
                {character.name}
              </p>
              <p class="text-primary/85 text-sm leading-relaxed">
                {character.description}
              </p>
              <p
                class="bg-secondary text-primary inline-flex rounded-sm px-2 py-0.5 text-xs font-semibold"
              >
                {character.cardCount} cards
              </p>
            </article>
          </Popup>
        </DefaultMarker>
      {/each}
    </MapLibre>
  {:else}
    <p
      class="text-text/70 map-canvas border-secondary/30 flex items-center justify-center rounded-2xl border text-sm"
    >
      Interactive map loads in the browser.
    </p>
  {/if}
</div>
