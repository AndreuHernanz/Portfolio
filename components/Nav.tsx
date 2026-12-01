"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Work" },
  { href: "/cv", label: "CV" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 [view-transition-name:site-nav] border-b border-border bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="whitespace-nowrap font-semibold tracking-tight">
          Andreu Hernanz
        </Link>
        <ul className="flex items-center gap-1">
          {links.map((link) => {
            const active =
              link.href === "/#projects" ? pathname.startsWith("/projects") : pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-2.5 py-1.5 text-sm transition-colors sm:px-4 ${
                    active
                      ? "bg-surface-2 text-text"
                      : "text-muted hover:text-text"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="hidden sm:block">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="ml-1 border border-border px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-text"
            >
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
