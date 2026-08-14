"use client";

import { useState } from "react";
import { disciplines, projects, type Discipline } from "@/lib/data";

export function Projects() {
  const [discipline, setDiscipline] = useState<Discipline>("fullstack");
  const visible = projects.filter((project) => project.discipline === discipline);

  return (
    <section id="projects" className="mx-auto w-full max-w-5xl px-6 py-24">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Projects</h2>

      <fieldset className="mt-8">
        <legend className="sr-only">Filter projects by discipline</legend>
        <div className="flex flex-wrap gap-3">
          {disciplines.map(({ id, label }) => (
            <label
              key={id}
              className={`cursor-pointer border px-5 py-2.5 text-sm font-medium transition-colors ${
                discipline === id
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-muted hover:border-accent hover:text-text"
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
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {visible.map((project) => (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col border border-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
              {project.name}
            </h3>
            <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border bg-surface-2 px-2.5 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-sm text-muted">No projects here yet.</p>
      )}
    </section>
  );
}
