// Server-only: uses the filesystem. Import it from server components only.
import fs from "node:fs";
import path from "node:path";
import type { Project } from "@/lib/data";

/* Reads public/media/projects/<slug>/manifest.json at build time. The
   manifest sits next to the screenshots so the files and their captions stay
   together; lib/data.ts only decides how they are grouped. */

export type MediaKind = "desktop" | "mobile" | "ad" | "video";

export type MediaItem = {
  src: string;
  kind: MediaKind;
  w: number;
  h: number;
  caption: string;
  poster?: string;
  file: string;
};

type ManifestEntry = {
  file: string;
  kind: MediaKind;
  w: number;
  h: number;
  caption: string;
  poster?: string;
};

const root = path.join(process.cwd(), "public", "media", "projects");

export function getMedia(slug: string): MediaItem[] {
  const file = path.join(root, slug, "manifest.json");
  if (!fs.existsSync(file)) return [];
  const entries = JSON.parse(fs.readFileSync(file, "utf8")) as ManifestEntry[];
  const base = `/media/projects/${slug}/`;
  return entries
    .filter((e) => fs.existsSync(path.join(root, slug, e.file)))
    .map((e) => ({
      ...e,
      src: base + e.file,
      poster: e.poster ? base + e.poster : undefined,
    }));
}

export type GalleryGroup = {
  title: string;
  description?: string;
  items: MediaItem[];
};

/** Splits a project's media into its gallery sections. Each file goes into the
    first section whose pattern matches it. */
export function getGallery(project: Project): GalleryGroup[] {
  const media = getMedia(project.slug);
  if (!project.gallery) {
    return media.length ? [{ title: "Gallery", items: media }] : [];
  }
  const used = new Set<string>();
  return project.gallery
    .map((section) => {
      const re = new RegExp(section.match);
      const items = media.filter((m) => !used.has(m.file) && re.test(m.file));
      items.forEach((m) => used.add(m.file));
      return { title: section.title, description: section.description, items };
    })
    .filter((g) => g.items.length > 0);
}

/** Card / hero image: the configured cover, or the first desktop screenshot. */
export function getCover(project: Project): MediaItem | undefined {
  const media = getMedia(project.slug);
  return (
    media.find((m) => m.file === project.cover) ??
    media.find((m) => m.kind === "desktop") ??
    media.find((m) => m.kind !== "video")
  );
}

/** A few extra screenshots for the featured card collage. */
export function getPreview(project: Project, count: number): MediaItem[] {
  const cover = getCover(project);
  return getMedia(project.slug)
    .filter((m) => m.kind === "desktop" && m.file !== cover?.file)
    .slice(0, count);
}

export function countMedia(slug: string) {
  return getMedia(slug).length;
}
