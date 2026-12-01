"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryGroup, MediaItem } from "@/lib/media";
import { AutoVideo } from "@/components/AutoVideo";
import { Reveal } from "@/components/Reveal";

/* Project gallery. Each section is split into runs of the same kind of media
   (desktop screens, phone screens, ad units, videos) and each run gets the
   layout that suits it. Clicking anything opens a lightbox that walks through
   every item on the page. */

type Run = { kind: "wide" | "tall" | "phone" | "video-wide" | "video-tall"; items: MediaItem[] };

function layoutOf(item: MediaItem): Run["kind"] {
  if (item.kind === "video") return item.w >= item.h ? "video-wide" : "video-tall";
  if (item.kind === "mobile") return "phone";
  if (item.kind === "ad") return item.w >= item.h ? "wide" : "tall";
  return item.w >= item.h ? "wide" : "tall";
}

function toRuns(items: MediaItem[]): Run[] {
  const runs: Run[] = [];
  for (const item of items) {
    const kind = layoutOf(item);
    const last = runs[runs.length - 1];
    if (last && last.kind === kind) last.items.push(item);
    else runs.push({ kind, items: [item] });
  }
  return runs;
}

export function Gallery({ groups }: { groups: GalleryGroup[] }) {
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const indexOf = useMemo(() => new Map(flat.map((m, i) => [m.src, i])), [flat]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="space-y-28">
        {groups.map((group) => (
          <section key={group.title}>
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{group.title}</h3>
                {group.description && <p className="mt-2 text-muted">{group.description}</p>}
              </div>
              <span className="text-sm tabular-nums text-muted">
                {group.items.length} {group.items.length === 1 ? "item" : "items"}
              </span>
            </Reveal>

            <div className="space-y-8">
              {toRuns(group.items).map((run, r) => (
                <RunView
                  key={r}
                  run={run}
                  onOpen={(item) => setOpen(indexOf.get(item.src) ?? 0)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {open !== null && (
        <Lightbox items={flat} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
      )}
    </>
  );
}

function RunView({ run, onOpen }: { run: Run; onOpen: (item: MediaItem) => void }) {
  const { kind, items } = run;

  if (kind === "wide") {
    // A lone screenshot, or the first of an odd run, gets the full width; the
    // rest go in pairs.
    const hero = items.length % 2 === 1;
    return (
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % 2) * 90} className={hero && i === 0 ? "md:col-span-2" : ""}>
            <Tile item={item} onOpen={onOpen} sizes={hero && i === 0 ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"} />
          </Reveal>
        ))}
      </div>
    );
  }

  if (kind === "phone") {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % 4) * 80}>
            <Tile item={item} onOpen={onOpen} sizes="(min-width: 1024px) 25vw, 50vw" />
          </Reveal>
        ))}
      </div>
    );
  }

  if (kind === "tall") {
    return (
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item, i) => (
          <Reveal key={item.src} delay={(i % 5) * 70}>
            <Tile item={item} onOpen={onOpen} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" compact />
          </Reveal>
        ))}
      </div>
    );
  }

  const tall = kind === "video-tall";
  const loneWide = !tall && items.length % 2 === 1;
  return (
    <div className={`grid gap-x-6 gap-y-10 ${tall ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "md:grid-cols-2"}`}>
      {items.map((item, i) => (
        <Reveal key={item.src} delay={(i % 4) * 80} className={loneWide && i === 0 ? "md:col-span-2" : ""}>
          <VideoTile item={item} onOpen={onOpen} compact={tall} />
        </Reveal>
      ))}
    </div>
  );
}

function Frame({ children, item }: { children: React.ReactNode; item: MediaItem }) {
  return (
    <div
      className="relative overflow-hidden border border-border bg-surface transition-[border-color,box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:border-project group-hover:shadow-[0_24px_60px_-28px_var(--color-project)]"
      style={{ aspectRatio: `${item.w} / ${item.h}` }}
    >
      {children}
    </div>
  );
}

function Tile({
  item,
  onOpen,
  sizes,
  compact = false,
}: {
  item: MediaItem;
  onOpen: (item: MediaItem) => void;
  sizes: string;
  compact?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <figure>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-project"
        aria-label={`Open: ${item.caption}`}
      >
        <Frame item={item}>
          {!loaded && <div className="shimmer absolute inset-0" />}
          <Image
            src={item.src}
            alt={item.caption}
            width={item.w}
            height={item.h}
            sizes={sizes}
            onLoad={() => setLoaded(true)}
            className={`h-full w-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-[1.025] ${loaded ? "opacity-100" : "opacity-0"}`}
          />
          <span className="pointer-events-none absolute right-3 top-3 border border-border bg-bg/80 px-2 py-1 text-xs text-text opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
            Expand ⤢
          </span>
        </Frame>
      </button>
      <figcaption className={`mt-3 leading-snug text-muted ${compact ? "text-xs" : "text-sm"}`}>
        {item.caption}
      </figcaption>
    </figure>
  );
}

function VideoTile({
  item,
  onOpen,
  compact,
}: {
  item: MediaItem;
  onOpen: (item: MediaItem) => void;
  compact: boolean;
}) {
  return (
    <figure>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="group block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-project"
        aria-label={`Open video: ${item.caption}`}
      >
        <Frame item={item}>
          <AutoVideo src={item.src} poster={item.poster} label={item.caption} className="h-full w-full object-cover" />
          <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 border border-border bg-bg/80 px-2 py-1 text-xs text-text backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-project" />
            Live capture
          </span>
        </Frame>
      </button>
      <figcaption className={`mt-3 leading-snug text-muted ${compact ? "text-xs" : "text-sm"}`}>
        {item.caption}
      </figcaption>
    </figure>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: MediaItem[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const item = items[index];
  const go = useCallback(
    (step: number) => onIndex((index + step + items.length) % items.length),
    [index, items.length, onIndex],
  );
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [go, onClose]);

  // Preload the neighbours so arrowing through feels instant.
  useEffect(() => {
    for (const step of [1, -1]) {
      const next = items[(index + step + items.length) % items.length];
      if (next.kind !== "video") {
        const img = new window.Image();
        img.src = next.src;
      }
    }
  }, [index, items]);

  const tall = item.h > item.w;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      className="fade-in fixed inset-0 z-[100] flex flex-col bg-bg/95 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm text-muted" onClick={(e) => e.stopPropagation()}>
        <span className="tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="border border-border px-3 py-1.5 text-text transition-colors hover:border-project hover:text-project"
        >
          Close ✕
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <div key={item.src} className="lightbox-in flex max-h-full items-center justify-center" onClick={(e) => e.stopPropagation()}>
          {item.kind === "video" ? (
            <video
              src={item.src}
              poster={item.poster}
              autoPlay
              muted
              loop
              playsInline
              controls
              className={`max-h-[78vh] border border-border ${tall ? "w-auto" : "w-full max-w-6xl"}`}
            />
          ) : (
            <Image
              src={item.src}
              alt={item.caption}
              width={item.w}
              height={item.h}
              sizes="100vw"
              quality={90}
              className="max-h-[78vh] w-auto border border-border object-contain"
              priority
            />
          )}
        </div>

        <NavButton side="left" onClick={() => go(-1)} />
        <NavButton side="right" onClick={() => go(1)} />
      </div>

      <p className="mx-auto max-w-3xl px-6 py-6 text-center text-sm text-text/90 sm:text-base" onClick={(e) => e.stopPropagation()}>
        {item.caption}
      </p>
    </div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Previous" : "Next"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 hidden -translate-y-1/2 border border-border bg-surface/80 px-4 py-3 text-lg text-text backdrop-blur transition-colors hover:border-project hover:text-project sm:block ${side === "left" ? "left-4" : "right-4"}`}
    >
      {side === "left" ? "←" : "→"}
    </button>
  );
}
