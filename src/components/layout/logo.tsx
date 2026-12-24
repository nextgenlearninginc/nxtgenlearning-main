import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** Three steps going up: the level staircase in miniature. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={cn("h-9 w-9 shrink-0", className)}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="7" fill="#1a3dd1" />
      <path d="M7 21h7.4v8H7z" fill="#fff" fillOpacity=".55" />
      <path d="M14.4 14.5h7.2V29h-7.2z" fill="#fff" />
      <path d="M21.6 7H29v22h-7.4z" fill="#ffc929" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 rounded-md", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <LogoMark />
      <span className="font-display text-xl font-bold leading-none tracking-[-0.01em]">
        NextGen <span className="max-[359px]:hidden">Learning</span>
      </span>
    </Link>
  );
}
