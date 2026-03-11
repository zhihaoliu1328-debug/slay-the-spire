export type NavUrl = "/" | "/cards" | "/map" | "/about";

export interface NavItem {
  id: number;
  label: string;
  url: NavUrl;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 1, label: "Home", url: "/" },
  { id: 2, label: "Cards", url: "/cards" },
  { id: 3, label: "Map", url: "/map" },
  { id: 4, label: "About", url: "/about" },
];

export type Card = {
  id: string;
  name: string;
  character: string;
  rarity: "COMMON" | "UNCOMMON" | "RARE" | "SPECIAL";
  type: "ATTACK" | "SKILL" | "POWER" | "STATUS" | "CURSE";
  description: string;
  cost: number | null;
  image_url?: string;
};

export type ApiResponse<T> = {
  data: T[];
  total: number;
};

export type StatsResponse = {
  cards: number;
  characters: number;
  relics: number;
  monsters: number;
  potions: number;
};

export type RarityFilter = "ALL" | "COMMON" | "UNCOMMON" | "RARE";

export type CharacterFilter =
  | "ALL"
  | "IRONCLAD"
  | "SILENT"
  | "DEFECT"
  | "NECROBINDER"
  | "REGENT";

export type CharacterCode = Exclude<CharacterFilter, "ALL">;

export type Character = {
  id: number;
  code: CharacterCode;
  name: string;
  description: string;
  image_url?: string;
  card_count?: number;
};

export type HomeStatItem = {
  id: number;
  label: string;
  value: number;
};

export type HomeCharacterCard = {
  id: number;
  name: string;
  color: CharacterCode;
  card_count: number;
};

export type CardTypeFilter =
  | "ALL"
  | "ATTACK"
  | "SKILL"
  | "POWER"
  | "STATUS"
  | "CURSE";

export type CharacterLocation = {
  id: number;
  name: string;
  description: string;
  lngLat: [number, number];
  cardCount: number;
};
