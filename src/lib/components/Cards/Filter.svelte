<script lang="ts">
  import { Input } from "$lib/components/ui/input/index.js";
  import * as Select from "$lib/components/ui/select/index.js";
  import type {
    CardTypeFilter,
    CharacterFilter,
    RarityFilter,
  } from "$lib/types";

  let {
    search = $bindable(""),
    rarity = $bindable("ALL"),
    character = $bindable("ALL"),
    cardType = $bindable("ALL"),
  }: {
    search: string;
    rarity: RarityFilter;
    character: CharacterFilter;
    cardType: CardTypeFilter;
  } = $props();

  const rarityOptions = [
    { id: 1, value: "ALL", label: "All Rarities" },
    { id: 2, value: "COMMON", label: "Common" },
    { id: 3, value: "UNCOMMON", label: "Uncommon" },
    { id: 4, value: "RARE", label: "Rare" },
  ] satisfies Array<{ id: number; value: RarityFilter; label: string }>;

  const characterOptions = [
    { id: 1, value: "ALL", label: "All Characters" },
    { id: 2, value: "IRONCLAD", label: "Ironclad" },
    { id: 3, value: "SILENT", label: "Silent" },
    { id: 4, value: "DEFECT", label: "Defect" },
    { id: 5, value: "NECROBINDER", label: "Necrobinder" },
    { id: 6, value: "REGENT", label: "Regent" },
  ] satisfies Array<{ id: number; value: CharacterFilter; label: string }>;

  const cardTypeOptions = [
    { id: 1, value: "ALL", label: "All Types" },
    { id: 2, value: "ATTACK", label: "Attack" },
    { id: 3, value: "SKILL", label: "Skill" },
    { id: 4, value: "POWER", label: "Power" },
    { id: 5, value: "STATUS", label: "Status" },
    { id: 6, value: "CURSE", label: "Curse" },
  ] satisfies Array<{ id: number; value: CardTypeFilter; label: string }>;

  function clearFilters(): void {
    search = "";
    rarity = "ALL";
    character = "ALL";
    cardType = "ALL";
  }
</script>

<section
  aria-label="Card filters"
  class="border-secondary/35 rounded-2xl border p-4 sm:p-5"
>
  <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
    <label class="flex flex-col gap-2 text-sm font-semibold">
      <span class="text-text/80 font-bold">Search</span>
      <Input
        bind:value={search}
        aria-label="Search cards"
        placeholder="Search Cards"
        type="search"
      />
    </label>

    <label class="flex flex-col gap-2 text-sm font-semibold">
      <span class="text-text/80 font-bold">Rarity</span>
      <Select.Root bind:value={rarity}>
        <Select.Trigger aria-label="Filter by rarity">
          <Select.Content>
            {#each rarityOptions as option (option.id)}
              <Select.Item value={option.value}>{option.label}</Select.Item>
            {/each}
          </Select.Content>
        </Select.Trigger>
      </Select.Root>
    </label>

    <label class="flex flex-col gap-2 text-sm font-semibold">
      <span class="text-text/80 font-bold">Character</span>
      <Select.Root bind:value={character}>
        <Select.Trigger aria-label="Filter by character">
          <Select.Content>
            {#each characterOptions as option (option.id)}
              <Select.Item value={option.value}>{option.label}</Select.Item>
            {/each}
          </Select.Content>
        </Select.Trigger>
      </Select.Root>
    </label>

    <label class="flex flex-col gap-2 text-sm font-semibold">
      <span class="text-text/80 font-bold">Card type</span>
      <Select.Root bind:value={cardType}>
        <Select.Trigger aria-label="Filter by card type">
          <Select.Content>
            {#each cardTypeOptions as option (option.id)}
              <Select.Item value={option.value}>{option.label}</Select.Item>
            {/each}
          </Select.Content>
        </Select.Trigger>
      </Select.Root>
    </label>

    <button
      aria-label="Clear all filters"
      class="border-secondary bg-secondary text-primary self-end border-2 px-4 py-2 text-sm font-black tracking-wide uppercase transition-opacity hover:opacity-90"
      onclick={clearFilters}
      type="button"
    >
      Clear filters
    </button>
  </div>
</section>
