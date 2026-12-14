/**
 * Visibility of projects and features (the `visibility` front matter field).
 *
 *   isPublic   listed on public pages (Projects, Features, homepage). Use for listings.
 *   isPreview  work in progress: only shown in the dev-only Work in Progress section.
 *   isInBuild  gets a page and may be linked to in THIS build: public always, preview only in `npm run dev`.
 *              Use for getStaticPaths and for links between pages, so a production build never generates
 *              or links to a preview page.
 *
 * This keeps unfinished work out of the deployed site. It is not access control: anything that IS built is public.
 */
type WithVisibility = { data: { visibility: "public" | "preview" } };

export const isPublic = (entry: WithVisibility): boolean => entry.data.visibility === "public";
export const isPreview = (entry: WithVisibility): boolean => entry.data.visibility === "preview";
export const isInBuild = (entry: WithVisibility): boolean => isPublic(entry) || import.meta.env.DEV;
