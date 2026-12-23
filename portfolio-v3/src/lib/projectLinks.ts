/**
 * Project links (the `links` front matter field): which icon a link gets, and which links are unavailable.
 * Rendered by ProjectLinks.astro. The field itself is validated in src/content.config.ts.
 *
 * Five categories:
 *   github   source code and repositories
 *   pages    written pages and documentation
 *   game     playable games and builds
 *   globe    websites, web apps, videos: anything on the web that is none of the others
 *   files    downloads and documents
 *
 * The icon is worked out from the URL, so existing links need no changes. To overrule it, set it in the front matter:
 *   - label: "Design document"
 *     url: "https://example.com/doc"
 *     icon: pages
 */
export const LINK_ICONS = ["github", "pages", "game", "globe", "files"] as const;
export type LinkIcon = (typeof LINK_ICONS)[number];

export interface ProjectLink {
    label?: string;
    /** Full URL, or a path to a file in public/ ("/documents/..."). Missing only when `unavailable` is set. */
    url?: string;
    icon?: LinkIcon;
    /** Nothing to link to. Shown as plain text with the icon, never as a link. */
    unavailable?: boolean;
    /** Unavailable only: a short reason, e.g. "Client project". Nothing is assumed when it's left out. */
    note?: string;
}

const GAME_HOSTS = /(?:^|\.)(?:itch\.io|gamejolt\.com|steampowered\.com|play\.google\.com|apps\.apple\.com)$/;
const DOC_HOSTS = /(?:^|\.)(?:notion\.so|notion\.site|gitbook\.io|readthedocs\.io)$|^docs\./;
const FILE_TYPES = /\.(?:pdf|zip|rar|7z|docx?|pptx?|xlsx?|unitypackage|blend|apk|exe)$/i;

/** First match wins. */
export function iconFor(link: ProjectLink): LinkIcon {
    if (link.icon) return link.icon;
    if (!link.url) return "github"; // an unavailable link is source code unless the front matter says otherwise
    const { hostname, pathname } = new URL(link.url, "https://local.invalid");
    if (FILE_TYPES.test(pathname)) return "files";
    if (GAME_HOSTS.test(hostname)) return "game";
    if (DOC_HOSTS.test(hostname) || /\/wiki(?:\/|$)/.test(pathname)) return "pages"; // includes a GitHub repo's wiki
    if (/(?:^|\.)github\.com$/.test(hostname)) return "github";
    return "globe";
}

export const UNAVAILABLE_LABEL = "Source unavailable";
