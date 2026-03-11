import { fetchCards, fetchCharacters } from "$lib/api/client";
import type { CharacterCode, CharacterLocation } from "$lib/types";
import type { PageLoad } from "./$types";

const CHARACTER_ORDER: CharacterCode[] = [
  "IRONCLAD",
  "SILENT",
  "DEFECT",
  "NECROBINDER",
  "REGENT",
];

const CHARACTER_CODES: ReadonlySet<CharacterCode> = new Set(CHARACTER_ORDER);

const CHARACTER_ORIGINS: Record<CharacterCode, [number, number]> = {
  IRONCLAD: [12.4964, 41.9028],
  SILENT: [135.7681, 35.0116],
  DEFECT: [-2.2426, 53.4808],
  NECROBINDER: [21.0122, 52.2297],
  REGENT: [28.9784, 41.0082],
};

const CHARACTER_FALLBACKS: Record<
  CharacterCode,
  { name: string; description: string }
> = {
  IRONCLAD: {
    name: "Ironclad",
    description: "A heavily armored warrior tied to ancient imperial legions.",
  },
  SILENT: {
    name: "Silent",
    description:
      "A precise assassin archetype inspired by feudal-era covert schools.",
  },
  DEFECT: {
    name: "Defect",
    description:
      "An arcane machine born from industrial experimentation and lost labs.",
  },
  NECROBINDER: {
    name: "Necrobinder",
    description:
      "A ritual caster from old eastern crypt traditions and forbidden studies.",
  },
  REGENT: {
    name: "Regent",
    description:
      "A strategic noble commander echoing late-imperial court warfare.",
  },
};

function isCharacterCode(value: string): value is CharacterCode {
  return CHARACTER_CODES.has(value as CharacterCode);
}

export const load: PageLoad = async ({ fetch }) => {
  const [cards, characters] = await Promise.all([
    fetchCards(fetch),
    fetchCharacters(fetch),
  ]);

  const cardCountByCharacter = cards.reduce<Record<CharacterCode, number>>(
    (counts, card) => {
      if (!isCharacterCode(card.character)) {
        return counts;
      }

      counts[card.character] = (counts[card.character] ?? 0) + 1;
      return counts;
    },
    {
      IRONCLAD: 0,
      SILENT: 0,
      DEFECT: 0,
      NECROBINDER: 0,
      REGENT: 0,
    },
  );

  const characterByCode = new Map<
    CharacterCode,
    { name: string; description: string }
  >();

  for (const character of characters) {
    const fallback = CHARACTER_FALLBACKS[character.code];
    const description =
      character.description.trim().length > 0
        ? character.description
        : fallback.description;

    characterByCode.set(character.code, {
      name: character.name,
      description,
    });
  }

  const mappedCharacters: CharacterLocation[] = CHARACTER_ORDER.map(
    (code, index) => {
      const source = characterByCode.get(code) ?? CHARACTER_FALLBACKS[code];

      return {
        id: index + 1,
        name: source.name,
        description: source.description,
        lngLat: CHARACTER_ORIGINS[code],
        cardCount: cardCountByCharacter[code],
      };
    },
  );

  return {
    characters: mappedCharacters,
  };
};
