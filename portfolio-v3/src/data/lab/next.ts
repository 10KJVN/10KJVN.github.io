/**
 * Style lab, round 4: the chosen direction, in the dark and the light theme.
 * What was decided is simply how the lab looks now. The earlier variants are in the Git history (round 3).
 *
 * What is still undecided is an option here. An option becomes an attribute on <html> (data-n-hi="ice"), which
 * src/styles/lab/next.css reads. It can be set in the address (?hi=orchid&theme=light), or with the Options button, which
 * remembers it in this browser. The theme follows the switch in the navbar.
 */
export interface OptionValue { value: string; label: string }
export interface LabOption {
    key: "hi";
    title: string;
    /** The first one is the default. */
    values: OptionValue[];
}

export const OPTIONS: LabOption[] = [
    { key: "hi", title: "Highlight colour, dark theme", values: [{ value: "ice", label: "Ice" }, { value: "orchid", label: "Orchid" }, { value: "current", label: "Current blue" }] },
];

export const LAB = "/dev/style-lab";
export const NEXT = `${LAB}/next`;

/** Pages that exist in the lab. The navbar's own links are pointed at them. A feature's own page opens on the real site. */
export const LAB_PAGES: Record<string, string> = { "/": NEXT, "/projects": `${NEXT}/projects`, "/about": `${NEXT}/about`, "/features": `${NEXT}/features`, "/contact": `${NEXT}/contact` };

export interface Frame {
    label: string;
    /** A page with its options in the address. */
    src: string;
    /** The theme to show it in. Default: dark. */
    theme?: "dark" | "light";
    /** Scroll this element to the top. */
    at?: string;
}
export interface Topic {
    id: string;
    title: string;
    note: string;
    /** Size of the window that is shown, in px. */
    width?: number;
    height?: number;
    /** Phone frames under the desktop ones, 390 x 844. Default: yes. */
    phone?: boolean;
    /** Frames next to each other. Default: all of them. */
    perRow?: number;
    frames: Frame[];
}

const lab = (label: string, page: string, options = "", theme: "dark" | "light" = "dark", at?: string): Frame => ({ label, theme, at, src: `${NEXT}${page}?theme=${theme}${options && `&${options}`}` });

/** The current site and round 4, in both themes. */
const both = (path: string, page: string, options = "", at?: string): Frame[] => (["dark", "light"] as const).flatMap((theme) => [
    { label: `Current, ${theme}`, theme, src: path, at },
    lab(`Round 4, ${theme}`, page, options, theme, at),
]);

/** The comparison page: one topic at a time, the current site next to round 4. */
export const TOPICS: Topic[] = [
    {
        id: "background", title: "Background", height: 4200, phone: false,
        note: "The same project page from top to bottom. Light runs from First Light at the top to Deep Water at the bottom, muted and with grain. Dark stays flat.",
        frames: [{ label: "Light, as now", theme: "light", src: "/projects/first-spark" }, lab("Light, round 4", "/projects/first-spark", "", "light"), lab("Dark, round 4", "/projects/first-spark")],
    },
    { id: "home", title: "Homepage", height: 900, perRow: 2, note: "The reel with its seven items, and the ambient light in the top right corner. Reach for the theme switch to preview the light of the other theme.", frames: both("/", "") },
    { id: "grid", title: "Projects", width: 1920, height: 2900, perRow: 2, note: "Shown at 1920 wide. Rest on a card, or use its arrow: it unfolds and the cards below it make room.", frames: both("/projects", "/projects") },
    {
        id: "cards", title: "An unfolded card", height: 1500, perRow: 2,
        note: "The first card is unfolded. The two cards next to it stay where they are, and everything below moves down.",
        frames: [lab("Dark, folded", "/projects"), lab("Dark, unfolded", "/projects", "demo=open"), lab("Light, folded", "/projects", "", "light"), lab("Light, unfolded", "/projects", "demo=open", "light")],
    },
    { id: "headings", title: "Headings", height: 1500, perRow: 2, note: "Restrained: the site's own typeface in its heaviest weight. All headings on one page, then About.", frames: [lab("All headings, dark", "/headings"), lab("All headings, light", "/headings", "", "light"), lab("About, dark", "/about"), lab("About, light", "/about", "", "light")] },
    { id: "contact", title: "Contact", height: 1000, perRow: 2, note: "Point at a link. Light: purple and dark blue turn into orange. Dark: the night turns into the green of the Lifestream.", frames: both("/contact", "/contact") },
    {
        id: "status", title: "Status and team", height: 760, perRow: 2,
        note: "The team icons are glossy in the light theme (green for solo, orange and red for a group) and blue in the dark one. The note under the grid shows the three status colours.",
        frames: [lab("Dark", "/projects", "demo=note", "dark", ".project-grid > :last-child"), lab("Light", "/projects", "demo=note", "light", ".project-grid > :last-child")],
    },
];
