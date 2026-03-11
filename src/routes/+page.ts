import { fetchCards, fetchCharacters, fetchStats } from "$lib/api/client";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
  const [stats, characters, cards] = await Promise.all([
    fetchStats(fetch),
    fetchCharacters(fetch),
    fetchCards(fetch),
  ]);

  const cardCountByCharacter = cards.reduce<Record<string, number>>(
    (accumulator, card) => {
      accumulator[card.character] = (accumulator[card.character] ?? 0) + 1;
      return accumulator;
    },
    {},
  );

  return {
    stats,
    characters: characters.map((character) => ({
      ...character,
      card_count: cardCountByCharacter[character.code] ?? 0,
    })),
  };
};
