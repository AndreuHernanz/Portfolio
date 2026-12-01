"use client";

import Image from "next/image";
import { useLayoutEffect, useState, type CSSProperties } from "react";
import { disciplines, type Discipline } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { TransitionLink, peekReturn, takeReturn } from "@/components/ViewTransitions";

export type ProjectCardData = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  discipline: Discipline;
  hue: number;
  saturation?: number;
  lightness?: number;
  featured: boolean;
  company?: string;
  period?: string;
  stack: string[];
  stats: { value: string; label: string }[];
  /** Internal case-study page, or the external link when there isn't one. */
  href: string;
  external: boolean;
  cover?: { src: string; w: number; h: number; caption: string };
  preview: { src: string; w: number; h: number; caption: string }[];
  mediaCount: number;
};

const hueStyle = (c: { hue: number; saturation?: number; lightness?: number }) =>
  ({
    "--p-hue": c.hue,
    ...(c.saturation !== undefined && { "--p-sat": `${c.saturation}%` }),
    ...(c.lightness !== undefined && { "--p-light": `${c.lightness}%` }),
  }) as CSSProperties;

export function Projects({ cards }: { cards: ProjectCardData[] }) {
  // Coming back from a case study: open the tab that holds that project.
  const [discipline, setDiscipline] = useState<Discipline>(
    () => cards.find((c) => c.slug === peekReturn())?.discipline ?? "fullstack",
  );

  // ...and land on its card, before the transition takes the new snapshot.
  useLayoutEffect(() => {
    const slug = takeReturn();
    const el = slug && document.getElementById(`project-${slug}`);
    if (el) el.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);
  const visible = cards.filter((c) => c.discipline === discipline);
  const featured = visible.find((c) => c.featured);
  const rest = visible.filter((c) => c !== featured);

  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-28 sm:py-36">
      <Reveal className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">Selected work</p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Projects</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Products I&apos;ve designed, built and shipped — most of them in production and used
            every day by real teams and customers.
          </p>
        </div>

        <fieldset>
          <legend className="sr-only">Filter projects by discipline</legend>
          <div className="flex flex-wrap gap-3">
            {disciplines.map(({ id, label }) => (
              <label
                key={id}
                className={`cursor-pointer border px-5 py-2.5 text-sm font-medium transition-all duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                  discipline === id
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted hover:-translate-y-0.5 hover:border-accent hover:text-text"
                }`}
              >
                <input
                  type="radio"
                  name="discipline"
                  value={id}
                  checked={discipline === id}
                  onChange={() => setDiscipline(id)}
                  className="sr-only"
                />
                {label}
                <span className="ml-2 tabular-nums opacity-60">
                  {cards.filter((c) => c.discipline === id).length}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </Reveal>

      <div key={discipline} className="fade-in">
        {featured && <FeaturedCard card={featured} />}

        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {rest.map((card, i) => (
            <Reveal key={card.slug} delay={(i % 2) * 120}>
              <ProjectCard card={card} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && <p className="mt-16 text-sm text-muted">No projects here yet.</p>}
      </div>
    </section>
  );
}

function CardLink({ card, className, children }: { card: ProjectCardData; className: string; children: React.ReactNode }) {
  const style = hueStyle(card);
  const id = `project-${card.slug}`;
  if (card.external) {
    return (
      <a id={id} href={card.href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <TransitionLink id={id} href={card.href} className={className} style={style}>
      {children}
    </TransitionLink>
  );
}

function FeaturedCard({ card }: { card: ProjectCardData }) {
  return (
    <Reveal className="mt-16">
      <CardLink
        card={card}
        className="project-glow group relative grid overflow-hidden border border-border bg-surface transition-[border-color,box-shadow] duration-500 hover:border-project hover:shadow-[0_40px_120px_-50px_var(--color-project)] lg:grid-cols-[1fr_1.15fr]"
      >
          <div className="relative z-10 flex flex-col justify-between gap-10 p-8 sm:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.18em]">
                <span className="bg-project px-2.5 py-1 text-bg">Featured</span>
                <span className="text-project">{card.company}</span>
              </div>
              <h3 data-vt="title" data-vt-key={card.slug} className="mt-6 w-fit text-4xl font-bold tracking-tight sm:text-5xl">{card.name}</h3>
              <p className="mt-4 text-xl leading-snug text-text/90">{card.tagline}</p>
              <p className="mt-5 leading-relaxed text-muted">{card.summary}</p>
            </div>

            <div>
              <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
                {card.stats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-3xl font-bold text-project">{s.value}</dd>
                    <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-10 inline-flex items-center gap-3 bg-project px-6 py-3 text-sm font-semibold text-bg transition-[gap] duration-300 group-hover:gap-5">
                Read the case study <span aria-hidden>→</span>
              </span>
            </div>
          </div>

          <div data-vt="cover" data-vt-key={card.slug} className="relative min-h-[340px] overflow-hidden border-t border-border lg:border-l lg:border-t-0">
            {card.cover && (
              <Image
                src={card.cover.src}
                alt={card.cover.caption}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover object-left-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                priority
              />
            )}
            {card.preview[0] && (
              <div className="absolute -bottom-6 right-6 hidden w-[46%] border border-border shadow-2xl transition-transform duration-700 group-hover:-translate-y-3 sm:block">
                <Image src={card.preview[0].src} alt={card.preview[0].caption} width={card.preview[0].w} height={card.preview[0].h} sizes="300px" />
              </div>
            )}
            <span className="absolute left-5 top-5 border border-border bg-bg/80 px-3 py-1.5 text-xs text-text backdrop-blur">
              {card.mediaCount} screens inside
            </span>
          </div>
      </CardLink>
    </Reveal>
  );
}

function ProjectCard({ card }: { card: ProjectCardData }) {
  return (
    <CardLink card={card} className="group block">
      <div>
        <div data-vt="cover" data-vt-key={card.slug} className="relative aspect-[16/10] overflow-hidden border border-border bg-surface transition-[border-color,box-shadow,transform] duration-500 group-hover:-translate-y-1.5 group-hover:border-project group-hover:shadow-[0_30px_80px_-40px_var(--color-project)]">
          {card.cover ? (
            <Image
              src={card.cover.src}
              alt={card.cover.caption}
              fill
              sizes="(min-width: 768px) 560px, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <div className="project-pattern flex h-full items-end p-8">
              <span className="text-5xl font-bold tracking-tight text-text/80">{card.name}</span>
            </div>
          )}
          <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-project to-project-2 transition-transform duration-500 group-hover:scale-x-100" />
          {card.mediaCount > 0 && (
            <span className="absolute bottom-4 left-4 border border-border bg-bg/80 px-2.5 py-1 text-xs text-text backdrop-blur">
              {card.mediaCount} screens
            </span>
          )}
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-project">
              {[card.company, card.period].filter(Boolean).join(" · ") || "Project"}
            </p>
            <h3 data-vt="title" data-vt-key={card.slug} className="mt-2 w-fit text-2xl font-semibold tracking-tight transition-colors group-hover:text-project">
              {card.name}
            </h3>
          </div>
          <span
            aria-hidden
            className="mt-6 flex h-10 w-10 shrink-0 items-center justify-center border border-border text-muted transition-all duration-300 group-hover:border-project group-hover:bg-project group-hover:text-bg"
          >
            {card.external ? "↗" : "→"}
          </span>
        </div>
        <p className="mt-3 leading-relaxed text-muted">{card.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {card.stack.slice(0, 5).map((tag) => (
            <li key={tag} className="border border-border bg-surface-2 px-2.5 py-1 text-xs text-muted">
              {tag}
            </li>
          ))}
          {card.stack.length > 5 && (
            <li className="px-1 py-1 text-xs text-muted">+{card.stack.length - 5}</li>
          )}
        </ul>
      </div>
    </CardLink>
  );
}
