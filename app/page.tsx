import Link from "next/link";
import { Projects, type ProjectCardData } from "@/components/Projects";
import { Reveal } from "@/components/Reveal";
import { profile, projects } from "@/lib/data";
import { countMedia, getCover, getPreview } from "@/lib/media";

function toCard(p: (typeof projects)[number]): ProjectCardData {
  const cover = getCover(p);
  const mediaCount = countMedia(p.slug);
  // A project gets its own page when there is something to show; otherwise
  // the card links straight to the live project.
  const hasPage = mediaCount > 0 || Boolean(p.problem);
  const pick = (m: { src: string; w: number; h: number; caption: string }) => ({
    src: m.src,
    w: m.w,
    h: m.h,
    caption: m.caption,
  });
  return {
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    summary: p.summary,
    discipline: p.discipline,
    hue: p.hue,
    saturation: p.saturation,
    lightness: p.lightness,
    featured: Boolean(p.featured),
    company: p.company,
    period: p.period,
    stack: p.stack,
    stats: p.stats ?? [],
    href: hasPage ? `/projects/${p.slug}` : (p.live ?? "#"),
    external: !hasPage,
    cover: cover ? pick(cover) : undefined,
    preview: p.featured ? getPreview(p, 1).map(pick) : [],
    mediaCount,
  };
}

export default function Home() {
  const cards = projects.map(toCard);
  const shipped = projects.filter((p) => p.discipline === "fullstack" && p.company).length;
  const stack = Array.from(new Set(projects.flatMap((p) => p.stack))).filter((t) => t !== "Web" && t !== "Game");

  return (
    <>
      <section className="glow relative flex min-h-[calc(100vh-65px)] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-6 py-28">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              Portfolio · {profile.location}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-6xl font-bold leading-[0.98] tracking-tight sm:text-8xl">
              Andreu
              <br />
              <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">Hernanz</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted">
              {profile.tagline}. I build complete products — from the database to the last
              animation — and I care about how they feel to use.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-12 flex flex-wrap items-center justify-between gap-x-12 gap-y-10">
            <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-accent px-7 py-3.5 text-sm font-semibold text-bg transition-[gap,opacity] duration-300 hover:gap-5"
            >
              See my work <span aria-hidden>↓</span>
            </a>
            <Link
              href="/cv"
              className="border border-border px-7 py-3.5 text-sm font-medium text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-accent"
            >
              View my CV
            </Link>
            <a
              href="#contact"
              className="border border-border px-7 py-3.5 text-sm font-medium text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-accent"
            >
              Get in touch
            </a>
            </div>

            <dl className="flex flex-col-reverse">
              <dt className="mt-2 text-sm leading-snug text-muted">products shipped at House Group</dt>
              <dd className="text-4xl font-bold tabular-nums sm:text-5xl">{shipped}</dd>
            </dl>
          </Reveal>
        </div>

        {/* Every technology used across the projects, as a quiet grid. */}
        <div className="mx-auto w-full max-w-6xl px-6 pb-24">
          <Reveal>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm text-text/40 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {stack.map((t) => (
                <li key={t} className="transition-colors duration-300 hover:text-text/80">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Projects cards={cards} />
    </>
  );
}
