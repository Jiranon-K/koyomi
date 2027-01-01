"use client";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { EpisodeDetails } from "./episode-details";
import { SPOTLIGHT_PREVIEW, type Spotlight, type NavLink } from "./preview";
import styles from "./spotlight.module.css";

function SchedulePreview({ show }: { show: Spotlight }) {
  const split = show.title.lastIndexOf(" ") + 1;
  return (
    <section
      aria-label="Anime spotlight"
      className="relative px-4 pb-8 text-scrim-foreground sm:px-[42px] sm:pb-10 lg:pr-[calc(min(426px,40vw)+84px)]"
    >
      <Reveal slideOnly>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2 label-mono font-medium">
          <span className="bg-primary px-2.5 py-[5px] text-primary-foreground">
            {!show.preview ? "Coming up" : "Summer spotlight"}
          </span>
          <span>
            {show.date} &nbsp;/&nbsp; {show.episode}
          </span>
        </div>
        <p
          data-testid="spotlight-title"
          className="mt-4 mb-7 line-clamp-2 pb-2 font-display text-[min(14vw,4rem)] leading-[0.87] tracking-[-0.035em] wrap-anywhere lg:text-[min(7.5vw,7.1875rem)] xl:text-[min(8vw,7.1875rem)]"
        >
          {show.title.slice(0, split)}
          <em>{show.title.slice(split)}</em>
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-[22px]">
          <time
            dateTime={show.thaiTime}
            className="font-mono text-[clamp(2.25rem,3.4vw,3.0625rem)] leading-none tracking-[-0.055em]"
          >
            {show.thaiTime}
          </time>
          <p className="label-mono font-medium">
            Bangkok
            <br />
            Thai time
          </p>
          <span aria-hidden className="h-6 w-px bg-current opacity-40" />
          <p className="label-mono font-medium">
            {show.japanTime}
            <br />
            {!show.preview && show.japanDate !== show.date ? show.japanDate : "Japan broadcast"}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export function SpotlightHero({ entry, primary }: { entry: Spotlight | null; primary: NavLink }) {
  const [failed, setFailed] = useState<string | null>(null);
  const live = entry && entry.cover !== failed;
  const show = live ? entry : SPOTLIGHT_PREVIEW;
  return (
    <div className="relative isolate flex min-h-[36rem] flex-1 flex-col justify-end overflow-hidden sm:min-h-[43rem] lg:absolute lg:inset-0 lg:min-h-0">
      <div aria-hidden className={styles.art}>
        <div className={live ? "absolute inset-0" : styles.stage}>
          <Image
            src={show.cover}
            onError={live ? () => setFailed(show.cover) : undefined}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) max(100vw, 160vh), 1180px"
            className={live ? "object-cover object-[center_28%]" : "object-cover"}
          />
        </div>
      </div>
      <div aria-hidden className={live ? styles.coverShade : styles.shade} />
      <div className={styles.pinLayer}>
        <div className={styles.stage}>
          <EpisodeDetails show={show} className={styles.pin} primary={primary} />
        </div>
      </div>
      <SchedulePreview show={show} />
    </div>
  );
}
