import Link from "next/link";
import { KoyomiMark } from "@/components/koyomi-mark";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { currentSession } from "@/features/auth/session";
import { SCHEDULE_PATH } from "@/features/schedule/paths";
import { cachedWeekSchedule } from "@/features/schedule/sync";

import { SpotlightHero } from "./_spotlight/spotlight";
import { type LandingLinks, landingLinks, nextSpotlight } from "./_spotlight/preview";
import { SiteMenu } from "./_spotlight/site-menu";

const HEADER_LINK =
  "hidden underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 sm:inline";

function SpotlightHeader({ links }: { links: LandingLinks }) {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 sm:px-9 sm:py-7 [&>*]:pointer-events-auto">
      <Link href="/" className="outline-none focus-visible:ring-3 focus-visible:ring-ring">
        <KoyomiMark className="w-[clamp(8.5rem,21vw,19rem)] text-foreground [filter:drop-shadow(0_0_2px_var(--background))_drop-shadow(0_0_3px_var(--background))]" />
        <span className="mt-3 ml-2 hidden w-fit bg-background px-2 py-1 label-mono font-medium tracking-[.15em] sm:block">
          Seasonal anime tracker
        </span>
      </Link>
      <nav
        aria-label="Main"
        className="flex items-center gap-7 bg-background px-3.5 py-3 font-mono text-xs leading-4 font-medium tracking-widest text-foreground uppercase sm:px-6 sm:py-[18px]"
      >
        <Link href={links.schedule.href} className={HEADER_LINK}>
          {links.schedule.label}
        </Link>
        <Button asChild variant="ghost" size="sm" className="hidden px-0 sm:inline-flex">
          <Link href={links.account.href}>{links.account.label}</Link>
        </Button>
        <span aria-hidden className="hidden h-6 w-px bg-current opacity-40 sm:block" />
        <SiteMenu links={links.menu} />
      </nav>
    </header>
  );
}

function Intro({ links }: { links: LandingLinks }) {
  return (
    <div className="relative border-t-[5px] border-primary bg-background px-4 py-[23px] text-foreground sm:px-[26px] lg:absolute lg:right-[42px] lg:bottom-10 lg:w-[min(426px,40vw)]">
      <Reveal slideOnly>
        <h1 className="font-display text-[clamp(2.25rem,3vw,2.6875rem)] leading-[0.95] tracking-[-0.035em]">
          Your anime, <em>on Thai time.</em>
        </h1>
        <p className="mt-3 mb-[19px] text-[17px] leading-[1.45]">
          Follow this season’s shows and get a LINE digest at 09:00 on days they air.
        </p>
        <div className="flex flex-wrap gap-3 max-sm:[&_a]:flex-1 max-sm:[&_a]:px-2">
          <Button asChild size="lg">
            <Link href={links.primary.href}>{links.primary.label}</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={SCHEDULE_PATH}>See this week</Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}

export default async function Home() {
  const now = new Date();
  const [session, week] = await Promise.all([
    currentSession(),
    cachedWeekSchedule(now).catch(() => null),
  ]);
  const links = landingLinks(session !== null);
  const entry = week ? nextSpotlight(week.days, now) : null;

  return (
    <div className="relative flex min-h-svh flex-col">
      <SpotlightHeader links={links} />
      <main className="relative flex flex-1 flex-col lg:block lg:min-h-[max(100svh,39rem)]">
        <SpotlightHero entry={entry} primary={links.primary} />
        <Intro links={links} />
      </main>
    </div>
  );
}
