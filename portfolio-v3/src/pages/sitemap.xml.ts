/**
 * /sitemap.xml, listed in public/robots.txt. Built from the same collections as the pages, so a new project is
 * in it automatically and a preview never is.
 */
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { isArchived, isPublic } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
    const projects = await getCollection("projects", isPublic);
    const features = await getCollection("features", isPublic);
    // Only features with a page of their own (the same rule as features/[slug].astro).
    const standalone = features.filter((f) => !f.data.externalUrl && !(f.data.projectSlug && f.data.anchorId));

    const paths: string[] = [
        "/", "/about/", "/features/", "/projects/", "/contact/",
        ...([...projects, ...features].some(isArchived) ? ["/projects/archive/"] : []),
        ...projects.map((p) => `/projects/${p.id}/`),
        ...standalone.map((f) => `/features/${f.id}/`),
    ];
    const urls: string = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        { headers: { "Content-Type": "application/xml" } },
    );
};
