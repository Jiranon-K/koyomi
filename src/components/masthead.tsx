import Link from "next/link";

import { KoyomiMark } from "./koyomi-mark";

export function Masthead({ children }: { children?: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between border-b border-foreground px-4 py-1.5 label-mono sm:px-10">
      <Link
        href="/"
        className="flex min-h-11 items-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <KoyomiMark className="w-20 text-foreground sm:w-24" />
      </Link>
      <div className="flex items-center gap-2 [&_a]:min-h-11 [&_button]:size-11">{children}</div>
    </header>
  );
}
