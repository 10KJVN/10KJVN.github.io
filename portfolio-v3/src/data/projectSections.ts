/**
 * The sections of the Projects page, top to bottom. Edit this file to rename, reorder or regroup.
 *
 *   title   the heading. Rename freely.
 *   items   the cards, in order. { project: "<slug>" } or { feature: "<slug>" }, where the slug is the MDX file name.
 *           Features link the same way as everywhere else (their own page, a project section or an external URL).
 *
 * Rules (src/pages/projects.astro):
 *   - A section with no public items is not rendered.
 *   - A slug that doesn't exist fails the build, so a typo can't silently drop a card.
 *   - Preview entries (visibility: "preview") are never shown in these sections. In `npm run dev` they appear
 *     in the Work in Progress section at the bottom instead. List one here already and it moves into its
 *     section by itself once it is made public (see Broke 'N Cold below).
 *   - A public project that is in no section gets a build warning, so nothing disappears unnoticed.
 */
export type SectionItem = { project: string } | { feature: string };

export interface ProjectSection {
    /** Anchor id for the section, e.g. /projects#client. */
    id: string;
    title: string;
    items: SectionItem[];
}

export const projectSections: ProjectSection[] = [
    {
        id: "personal",
        title: "Personal Work",
        items: [{ project: "urp" }, { project: "first-spark" }],
    },
    {
        id: "client",
        title: "Client Work",
        items: [{ project: "the-ensemble" }, { feature: "shopify-api" }], // Shopify API: internship, a Feature entry
    },
    {
        id: "educational",
        title: "Educational Work", // or "School Projects"
        items: [
            { project: "operation-starfall" },
            { project: "the-kermis" },
            { project: "candy-dandy" },
            { feature: "imagine-trailer" }, // Broke 'N Cold - Trailer. Preview for now, so only in Work in Progress (dev).
        ],
    },
    {
        id: "experiments",
        title: "Experiments & Game Jams", // provisional: Game Jams or Experimental Work
        items: [{ project: "dirt-jam" }], // Way2Terrain
    },
];

/** The dev-only section at the bottom. Lists every preview entry automatically. */
export const workInProgress = {
    id: "work-in-progress",
    title: "Work in Progress", // or "Coming Soon"
};
