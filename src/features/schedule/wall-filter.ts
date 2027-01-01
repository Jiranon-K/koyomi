import type { WallDay, WallEntry } from "./wall";

export const ORIGINS = ["all", "anime", "donghua"] as const;
export type Origin = (typeof ORIGINS)[number];

export type WallFilter = { query: string; origin: Origin };

function searchable(text: string): string {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

function searchWords(query: string): string[] {
  return query.split(/\s+/).map(searchable).filter(Boolean);
}

function matchesWords(entry: WallEntry, words: readonly string[]): boolean {
  const titles = `${searchable(entry.title)} ${searchable(entry.englishTitle ?? "")}`;
  return words.every((word) => titles.includes(word));
}

function isFrom(entry: WallEntry, origin: Origin): boolean {
  return origin === "all" || entry.donghua === (origin === "donghua");
}

export function filterWall(days: readonly WallDay[], { query, origin }: WallFilter): WallDay[] {
  const words = searchWords(query);
  return days.map(({ day, entries }) => ({
    day,
    entries: entries.filter((entry) => isFrom(entry, origin) && matchesWords(entry, words)),
  }));
}

export function countByOrigin(days: readonly WallDay[], query: string): Record<Origin, number> {
  const count = (origin: Origin) =>
    filterWall(days, { query, origin }).reduce((total, day) => total + day.entries.length, 0);
  return { all: count("all"), anime: count("anime"), donghua: count("donghua") };
}
