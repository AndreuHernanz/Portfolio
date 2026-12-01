import type { Metadata } from "next";
import {
  profile,
  languages,
  skills,
  experience,
  education,
  projects,
} from "@/lib/data";
import Link from "next/link";
import { countMedia } from "@/lib/media";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: `Curriculum Vitae of ${profile.name}, ${profile.tagline}.`,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
      {children}
    </h2>
  );
}

export default function CVPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Header */}
      <header className="border-b border-border pb-10">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{profile.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="hover:text-accent"
          >
            {profile.phone}
          </a>
        </div>
      </header>

      {/* Summary */}
      <section className="py-10">
        <SectionTitle>Professional Summary</SectionTitle>
        <p className="max-w-3xl leading-relaxed text-text/90">
          {profile.summary}
        </p>
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-14">
          {/* Experience */}
          <section>
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-8">
              {experience.map((job) => (
                <div
                  key={job.role + job.company}
                  className="relative border-l border-border pl-6"
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{job.role}</h3>
                    <span className="text-xs text-muted">{job.period}</span>
                  </div>
                  <p className="text-sm text-accent-2">{job.company}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                    {job.points.map((p, i) => (
                      <li key={i} className="leading-relaxed">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <SectionTitle>Selected Projects</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => {
                const hasPage = countMedia(project.slug) > 0 || Boolean(project.problem);
                const Tag = hasPage ? Link : "a";
                return (
                <Tag
                  key={project.slug}
                  href={hasPage ? `/projects/${project.slug}` : (project.live ?? "#")}
                  {...(hasPage ? {} : { target: "_blank", rel: "noreferrer" })}
                  className="group border border-border bg-surface p-5 transition-colors hover:border-accent"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold group-hover:text-accent">
                      {project.name}
                    </h3>
                    <span className="text-muted transition-transform group-hover:translate-x-0.5">
                      {hasPage ? "→" : "↗"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {project.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="bg-surface-2 px-2.5 py-0.5 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Tag>
                );
              })}
            </div>
          </section>

          {/* Education */}
          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">{edu.title}</h3>
                    <span className="text-xs text-muted">{edu.period}</span>
                  </div>
                  <p className="text-sm text-accent-2">{edu.school}</p>
                  <p className="mt-1 text-sm text-muted">{edu.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-10">
          <section>
            <SectionTitle>Skills</SectionTitle>
            <div className="space-y-5">
              {skills.map((group) => (
                <div key={group.category}>
                  <h3 className="mb-2 text-sm font-medium text-text">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="border border-border bg-surface px-3 py-1 text-xs text-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Languages</SectionTitle>
            <ul className="space-y-2 text-sm">
              {languages.map((lang) => (
                <li key={lang.name} className="flex justify-between">
                  <span>{lang.name}</span>
                  <span className="text-muted">{lang.level}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle>Info</SectionTitle>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <span className="text-text">Availability:</span>{" "}
                {profile.availability}
              </li>
              <li>
                <span className="text-text">Transport:</span>{" "}
                {profile.transport}
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
