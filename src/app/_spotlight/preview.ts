import { DASHBOARD_PATH, SIGN_IN_PATH, SIGN_UP_PATH } from "@/features/auth/paths";
import { SCHEDULE_PATH } from "@/features/schedule/paths";

import { formatAirTime } from "@/features/schedule/day-window";
import { episodeLabel } from "@/features/schedule/episode-label";
import type { ScheduleDay } from "@/features/schedule/service";

export const SPOTLIGHT_PREVIEW = {
  preview: true,
  title: "Clockwork Orchard",
  cover: "/images/clockwork-orchard.webp",
  episode: "Episode 04",
  thaiTime: "20:00",
  japanTime: "22:00 JST",
  date: "Schedule preview",
  japanDate: "",
};

export type Spotlight = typeof SPOTLIGHT_PREVIEW;

export function nextSpotlight(days: ScheduleDay[], now: Date): Spotlight | null {
  const entry = days
    .flatMap((day) => day.entries)
    .find((item) => item.coverUrl && !item.delayed && new Date(item.airAt) > now);
  if (!entry?.coverUrl) return null;
  const air = new Date(entry.airAt);
  const dateOptions = { month: "short", day: "numeric", weekday: "short" } as const;
  return {
    preview: false,
    title: entry.title,
    cover: entry.coverUrl,
    episode: episodeLabel(entry),
    thaiTime: formatAirTime(air),
    japanTime:
      air.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
      }) + " JST",
    date: air.toLocaleDateString("en-GB", { ...dateOptions, timeZone: "Asia/Bangkok" }),
    japanDate: air.toLocaleDateString("en-GB", { ...dateOptions, timeZone: "Asia/Tokyo" }),
  };
}

export type NavLink = { href: string; label: string };

export type LandingLinks = {
  schedule: NavLink;
  account: NavLink;
  primary: NavLink;
  menu: NavLink[];
};

const SCHEDULE_LINK: NavLink = { href: SCHEDULE_PATH, label: "Schedule" };

export function landingLinks(signedIn: boolean): LandingLinks {
  if (signedIn) {
    const myWeek = { href: DASHBOARD_PATH, label: "My week" };
    return {
      schedule: SCHEDULE_LINK,
      account: myWeek,
      primary: { href: DASHBOARD_PATH, label: "Open my week" },
      menu: [SCHEDULE_LINK, myWeek],
    };
  }
  const signIn = { href: SIGN_IN_PATH, label: "Sign in" };
  const createAccount = { href: SIGN_UP_PATH, label: "Create account" };
  return {
    schedule: SCHEDULE_LINK,
    account: signIn,
    primary: createAccount,
    menu: [SCHEDULE_LINK, signIn, createAccount],
  };
}
