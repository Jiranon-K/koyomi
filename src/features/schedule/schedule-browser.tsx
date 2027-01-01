"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { entryKey } from "./episode-label";
import { PosterWall } from "./poster-wall";
import type { WallDay } from "./wall";
import { countByOrigin, filterWall, ORIGINS, type Origin, type WallFilter } from "./wall-filter";

const ORIGIN_LABELS: Record<Origin, string> = { all: "All", anime: "Anime", donghua: "Donghua" };
const NO_FILTER: WallFilter = { query: "", origin: "all" };

type OriginChoiceProps = {
  origin: Origin;
  counts: Record<Origin, number>;
  onChoose: (origin: Origin) => void;
};

function OriginChoice({ origin, counts, onChoose }: OriginChoiceProps) {
  return (
    <div role="group" aria-label="Filter by origin" className="grid grid-cols-3">
      {ORIGINS.map((choice) => (
        <Button
          key={choice}
          type="button"
          variant="outline"
          aria-pressed={choice === origin}
          onClick={() => onChoose(choice)}
          className="px-3 not-first:border-l-0 focus-visible:z-10 aria-pressed:bg-foreground aria-pressed:text-background max-sm:gap-1.5 max-sm:px-1 max-sm:tracking-normal"
        >
          {ORIGIN_LABELS[choice]} <span className="tabular-nums">{counts[choice]}</span>
        </Button>
      ))}
    </div>
  );
}

type ScheduleBrowserProps = {
  days: readonly WallDay[];
  today: string;
  actions: Record<string, React.ReactNode>;
};

export function ScheduleBrowser({ days, today, actions }: ScheduleBrowserProps) {
  const [filter, setFilter] = useState(NO_FILTER);
  const searchField = useRef<HTMLInputElement>(null);
  const isFiltering = filter.query.trim() !== "" || filter.origin !== "all";
  const total = days.reduce((sum, day) => sum + day.entries.length, 0);
  const counts = countByOrigin(days, filter.query);
  const shown = counts[filter.origin];

  function showAll() {
    setFilter(NO_FILTER);
    searchField.current?.focus();
  }

  return (
    <>
      <div role="search" className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8">
        <div>
          <Label htmlFor="show-search" className="mb-2">
            Find a show
          </Label>
          <Input
            ref={searchField}
            id="show-search"
            type="search"
            autoComplete="off"
            placeholder="English or original title"
            className="[&::-webkit-search-cancel-button]:grayscale"
            value={filter.query}
            onChange={(event) => setFilter({ ...filter, query: event.target.value })}
          />
        </div>
        <OriginChoice
          origin={filter.origin}
          counts={counts}
          onChoose={(origin) => setFilter({ ...filter, origin })}
        />
      </div>
      <p role="status" className="mt-3 mb-4 label-mono text-muted-foreground">
        {isFiltering ? `Showing ${shown} of ${total} episodes` : `${total} episodes this week`}
      </p>
      <PosterWall
        days={filterWall(days, filter)}
        today={today}
        hideEmptyDays={isFiltering}
        action={(entry) => actions[entryKey(entry)]}
      />
      {isFiltering && shown === 0 ? (
        <div className="py-12">
          <p className="font-display text-3xl">No show matches.</p>
          <p className="mt-2 text-muted-foreground">
            Try another title, or go back to the whole week.
          </p>
          <Button type="button" variant="outline" className="mt-6" onClick={showAll}>
            Show all
          </Button>
        </div>
      ) : null}
    </>
  );
}
