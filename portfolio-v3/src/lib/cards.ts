import type { CollectionEntry } from "astro:content";
import { isPreview } from "./content";
import { resolveFeatureHref } from "./resolveFeatureHref";

export type Entry = CollectionEntry<"projects"> | CollectionEntry<"features">;

/** What ProjectsGrid needs to draw one card. */
export interface Card {
    title: string;
    description: string;
    image: string;
    href: string;
    tags: string[];
    highlight: boolean;
    preview: boolean;
}

/** The one place that turns a project or feature into a card, so every listing links and labels it the same way. */
export const toCard = (entry: Entry): Card => ({
    title: entry.data.title,
    description: entry.data.description,
    image: entry.data.thumbnail,
    href: entry.collection === "projects" ? `/projects/${entry.id}` : resolveFeatureHref(entry as CollectionEntry<"features">),
    tags: entry.data.tags,
    highlight: entry.data.highlight,
    preview: isPreview(entry),
});

/** Front matter `order`, lowest first. Entries without one go last. */
export const byOrder = (a: Entry, b: Entry): number => (a.data.order ?? Infinity) - (b.data.order ?? Infinity);
