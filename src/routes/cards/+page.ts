import { fetchCards } from "$lib/api/client";
import type { CharacterCode, CharacterFilter } from "$lib/types";
import type { PageLoad } from "./$types";

const CHARACTER_CODES: ReadonlySet<CharacterCode> = new Set([
  "IRONCLAD",
  "SILENT",
  "DEFECT",
  "NECROBINDER",
  "REGENT",
]);

function normalizeCharacterFilter(colorParam: string | null): CharacterFilter {
  const normalized = colorParam
    ?.trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

  if (normalized && CHARACTER_CODES.has(normalized as CharacterCode)) {
    return normalized as CharacterCode;
  }

  return "ALL";
}

export const load: PageLoad = async ({ fetch, url }) => {
  const cards = await fetchCards(fetch);

  return {
    cards,
    initialCharacter: normalizeCharacterFilter(url.searchParams.get("color")),
  };
};
