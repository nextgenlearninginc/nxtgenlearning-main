import * as React from "react";
import Link from "next/link";

import { siteConfig, footerNav } from "@/lib/site";
import { Logo } from "@/components/layout/logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container py-14">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[38ch] text-muted-foreground">
              Free online math and English tutoring, run by student volunteers.
            </p>
            <p className="mt-4 flex flex-col items-start gap-1">
              <a href={`mailto:${siteConfig.email}`} className="link">
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.links.instagram}
                className="link"
                target="_blank"
                rel="noopener noreferrer"
              >
                @nextgenlearninginc on Instagram
              </a>
            </p>
          </div>

          <FooterColumn title="Programs" links={footerNav.programs} />
          <FooterColumn title="Organization" links={footerNav.organization} />
          <FooterColumn title="Legal" links={footerNav.legal} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-base text-muted-foreground lg:flex-row lg:justify-between">
          <p className="max-w-[72ch]">
            <strong className="font-semibold text-foreground">Safety concern?</strong>{" "}
            If anything about a session or a volunteer worries you, email{" "}
            <a href={`mailto:${siteConfig.safetyEmail}`} className="underline underline-offset-4 hover:text-foreground">
              {siteConfig.safetyEmail}
            </a>
            . We treat it as a priority.
          </p>
          <p className="shrink-0">© {year} {siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-block py-1.5 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
