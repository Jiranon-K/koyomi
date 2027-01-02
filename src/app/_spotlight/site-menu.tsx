import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { BRAND } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";

import type { NavLink } from "./preview";
import { SideDrawer } from "./side-drawer";

export function SiteMenu({ links }: { links: NavLink[] }) {
  return (
    <SideDrawer
      side="right"
      label={BRAND.name}
      title="Menu"
      description="Pages and display settings."
      trigger={
        <button
          type="button"
          className="flex min-h-11 items-center gap-3 font-medium uppercase outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Menu
          <span aria-hidden className="h-2.5 w-[29px] border-y-[1.5px] border-current" />
        </button>
      }
    >
      <nav aria-label="Menu">
        <ul className="border-t border-foreground">
          {links.map((link) => (
            <li key={link.href} className="border-b border-border">
              <Link
                href={link.href}
                className="flex items-center justify-between gap-4 py-4 font-display text-3xl leading-none outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {link.label}
                <ArrowRightIcon aria-hidden className="size-5" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center justify-between border-y border-foreground py-2 [&_button]:size-11">
        <span className="label-mono font-medium">Theme</span>
        <ThemeToggle />
      </div>
    </SideDrawer>
  );
}
