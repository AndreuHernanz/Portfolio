import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/Reveal";
import { BackLink, TransitionLink } from "@/components/ViewTransitions";
import { profile, projects } from "@/lib/data";
import { countMedia, getCover, getGallery } from "@/lib/media";

type Props = { params: Promise<{ slug: string }> };

// Only projects with something to show get a page.
const withPage = projects.filter((p) => countMedia(p.slug) > 0 || p.problem);

export function generateStaticParams() {
  return withPage.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const cover = getCover(project);
  return {
    title: `${project.name} — ${profile.name}`,
    description: project.summary,
    openGraph: cover ? { images: [{ url: cover.src, width: cover.w, height: cover.h }] } : undefined,
  };
}

const projectStyle = (p: { hue: number; saturation?: number; lightness?: number }) =>
  ({
    "--p-hue": p.hue,
    ...(p.saturation !== undefined && { "--p-sat": `${p.saturation}%` }),
    ...(p.lightness !== undefined && { "--p-light": `${p.lightness}%` }),
  }) as CSSProperties;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-project">{children}</p>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = withPage.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = withPage[index];
  const next = withPage[(index + 1) % withPage.length];
  const cover = getCover(project);
  const gallery = getGallery(project);
  const total = gallery.reduce((n, g) => n + g.items.length, 0);
  const domain = project.live?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <article style={projectStyle(project)}>
      {/* ---------- Hero ---------- */}
      <header className="project-glow relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:pt-20">
          <Reveal>
            <BackLink
              slug={project.slug}
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-project"
            >
              <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span> All projects
            </BackLink>
          </Reveal>

          <Reveal delay={60} className="mt-14">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-project">
              {[project.company, project.period].filter(Boolean).join(" · ")}
            </p>
            <h1 data-vt="title" data-vt-key={project.slug} className="mt-5 w-fit text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">{project.name}</h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-text/85 sm:text-2xl">{project.tagline}</p>
          </Reveal>

          <Reveal delay={140} className="mt-10 flex flex-wrap items-center gap-4">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-project px-6 py-3 text-sm font-semibold text-bg transition-[gap] duration-300 hover:gap-5"
              >
                Visit {domain} <span aria-hidden>↗</span>
              </a>
            )}
            {project.links?.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border px-5 py-3 text-sm text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-project hover:text-project"
              >
                {l.label} ↗
              </a>
            ))}
            {total > 0 && (
              <a
                href="#gallery"
                className="border border-border px-5 py-3 text-sm text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-project hover:text-project"
              >
                {total} screens ↓
              </a>
            )}
            {project.access && <span className="text-sm text-muted">{project.access}</span>}
          </Reveal>

          {cover && (
            <Reveal delay={220} className="mt-16">
              <div data-vt="cover" data-vt-key={project.slug} className="overflow-hidden border border-border bg-surface shadow-[0_60px_140px_-60px_var(--color-project)]">
                <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-project" />
                  <span className="h-2.5 w-2.5 rounded-full bg-project-2 opacity-70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-muted opacity-40" />
                  <span className="ml-4 truncate text-xs text-muted">{domain ?? project.name}</span>
                </div>
                <Image
                  src={cover.src}
                  alt={cover.caption}
                  width={cover.w}
                  height={cover.h}
                  sizes="(min-width: 1200px) 1152px, 100vw"
                  className="w-full"
                  priority
                />
              </div>
            </Reveal>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6">
        {/* ---------- At a glance ---------- */}
        <section className="grid gap-16 border-t border-border py-24 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <SectionLabel>At a glance</SectionLabel>
            <dl className="space-y-6 text-sm">
              {project.role && (
                <div>
                  <dt className="text-muted">Role</dt>
                  <dd className="mt-1 text-base text-text">{project.role}</dd>
                </div>
              )}
              {project.company && (
                <div>
                  <dt className="text-muted">Company</dt>
                  <dd className="mt-1 text-base text-text">{project.company}</dd>
                </div>
              )}
              {project.period && (
                <div>
                  <dt className="text-muted">Period</dt>
                  <dd className="mt-1 text-base text-text">{project.period}</dd>
                </div>
              )}
            </dl>
          </Reveal>

          {project.stats && (
            <dl
              className={`grid gap-px self-start border border-border bg-border ${
                {
                  2: "grid-cols-2",
                  3: "grid-cols-1 sm:grid-cols-3",
                  4: "grid-cols-2 sm:grid-cols-4",
                }[project.stats.length] ?? "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {project.stats.map((s, i) => (
                <Reveal key={s.label} delay={(i % 3) * 90} className="flex flex-col-reverse bg-bg p-7">
                  <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="text-4xl font-bold tabular-nums text-project sm:text-5xl">{s.value}</dd>
                </Reveal>
              ))}
            </dl>
          )}
        </section>

        {/* ---------- Story ---------- */}
        {(project.problem || project.solution) && (
          <section className="grid gap-16 border-t border-border py-24 lg:grid-cols-2">
            {project.problem && (
              <Reveal>
                <SectionLabel>The problem</SectionLabel>
                <p className="text-xl leading-relaxed text-text/90">{project.problem}</p>
              </Reveal>
            )}
            {project.solution && (
              <Reveal delay={120}>
                <SectionLabel>What I built</SectionLabel>
                <div className="space-y-5 leading-relaxed text-muted">
                  {project.solution.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </Reveal>
            )}
          </section>
        )}

        {/* ---------- My contribution (team projects) ---------- */}
        {project.contribution && (
          <section className="border-t border-border py-24">
            <Reveal>
              <SectionLabel>My contribution</SectionLabel>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight">What I personally built in this team project</h2>
            </Reveal>
            <ul className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
              {project.contribution.map((c, i) => (
                <Reveal as="li" key={c} delay={(i % 2) * 90} className="flex gap-5 bg-bg p-7">
                  <span className="text-sm font-semibold tabular-nums text-project">{String(i + 1).padStart(2, "0")}</span>
                  <span className="leading-relaxed text-text/90">{c}</span>
                </Reveal>
              ))}
            </ul>
          </section>
        )}

        {/* ---------- Features ---------- */}
        {project.features && (
          <section className="border-t border-border py-24">
            <Reveal>
              <SectionLabel>Features</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight">Built for every side of the product</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {project.features.map((f, i) => (
                <Reveal
                  key={f.title}
                  delay={i * 110}
                  className="group border border-border bg-surface p-8 transition-all duration-500 hover:-translate-y-1 hover:border-project"
                >
                  <span className="block h-1 w-10 bg-project transition-[width] duration-500 group-hover:w-20" />
                  <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                    {f.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-project" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ---------- Under the hood ---------- */}
        {project.highlights && (
          <section className="border-t border-border py-24">
            <Reveal>
              <SectionLabel>Under the hood</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight">Technical highlights</h2>
            </Reveal>
            <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
              {project.highlights.map((h, i) => (
                <Reveal key={h.title} delay={(i % 2) * 100} className="bg-bg p-8 transition-colors duration-500 hover:bg-surface">
                  <h3 className="text-lg font-semibold text-project">{h.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{h.body}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ---------- Stack ---------- */}
        <section className="border-t border-border py-24">
          <Reveal>
            <SectionLabel>Stack</SectionLabel>
            <ul className="flex flex-wrap gap-3">
              {project.stack.map((t) => (
                <li
                  key={t}
                  className="border border-border bg-surface px-4 py-2 text-sm text-text transition-all duration-300 hover:-translate-y-0.5 hover:border-project hover:text-project"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ---------- Gallery ---------- */}
        {gallery.length > 0 && (
          <section id="gallery" className="scroll-mt-24 border-t border-border py-24">
            <Reveal className="mb-20">
              <SectionLabel>Gallery</SectionLabel>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Inside {project.name}</h2>
              <p className="mt-4 max-w-2xl text-muted">
                {total} captures from the real product. Click any of them to open it full size and
                use the arrow keys to browse.
              </p>
            </Reveal>
            <Gallery groups={gallery} />
          </section>
        )}
      </div>

      {/* ---------- Next project ---------- */}
      <TransitionLink
        href={`/projects/${next.slug}`}
        style={projectStyle(next)}
        className="project-glow group block border-t border-border"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6 py-24">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted">Next project</p>
            <p className="mt-4 text-4xl font-bold tracking-tight transition-colors group-hover:text-project sm:text-6xl">
              {next.name}
            </p>
            <p className="mt-3 max-w-xl text-muted">{next.tagline}</p>
          </div>
          <span
            aria-hidden
            className="flex h-16 w-16 items-center justify-center border border-border text-2xl transition-all duration-300 group-hover:translate-x-2 group-hover:border-project group-hover:bg-project group-hover:text-bg"
          >
            →
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}
