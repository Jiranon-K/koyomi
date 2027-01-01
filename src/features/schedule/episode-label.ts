import type { ScheduleEntry } from "./service";

export function episodeLabel(entry: ScheduleEntry): string {
  return entry.firstEpisodeNumber === null
    ? `Episode ${entry.episodeNumber}`
    : `Episodes ${entry.firstEpisodeNumber}–${entry.episodeNumber}`;
}

type Titled = Pick<ScheduleEntry, "title" | "englishTitle">;

export function showTitles(show: Titled): { main: string; other: string | null } {
  return show.englishTitle
    ? { main: show.englishTitle, other: show.title }
    : { main: show.title, other: null };
}

export function delayNote(entry: ScheduleEntry): string | null {
  const reason = entry.delayedText?.trim();
  return reason && reason.toLowerCase() !== "delayed" ? reason : null;
}

export function entryKey(entry: ScheduleEntry): string {
  return `${entry.showRoute}#${entry.episodeNumber}`;
}
