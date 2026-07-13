"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/cv", label: "CV" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          Andreu<span className="text-accent">.</span>
        </Link>
        <ul className="flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-4 py-1.5 text-sm transition-colors ${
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
          <li>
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
