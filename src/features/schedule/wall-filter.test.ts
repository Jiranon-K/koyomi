import { describe, expect, it } from "vitest";

import type { WallDay, WallEntry } from "./wall";
import { countByOrigin, filterWall } from "./wall-filter";

function entry(title: string, englishTitle: string | null = null, donghua = false): WallEntry {
  return {
    showRoute: title,
    title,
    englishTitle,
    donghua,
    coverUrl: null,
    episodeNumber: 1,
    firstEpisodeNumber: null,
    airAt: "2026-10-03T12:00:00.000Z",
    delayed: false,
    delayedText: null,
    aired: false,
    followed: false,
  };
}

const APOTHECARY = "Kusuriya no Hitorigoto 3rd Season";
const REZERO = "Re:Zero kara Hajimeru Isekai Seikatsu 4";
const POKEMON = "Pokémon Horizons: The Series";
const SOUL_LAND = "Douluo Dalu 2: Jueshi Tangmen";

const DAYS: WallDay[] = [
  {
    day: "2026-10-03",
    entries: [
      entry(APOTHECARY, "The Apothecary Diaries 3rd Season"),
      entry(SOUL_LAND, "Soul Land 2: Peerless Tang Sect", true),
    ],
  },
  {
    day: "2026-10-04",
    entries: [
      entry(REZERO, "Re:Zero - Starting Life in Another World 4"),
      entry(POKEMON),
      entry("薬屋のひとりごと"),
    ],
  },
];

function found(query: string, origin: "all" | "anime" | "donghua" = "all") {
  return filterWall(DAYS, { query, origin }).flatMap((day) =>
    day.entries.map((item) => item.title),
  );
}

describe("filterWall", () => {
  it("gives the whole week back when nothing is asked", () => {
    expect(filterWall(DAYS, { query: "  ", origin: "all" })).toEqual(DAYS);
  });

  it.each([
    ["the English title", "apothecary", APOTHECARY],
    ["the title the source leads with", "kusuriya", APOTHECARY],
    ["any case", "SOUL LAND", SOUL_LAND],
    ["no punctuation", "rezero", REZERO],
    ["other punctuation", "re-zero", REZERO],
    ["a missing accent", "pokemon", POKEMON],
    ["words that are not side by side", "soul tang", SOUL_LAND],
    ["another script", "薬屋", "薬屋のひとりごと"],
  ])("finds a show by %s", (_, query, title) => {
    expect(found(query)).toEqual([title]);
  });

  it("needs every word to match", () => {
    expect(found("soul apothecary")).toEqual([]);
  });

  it("keeps only one origin, together with the search", () => {
    expect(found("", "donghua")).toEqual([SOUL_LAND]);
    expect(found("", "anime")).not.toContain(SOUL_LAND);
    expect(found("soul", "anime")).toEqual([]);
  });

  it("keeps every day, also one left with nothing", () => {
    expect(
      filterWall(DAYS, { query: "soul", origin: "all" }).map(({ day, entries }) => [
        day,
        entries.length,
      ]),
    ).toEqual([
      ["2026-10-03", 1],
      ["2026-10-04", 0],
    ]);
  });
});

describe("countByOrigin", () => {
  it("counts what each choice would show for the search", () => {
    expect(countByOrigin(DAYS, "")).toEqual({ all: 5, anime: 4, donghua: 1 });
    expect(countByOrigin(DAYS, "soul")).toEqual({ all: 1, anime: 0, donghua: 1 });
  });
});
