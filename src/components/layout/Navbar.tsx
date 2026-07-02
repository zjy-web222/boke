"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-xl">
      <nav
        className="flex h-16 w-full items-center justify-between px-4 md:px-6"
        aria-label="主导航"
      >
        <Link
          href="/"
          className="text-sm font-semibold tracking-wide text-neutral-100 transition hover:text-white"
        >
          {siteConfig.name}
        </Link>

        <ul className="flex items-center gap-1">
          {siteConfig.nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition",
                    isActive
                      ? "bg-neutral-100 text-neutral-950"
                      : "text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
