/**
 * Turns a project or feature into what the information strip of a lab card shows.
 * Everything comes from the existing front matter. A field that is missing stays missing: nothing is guessed.
 */
import { toCard, type Card, type Entry } from "../cards";
import { resolveEngines, type EngineMark } from "../engineLogos";
import type { LinkIcon, ProjectLink } from "../projectLinks";

export type Status = "ongoing" | "on-hold" | "completed";

/** Same words as the Project Console (STATUS_LABEL in ProjectConsole.astro). */
export const STATUS_LABEL: Record<Status, string> = { ongoing: "Ongoing", "on-hold": "On hold", completed: "Completed" };

export interface Team {
    kind: "solo" | "group";
    /** The front matter text, for the tooltip and screen readers. */
    text: string;
}

export interface StripCard extends Card {
    id: string;
    role?: string;
    engines: EngineMark[];
    year?: string;
    /** Year in full words for screen readers, only when it differs from what is shown. */
    yearSpoken?: string;
    status?: Status;
    team?: Team;
}

/** "Solo" is one person. Anything else, "Solo + 3 contributors" included, had more people in it. */
export function readTeam(teamSize: string | undefined): Team | undefined {
    const text = teamSize?.trim();
    if (!text) return undefined;
    return { kind: /^(?:solo|1(?: \w+)?)$/i.test(text) ? "solo" : "group", text };
}

/** One year stays as it is. A period becomes '23–'25, however it was typed (2023–2025, 2023—2025, '23 - '25). */
export function shortYear(year: number | string | undefined): { shown: string; spoken?: string } | undefined {
    if (year === undefined) return undefined;
    const text = String(year).trim();
    const period = /^(?:20|['’])?(\d{2})\s*[-–—]\s*(?:20|['’])?(\d{2})$/.exec(text);
    return period ? { shown: `'${period[1]}–'${period[2]}`, spoken: `20${period[1]} to 20${period[2]}` } : { shown: text };
}

export function toStripCard(entry: Entry): StripCard {
    const { role, engine, year, heroStatus, teamSize } = entry.data;
    const when = shortYear(year);
    return {
        ...toCard(entry),
        id: entry.id,
        role,
        engines: resolveEngines(engine),
        year: when?.shown,
        yearSpoken: when?.spoken,
        status: heroStatus,
        team: readTeam(teamSize),
    };
}

/** The links that stay in the strip under the console: the source code first, then the rest as written, five at most. */
export const MAX_PRIMARY = 5;
export function primaryLinks(links: ProjectLink[]): { primary: ProjectLink[]; more: ProjectLink[] } {
    const isCode = (link: ProjectLink): boolean => /^https:\/\/github\.com\//.test(link.url ?? "");
    const first = links.find(isCode);
    const sorted = first ? [first, ...links.filter((link) => link !== first)] : links;
    return { primary: sorted.slice(0, MAX_PRIMARY), more: sorted.slice(MAX_PRIMARY) };
}

export interface Resource extends ProjectLink {
    label: string;
    url: string;
    /** The remark behind the link in the write-up, e.g. "official URP manual". */
    about?: string;
}

/**
 * Reads the "## Resources" list at the end of a write-up, so the lab can show those links in Links & media without
 * changing any content. If one of the lines has no link (yet), the list can't move and stays where it is: [].
 */
export function readResources(body: string | undefined, links: ProjectLink[]): Resource[] {
    const list = /^## Resources\s*\n([\s\S]*?)(?=^#{1,2} |$(?![\s\S]))/m.exec(body ?? "")?.[1] ?? "";
    const lines = list.split("\n").map((line) => line.trim()).filter((line) => line.startsWith("- "));
    const found = lines.map((line) => /^- \[(.+?)\]\((\S+?)\)(?:\s*\((.+)\))?$/.exec(line));
    if (found.some((match) => match === null)) return [];
    return found
        .map((match): Resource => ({ label: match![1], url: match![2], about: match![3] }))
        .filter((item) => !links.some((link) => link.url === item.url));
}

/** Leaves this website (as opposed to a file in public/). */
export const isExternal = (url: string): boolean => /^https?:/.test(url);

/** "PDF" for /documents/pitch.pdf. Shown instead of the arrow, because it opens a file and not another website. */
export const fileType = (url: string): string | undefined => (isExternal(url) ? undefined : /\.(\w{2,4})$/.exec(url)?.[1].toUpperCase());

export type { LinkIcon };
