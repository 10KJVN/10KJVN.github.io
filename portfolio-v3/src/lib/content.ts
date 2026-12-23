/**
 * Visibility of projects and features (the `visibility` and `archived` front matter fields).
 *
 *   isPublic    not a work in progress. Archived entries are public too: their page still exists.
 *   isListed    public and not archived. Use for the normal listings (Projects, Features, homepage).
 *   isArchived  public and archived: only listed on /projects/archive.
 *   isPreview   work in progress: only shown in the dev-only Work in Progress section.
 *   isInBuild   gets a page and may be linked to in THIS build: public always, preview only in `npm run dev`.
 *               Use for getStaticPaths and for links between pages, so a production build never generates
 *               or links to a preview page.
 *
 * To retire a project, add `archived: true` to its front matter. It leaves the listings and moves to the archive;
 * its URL, write-up and media stay exactly as they are. Remove the line to bring it back.
 *
 * This keeps unfinished work out of the deployed site. It is not access control: anything that IS built is public.
 */
type WithVisibility = { data: { visibility: "public" | "preview"; archived: boolean } };

export const isPublic = (entry: WithVisibility): boolean => entry.data.visibility === "public";
export const isPreview = (entry: WithVisibility): boolean => entry.data.visibility === "preview";
export const isListed = (entry: WithVisibility): boolean => isPublic(entry) && !entry.data.archived;
export const isArchived = (entry: WithVisibility): boolean => isPublic(entry) && entry.data.archived;
export const isInBuild = (entry: WithVisibility): boolean => isPublic(entry) || import.meta.env.DEV;
