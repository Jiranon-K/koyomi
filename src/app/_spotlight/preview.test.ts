import { expect, test } from "vitest";
import { nextSpotlight } from "./preview";

const now = new Date("2026-06-01T15:00:00Z");
const entry = {
  showRoute: "show",
  title: "Summer",
  englishTitle: null,
  donghua: false,
  coverUrl: "/image.webp",
  episodeNumber: 6,
  firstEpisodeNumber: 5,
  airAt: "2026-06-01T15:30:00Z",
  delayed: false,
  delayedText: null,
};

test("spotlight skips aired, delayed and coverless slots and labels midnight in Japan", () => {
  const entries = [
    { ...entry, airAt: now.toISOString() },
    { ...entry, delayed: true },
    { ...entry, coverUrl: null },
  ];
  expect(nextSpotlight([{ day: "2026-06-01", entries }], now)).toBeNull();
  expect(nextSpotlight([{ day: "2026-06-01", entries: [...entries, entry] }], now)).toMatchObject({
    title: "Summer",
    cover: "/image.webp",
    episode: "Episodes 5–6",
    thaiTime: "22:30",
    japanTime: "00:30 JST",
    date: expect.stringMatching(/^Mon,? 1 Jun$/),
    japanDate: expect.stringMatching(/^Tue,? 2 Jun$/),
  });
});
