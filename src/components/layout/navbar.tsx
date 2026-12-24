"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Close the mobile menu on route change and on Escape.
  React.useEffect(() => setOpen(false), [pathname]);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        className="container flex h-[4.5rem] items-center justify-between gap-3"
        aria-label="Primary"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center rounded-md px-3.5 font-semibold transition-colors hover:bg-accent",
                  isActive(item.href) &&
                    "underline decoration-sun decoration-[3px] underline-offset-[7px]"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          {/* Always visible at every size: it's the main thing to do here. */}
          <Button asChild className="px-4 sm:px-5">
            <Link href="/register">
              <span className="sm:hidden">Sign up</span>
              <span className="hidden sm:inline">Sign up free</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="-mr-2 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="!size-6" /> : <Menu className="!size-6" />}
          </Button>
        </div>
      </nav>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-border bg-background lg:hidden"
        >
          <ul className="container pb-5 pt-1">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-rule">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex py-3.5 font-display text-2xl font-bold",
                    isActive(item.href) && "text-primary"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center justify-between pt-3 text-muted-foreground sm:hidden">
              Light or dark
              <ThemeToggle />
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
