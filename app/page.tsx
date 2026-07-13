import Link from "next/link";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <section className="glow relative flex min-h-[calc(100vh-65px)] items-center">
      <div className="mx-auto w-full max-w-5xl px-6 py-24">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Portfolio
        </p>

        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
          Andreu
          <br />
          Hernanz
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted">
          {profile.tagline}. Based in {profile.location}.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/cv"
            className="bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            View my CV
          </Link>
          <a
            href="#contact"
            className="border border-border px-6 py-3 text-sm font-medium text-text transition-colors hover:border-accent"
          >
            Get in touch
          </a>
        </div>

        <p className="mt-16 max-w-md text-sm text-muted">
          Project showcase coming soon — this space will be filled with my work.
        </p>
      </div>
    </section>
  );
}
