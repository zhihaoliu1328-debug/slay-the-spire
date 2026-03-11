import type { Card, Character, CharacterCode, StatsResponse } from "$lib/types";

export const BASE = "https://spire-codex.com/api";
const ROOT_URL = "https://spire-codex.com";

type Fetcher = typeof fetch;
type RawRecord = Record<string, unknown>;

const ZERO_STATS: StatsResponse = {
  cards: 0,
  characters: 0,
  relics: 0,
  monsters: 0,
  potions: 0,
};

const CHARACTER_CODES: ReadonlySet<CharacterCode> = new Set([
  "IRONCLAD",
  "SILENT",
  "DEFECT",
  "NECROBINDER",
  "REGENT",
]);

export type CardFilters = {
  color?: string;
  rarity?: string;
  type?: string;
  search?: string;
};

function isRecord(value: unknown): value is RawRecord {
  return typeof value === "object" && value !== null;
}

function asString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function normalizeCharacter(color: string): string {
  return color
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function normalizeCharacterCode(value: unknown): CharacterCode | null {
  const normalized = asString(value)
    ?.trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

  if (!normalized) {
    return null;
  }

  if (CHARACTER_CODES.has(normalized as CharacterCode)) {
    return normalized as CharacterCode;
  }

  return null;
}

function normalizeCharacterName(value: unknown, code: CharacterCode): string {
  const normalized = asString(value)
    ?.trim()
    .replace(/^The\s+/i, "");

  if (normalized && normalized.length > 0) {
    return normalized;
  }

  return code;
}

function normalizeRarity(rarity: unknown): Card["rarity"] {
  const value = asString(rarity)?.trim().toUpperCase();

  if (value === "COMMON" || value === "UNCOMMON" || value === "RARE") {
    return value;
  }

  return "SPECIAL";
}

function normalizeType(type: unknown): Card["type"] {
  const value = asString(type)?.trim().toUpperCase();

  if (
    value === "ATTACK" ||
    value === "SKILL" ||
    value === "POWER" ||
    value === "STATUS" ||
    value === "CURSE"
  ) {
    return value;
  }

  return "STATUS";
}

function normalizeCost(card: RawRecord): number | null {
  if (card.is_x_cost === true || card.is_x_star_cost === true) {
    return null;
  }

  const cost = asNumber(card.cost);

  if (cost === null || cost < 0) {
    return null;
  }

  return Math.trunc(cost);
}

function asTextValue(value: unknown): string | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }

  return null;
}

function normalizeLookupKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function tokenLookupCandidates(token: string): Set<string> {
  const base = token.replace(/Power$/i, "").trim();
  const variants = [
    token,
    base,
    `${base}Power`,
    `${base}_power`,
    `${base}Amount`,
    `${base}_amount`,
    `${base}Value`,
    `${base}_value`,
    `${base}Number`,
    `${base}_number`,
    `${base}Magic`,
    `${base}_magic`,
  ];

  return new Set(
    variants
      .map((variant) => normalizeLookupKey(variant))
      .filter((variant) => variant.length > 0),
  );
}

function resolveTokenValue(card: RawRecord, token: string): string | null {
  const candidates = tokenLookupCandidates(token);

  for (const [key, value] of Object.entries(card)) {
    if (candidates.has(normalizeLookupKey(key))) {
      const matched = asTextValue(value);

      if (matched) {
        return matched;
      }
    }
  }

  return null;
}

function fallbackTokenLabel(token: string): string {
  const withoutPower = token.replace(/Power$/i, "");

  return withoutPower.replace(/_/g, " ").trim();
}

function replaceDescriptionTokens(text: string, card: RawRecord): string {
  return text.replace(/\{([A-Za-z0-9_]+)(?::[^}]*)?\}/g, (_, token: string) => {
    return resolveTokenValue(card, token) ?? fallbackTokenLabel(token);
  });
}

function replaceBracketTags(text: string): string {
  return text.replace(
    /\[(\/)?([A-Za-z0-9_]+)(?::([^\]]+))?\]/g,
    (
      _,
      closingTag: string | undefined,
      token: string,
      value: string | undefined,
    ) => {
      if (closingTag) {
        return "";
      }

      if (token.toLowerCase() === "energy") {
        const normalizedValue = value?.trim();

        if (normalizedValue && normalizedValue.length > 0) {
          return `${normalizedValue} Energy`;
        }

        return "Energy";
      }

      return "";
    },
  );
}

function cleanupDescriptionText(text: string): string {
  return text
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+([.,!?;:])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeDescription(card: RawRecord): string {
  const description =
    asString(card.description)?.trim() ??
    asString(card.description_raw)?.trim() ??
    "";

  if (description.length === 0) {
    return "";
  }

  const withTokensReplaced = replaceDescriptionTokens(description, card);
  const withBracketTagsReplaced = replaceBracketTags(withTokensReplaced);

  return cleanupDescriptionText(withBracketTagsReplaced);
}

function toAbsoluteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  if (url.startsWith("/")) {
    return `${ROOT_URL}${url}`;
  }

  return `${ROOT_URL}/${url}`;
}

function normalizeImageUrl(item: RawRecord): string | undefined {
  const possibleKeys = ["image_url", "image", "img", "portrait"] as const;

  for (const key of possibleKeys) {
    const value = asString(item[key]);

    if (value && value.trim().length > 0) {
      return toAbsoluteUrl(value);
    }
  }

  return undefined;
}

function normalizeCard(rawCard: unknown): Card | null {
  if (!isRecord(rawCard)) {
    return null;
  }

  const id = asString(rawCard.id);
  const name = asString(rawCard.name);
  const color = asString(rawCard.color);

  if (!id || !name || !color) {
    return null;
  }

  return {
    id,
    name,
    character: normalizeCharacter(color),
    rarity: normalizeRarity(rawCard.rarity),
    type: normalizeType(rawCard.type),
    description: normalizeDescription(rawCard),
    cost: normalizeCost(rawCard),
    image_url: normalizeImageUrl(rawCard),
  };
}

function normalizeCharacterItem(
  rawCharacter: unknown,
  index: number,
): Character | null {
  if (!isRecord(rawCharacter)) {
    return null;
  }

  const code =
    normalizeCharacterCode(rawCharacter.id) ??
    normalizeCharacterCode(rawCharacter.character) ??
    normalizeCharacterCode(rawCharacter.color);

  if (!code) {
    return null;
  }

  const name = normalizeCharacterName(rawCharacter.name, code);

  return {
    id: index + 1,
    code,
    name,
    description: asString(rawCharacter.description)?.trim() ?? "",
    image_url: normalizeImageUrl(rawCharacter),
  };
}

function toRawArray(payload: unknown): unknown[] {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (isRecord(payload) && Array.isArray(payload.data)) {
    return payload.data;
  }

  return [];
}

function buildCardsUrl(filters?: CardFilters): string {
  const params = new URLSearchParams();

  if (filters?.color?.trim()) {
    params.set("color", filters.color.trim());
  }

  if (filters?.rarity?.trim()) {
    params.set("rarity", filters.rarity.trim());
  }

  if (filters?.type?.trim()) {
    params.set("type", filters.type.trim());
  }

  if (filters?.search?.trim()) {
    params.set("search", filters.search.trim());
  }

  const query = params.toString();

  if (query.length > 0) {
    return `${BASE}/cards?${query}`;
  }

  return `${BASE}/cards`;
}

function emptyStats(): StatsResponse {
  return {
    cards: 0,
    characters: 0,
    relics: 0,
    monsters: 0,
    potions: 0,
  };
}

export async function fetchCards(
  fetcher: Fetcher,
  filters?: CardFilters,
): Promise<Card[]> {
  try {
    const response = await fetcher(buildCardsUrl(filters));

    if (!response.ok) {
      throw new Error(
        `fetchCards failed: ${response.status} ${response.statusText}`,
      );
    }

    const payload: unknown = await response.json();
    const rawCards = toRawArray(payload);

    if (rawCards.length > 0) {
      console.log("[api/raw] /cards first item:", rawCards[0]);
    } else {
      console.log("[api/raw] /cards payload:", payload);
    }

    return rawCards
      .map(normalizeCard)
      .filter((card): card is Card => card !== null);
  } catch (error) {
    console.error("[api] fetchCards failed:", error);
    return [];
  }
}

export async function fetchStats(fetcher: Fetcher): Promise<StatsResponse> {
  try {
    const response = await fetcher(`${BASE}/stats`);

    if (!response.ok) {
      throw new Error(
        `fetchStats failed: ${response.status} ${response.statusText}`,
      );
    }

    const payload: unknown = await response.json();
    console.log("[api/raw] /stats payload:", payload);

    if (!isRecord(payload)) {
      return emptyStats();
    }

    return {
      cards: asNumber(payload.cards) ?? ZERO_STATS.cards,
      characters: asNumber(payload.characters) ?? ZERO_STATS.characters,
      relics: asNumber(payload.relics) ?? ZERO_STATS.relics,
      monsters: asNumber(payload.monsters) ?? ZERO_STATS.monsters,
      potions: asNumber(payload.potions) ?? ZERO_STATS.potions,
    };
  } catch (error) {
    console.error("[api] fetchStats failed:", error);
    return emptyStats();
  }
}

export async function fetchCharacters(fetcher: Fetcher): Promise<Character[]> {
  try {
    const response = await fetcher(`${BASE}/characters`);

    if (!response.ok) {
      throw new Error(
        `fetchCharacters failed: ${response.status} ${response.statusText}`,
      );
    }

    const payload: unknown = await response.json();
    const rawCharacters = toRawArray(payload);

    if (rawCharacters.length > 0) {
      console.log("[api/raw] /characters first item:", rawCharacters[0]);
    } else {
      console.log("[api/raw] /characters payload:", payload);
    }

    return rawCharacters
      .map((character, index) => normalizeCharacterItem(character, index))
      .filter((character): character is Character => character !== null);
  } catch (error) {
    console.error("[api] fetchCharacters failed:", error);
    return [];
  }
}
