<script lang="ts">
  import * as Card from "$lib/components/ui/card/index.js";
  import type { HomeStatItem, StatsResponse } from "$lib/types";

  let { stats }: { stats: StatsResponse } = $props();

  let statItems = $derived<HomeStatItem[]>([
    { id: 1, label: "CARDS", value: stats.cards },
    { id: 2, label: "CHARACTERS", value: stats.characters },
    { id: 3, label: "RELICS", value: stats.relics },
    { id: 4, label: "MONSTERS", value: stats.monsters },
    { id: 5, label: "POTIONS", value: stats.potions },
  ]);
</script>

<section aria-label="Database Summary" class="mb-16 lg:mb-20">
  <h2 class="mb-4 text-2xl font-bold tracking-wide uppercase">
    Database Summary
  </h2>

  <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    {#each statItems as item (item.id)}
      <li>
        <Card.Root class="h-full">
          <Card.Content class="flex h-full flex-col gap-1 px-4 pt-5 pb-4">
            <p class="text-secondary text-3xl leading-none font-bold">
              {item.value}
            </p>
            <p
              class="text-text/70 text-xs font-semibold tracking-widest uppercase"
            >
              {item.label}
            </p>
          </Card.Content>
        </Card.Root>
      </li>
    {/each}
  </ul>
</section>
