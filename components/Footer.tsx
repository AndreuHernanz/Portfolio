import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold">Let&apos;s get in touch</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Open to new opportunities and collaborations. Feel free to reach
              out — I usually reply quickly.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm sm:items-end">
            <a
              href={`mailto:${profile.email}`}
              className="text-muted transition-colors hover:text-accent"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="text-muted transition-colors hover:text-accent"
            >
              {profile.phone}
            </a>
            <span className="text-muted">{profile.location}</span>

            <div className="mt-2 flex gap-4">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="text-muted transition-colors hover:text-text"
              >
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-muted transition-colors hover:text-text"
              >
                LinkedIn
              </a>
              <a
                href={profile.links.portfolio}
                target="_blank"
                rel="noreferrer"
                className="text-muted transition-colors hover:text-text"
              >
                Portfolio
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          © {profile.name}. Built with Next.js & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
