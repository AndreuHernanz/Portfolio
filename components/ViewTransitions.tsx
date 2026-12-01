"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type ReactNode, type CSSProperties } from "react";

/* Shared-element page transitions between the project list and the case
   studies, built on the browser's View Transitions API.

   - Elements that should morph between pages carry `data-vt="cover|title"` and
     `data-vt-key="<slug>"`. Right before each snapshot only the matching,
     on-screen elements get a `view-transition-name`, so names never collide.
   - Forward navigation goes through `navigate()` (used by <TransitionLink>).
   - Back/forward buttons: the popstate event is held until the old page has
     been snapshotted, then handed to Next's router.
   - Returning to the list from a project scrolls straight to that project's
     card (see `takeReturn()` in components/Projects.tsx).
   Browsers without the API, and reduced-motion users, navigate normally. */

let router: ((href: string, scroll: boolean) => void) | null = null;
let busy = false;
let resolvePending: (() => void) | null = null;
let returning: string | null = null;
let returnHandled = false;
let lastFrom: string | null = null;
const scrollByPath = new Map<string, number>();

const projectSlug = (path: string) => path.match(/^\/projects\/([^/?#]+)/)?.[1] ?? null;

/** The project whose card we're returning to, if any (read during render). */
export const peekReturn = () => returning;

/** Claims the return target; the caller takes care of scrolling to it. */
export function takeReturn() {
  const slug = returning;
  returning = null;
  if (slug) returnHandled = true;
  return slug;
}

function nameShared(slug: string | null) {
  const used = new Set<string>();
  document.querySelectorAll<HTMLElement>("[data-vt]").forEach((el) => {
    const name = `vt-${el.dataset.vt}`;
    const r = el.getBoundingClientRect();
    const onScreen = r.bottom > 0 && r.top < window.innerHeight;
    const match = slug !== null && el.dataset.vtKey === slug && onScreen && !used.has(name);
    el.style.viewTransitionName = match ? name : "";
    if (match) used.add(name);
  });
}

function run(from: string, to: string, popped: boolean, update: () => void) {
  if (from === to) return update();

  scrollByPath.set(from, window.scrollY);
  lastFrom = from;
  returnHandled = false;
  returning = to === "/" ? projectSlug(from) : null;

  const finishScroll = () => {
    // Back/forward: put the page where it was, unless the list already
    // scrolled to the card we came from.
    if (popped && !returnHandled) window.scrollTo({ top: scrollByPath.get(to) ?? 0, behavior: "instant" });
    returning = null;
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce || busy) {
    resolvePending = finishScroll;
    return update();
  }

  // Shared elements only between the list and a project, not project → project.
  const a = projectSlug(from);
  const b = projectSlug(to);
  const slug = a && b ? null : (a ?? b);

  busy = true;
  nameShared(slug);
  const root = document.documentElement;
  root.classList.add("vt-active");

  const transition = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const done = () => {
          resolvePending = null;
          finishScroll();
          nameShared(slug);
          resolve();
        };
        resolvePending = done;
        setTimeout(() => resolvePending === done && done(), 2500);
        update();
      }),
  );
  transition.finished.finally(() => {
    root.classList.remove("vt-active");
    nameShared(null);
    busy = false;
  });
}

/** Client-side navigation with a view transition. */
export function navigate(href: string, { scroll = true } = {}) {
  const url = new URL(href, window.location.href);
  run(window.location.pathname, url.pathname, false, () => router?.(href, scroll));
}

/** Mounted once in the root layout. */
export function ViewTransitions() {
  const pathname = usePathname();
  const nextRouter = useRouter();
  const current = useRef(pathname);

  useEffect(() => {
    router = (href, scroll) => nextRouter.push(href, { scroll });
  }, [nextRouter]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const onPop = (e: PopStateEvent) => {
      if ((e as PopStateEvent & { vt?: boolean }).vt) return;
      const to = window.location.pathname;
      if (to === current.current) return;
      // Hold Next's handler until the old page is captured, then replay.
      e.stopImmediatePropagation();
      const state = e.state;
      run(current.current, to, true, () => {
        const replay = new PopStateEvent("popstate", { state }) as PopStateEvent & { vt?: boolean };
        replay.vt = true;
        window.dispatchEvent(replay);
      });
    };
    window.addEventListener("popstate", onPop, { capture: true });
    return () => window.removeEventListener("popstate", onPop, { capture: true });
  }, []);

  // The new page has committed (children's layout effects, including the
  // scroll to the returning card, already ran): take the new snapshot.
  useEffect(() => {
    current.current = pathname;
    resolvePending?.();
  }, [pathname]);

  return null;
}

function isPlainClick(e: MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;
}

export function TransitionLink({
  href,
  className,
  style,
  children,
  id,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Link
      href={href}
      id={id}
      className={className}
      style={style}
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </Link>
  );
}

/** "All projects": steps back when we came from the list, otherwise opens the
    list scrolled to this project's card. */
export function BackLink({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href="/#projects"
      className={className}
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        if (lastFrom === "/" && projectSlug(window.location.pathname) === slug) window.history.back();
        else navigate("/", { scroll: false });
      }}
    >
      {children}
    </Link>
  );
}
