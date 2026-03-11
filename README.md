# Slay the Spire 2 - Card Database

SvelteKit project for browsing Slay the Spire 2 data from the Spire Codex API.

## Tech Stack

- SvelteKit 2 + Svelte 5 (TypeScript)
- Vite
- Tailwind CSS 4
- Chart.js
- MapLibre via `svelte-maplibre`
- shadcn-svelte components
- ESLint + Prettier + Husky

Custom theme tokens are defined in `src/app.css` (including `--breakpoint-3xl`, `--chart-height`, and `--map-height`).

## Environment Variables

No environment variables required. All APIs are public and require no authentication.

## Getting Started

```sh
npm install
npm run dev
```

Default dev URL: `http://localhost:5173`.

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - build production bundle
- `npm run preview` - preview production build
- `npm run check` - Svelte sync + type checks
- `npm run check:watch` - type checks in watch mode
- `npm run lint` - run ESLint
- `npm run format` - check Prettier formatting
- `npm run format:write` - write Prettier formatting

## Routes

- `/`
  - Uses `src/routes/+page.ts` to fetch stats, characters, and cards.
  - Derives live `card_count` per character from cards data.
  - Renders hero, stats, and character sections via `src/lib/components/Home/*`.
- `/cards`
  - Uses `src/routes/cards/+page.ts` to fetch card data once.
  - Applies client-side filters with Svelte 5 `$derived` values.
  - Shows charts (`rarityBreakdown`, `characterBreakdown`) from filtered cards.
- `/map`
  - Uses `src/routes/map/+page.ts` to map 5 character origins with card counts.
  - Renders interactive map in `src/lib/components/CharacterMap.svelte`.
- `/about`
  - Static informational route using `src/lib/components/About/*`.
  - Static route - no `+page.ts`. No data fetching.

## Homepage Components

- `Home/Hero.svelte`
  - Plain heading + subtitle + `Browse Cards` call to action.
- `Home/Stats.svelte`
  - 5 summary cards (Cards, Characters, Relics, Monsters, Potions).
- `Home/Characters.svelte`
  - Responsive grid of 5 character cards.
  - Character image URL normalization (`char_select` -> `combat`) plus fallback.
  - Links to `/cards?color=<UPPERCASE_CHARACTER_NAME>`.

## Cards Page Components

- `Cards/Filter.svelte`
  - Search input + rarity/character/type selects + clear button.
- `Cards/Chart.svelte`
  - Doughnut chart for rarity breakdown and bar chart for character breakdown.
  - Browser-guarded Chart.js setup with cleanup in `$effect`.
- `Cards/List.svelte`
  - Grid renderer with loading skeleton and empty state.
- `Cards/Item.svelte`
  - Card tile with image/fallback, cost badge, rarity text, and type chip.

## Map Behavior

- `CharacterMap.svelte` renders MapLibre with CARTO dark-matter style.
- 5 markers are shown (Ironclad, Silent, Defect, Necrobinder, Regent).
- Marker popups include name, description, and card count.
- Map canvas height is controlled by `--map-height` in `src/app.css`.

## API Integration

API client: `src/lib/api/client.ts`

- Base URL: `https://spire-codex.com/api`
- `fetchCards(fetch, filters?: CardFilters)`
- `fetchStats(fetch)`
- `fetchCharacters(fetch)`

Error handling behavior:

- All API calls are wrapped in `try/catch`.
- Safe fallbacks are returned on error:
  - cards: `[]`
  - characters: `[]`
  - stats: zeroed stats object

## Shared Types

Shared types live in `src/lib/types/index.ts`, including:

- `Card`
- `StatsResponse`
- `Character`
- `CharacterCode`
- `CharacterLocation`
- `RarityFilter`
- `CharacterFilter`
- `CardTypeFilter`
- `NavItem` / `NavUrl`

## Git Hooks

Husky is configured via the `prepare` script.

- `pre-commit` runs:
  - `npm run format:write`
  - `git update-index --again`
  - `npm run lint`
- `pre-push` runs:
  - `npm run build`

If hooks are missing locally:

```sh
npm run prepare
```

## Project Structure

```text
src/
  routes/
    +layout.svelte
    +page.ts
    +page.svelte
    cards/
      +page.ts
      +page.svelte
    map/
      +page.ts
      +page.svelte
    about/
      +page.svelte
  lib/
    api/
      client.ts
    types/
      index.ts
    components/
      Header.svelte
      Footer.svelte
      CharacterMap.svelte
      Home/
        Hero.svelte
        Stats.svelte
        Characters.svelte
      Cards/
        Chart.svelte
        Filter.svelte
        Item.svelte
        List.svelte
      About/
        Overview.svelte
        DataSources.svelte
        Technologies.svelte
        ApiReference.svelte
      ui/
        card/
          index.ts
          card.svelte
          card-header.svelte
          card-title.svelte
          card-description.svelte
          card-content.svelte
          card-footer.svelte
        input/
          index.ts
          input.svelte
        select/
          index.ts
          context.ts
          select-root.svelte
          select-trigger.svelte
          select-content.svelte
          select-item.svelte
  app.css
```

## Deployment

`@sveltejs/adapter-vercel` is configured in `svelte.config.js`.
