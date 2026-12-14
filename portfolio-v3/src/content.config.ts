/**
 * Defines the structure and validation rules for portfolio content.
 *
 * Projects and features are loaded from MDX files and validated
 * against these schemas when Astro builds the site.c
 */

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Shared by both collections, everything needed to render a card.
const cardFields = {
    title: z.string(),
    description: z.string(),
    thumbnail: z.string(),
    tags: z.array(z.string()).default([]), // tags on project card

    highlight: z.boolean().default(false), // homepage highlight
    order: z.number().optional(), // manual sort order
    // "public" (default): listed and built everywhere.
    // "preview": work in progress. Only exists in `npm run dev` (Work in Progress section + its own page);
    // a production build leaves it out of every listing and builds no page for it. See src/lib/content.ts.
    visibility: z.enum(["public", "preview"]).default("public"),
};

// Project Information stats + quick links
const infoFields = {
    // Shown exactly as written. A year is full (2025) or abbreviated ('25); a range joins two with a dash:
    //   2025 · "2023–2024" · "'25" · "'23 – '24"
    year: z.union([
        z.number().int(),
        z.string().regex(/^(?:\d{4}|['’]\d{2})(?:\s*[-–—]\s*(?:\d{4}|['’]\d{2}))?$/)
    ]).optional(),
    duration: z.string().optional(),
    engine: z.string().optional(),
    language: z.string().optional(),
    teamSize: z.string().optional(),
    role: z.string().optional(),

    // Project Info panel (ProjectInfo.astro) tuning, all optional:
    //   infoTitle: heading above the panel (default "Project info"; "" hides it)
    //   infoHide:  fields to leave out for this project, e.g. ["engine", "language"]
    infoTitle: z.string().optional(),
    infoHide: z.array(z.enum(["year", "duration", "engine", "language", "teamSize", "role"])).default([]),

    links: z
        .array(z.object({ label: z.string(), url: z.string().url() }))
        .default([]),
};

// Hero + overview composition for project and feature pages.
// All optional, so existing pages keep working without changes.
const heroFields = {
    // Which intro layout the page uses.
    // Always set per page in the front matter, never inferred from slug or parent.
    heroLayout: z.enum(["stacked", "stacked-left"]).default("stacked"),

    // Finished-gameplay video for the hero (mp4 path or YouTube URL).
    // Empty = the hero uses `thumbnail`.
    heroVideo: z.string().optional(),

    // YouTube heroVideo only: where playback starts when the visitor presses play, in seconds.
    // Empty = from the beginning. Ignored for .mp4 videos.
    heroVideoStart: z.number().int().nonnegative().optional(),

    // "bounded" = height-capped (default). "full" = full content width, no height cap.
    // The media is never cropped, so "full" makes the hero taller.
    heroSize: z.enum(["bounded", "full"]).default("bounded"),

    // "About this Project" block. Empty = the block is not rendered.
    about: z.string().optional(),

    // "What I Learned / TL;DR" bullets. Empty = the block is not rendered.
    learned: z.array(z.string()).default([]),

    // Explicit directional neighbors for the Project Console.
    // Each value is the slug (file name) of a project OR a standalone feature.
    // Never inferred from the homepage grid or from `order`.
    // A missing direction means no link that way.
    // Whether the target exists is checked by a build-time validator, not here.
    heroNavigation: z
        .object({
            left: z.string().min(1).optional(),
            right: z.string().min(1).optional(),
            up: z.string().min(1).optional(),
            down: z.string().min(1).optional(),
        })
        .strict()
        .optional(),

    // Project state. Missing = nothing is shown and nothing is inferred.
    heroStatus: z.enum(["ongoing", "on-hold", "completed"]).optional(),

    // Up to 2 logos beside the hero. `image` follows the same /public path convention as `thumbnail`.
    // `alt` is required, so a logo is never unlabeled.
    // A missing `type` stays missing. "other" is only used when written explicitly.
    heroBranding: z
        .array(
            z
                .object({
                    image: z.string(),
                    alt: z.string().min(1),
                    label: z.string().optional(),
                    type: z.enum(["project", "company", "studio", "school", "other"]).optional(),
                })
                .strict(),
        )
        .max(2)
        .default([]),
};

const projects = defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
    schema: z.object({
        ...cardFields,
        ...infoFields,
        ...heroFields,
    }),
});

// A feature can resolve in 3 ways, see 'src\lib\resolveFeatureHref.ts'
const features = defineCollection({
    loader: glob({ pattern: "**/*.mdx", base: "./src/content/features" }),
    schema: z.object({
        ...cardFields,
        ...infoFields,
        ...heroFields,

        externalUrl: z.string().url().optional(),
        projectSlug: z.string().optional(),
        anchorId: z.string().optional(),
    }),
});

export const collections = { projects, features };