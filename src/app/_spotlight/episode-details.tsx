import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SCHEDULE_PATH } from "@/features/schedule/paths";

import { type NavLink, type Spotlight } from "./preview";
import { SideDrawer } from "./side-drawer";

export function EpisodeDetails({
  className,
  primary,
  show,
}: {
  className: string | undefined;
  primary: NavLink;
  show: Spotlight;
}) {
  const details = [
    { term: show.episode.split(" ")[0], value: show.episode.replace(/^Episodes? /, "") },
    { term: "Thai time", value: `${show.thaiTime} Bangkok` },
    {
      term: "Japan broadcast",
      value: [show.japanDate, show.japanTime].filter(Boolean).join(" · "),
    },
    { term: "Reminder", value: "LINE digest at 09:00 that day" },
  ] as const;

  return (
    <SideDrawer
      side="left"
      label={!show.preview ? show.date : "Fictional preview"}
      title={show.title}
      description={
        show.japanDate
          ? "Broadcast times in Bangkok and Japan."
          : "This example shows how Koyomi displays broadcast times."
      }
      trigger={
        <button type="button" className={className}>
          <span
            aria-hidden
            className="size-9 bg-primary text-center font-sans text-2xl leading-9 text-primary-foreground"
          >
            +
          </span>
          <span className="bg-background px-3.5 py-2.5 text-foreground">Episode details</span>
        </button>
      }
    >
      <dl className="border-t border-foreground">
        {details.map((detail) => (
          <div
            key={detail.term}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border py-3"
          >
            <dt className="label-mono font-medium text-muted-foreground">{detail.term}</dt>
            <dd className="ms-auto text-right wrap-anywhere">{detail.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3 [&_a]:flex-1">
        <Button asChild size="lg">
          <Link href={primary.href}>{primary.label}</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={SCHEDULE_PATH}>See this week</Link>
        </Button>
      </div>
    </SideDrawer>
  );
}
