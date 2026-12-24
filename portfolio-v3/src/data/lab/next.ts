/**
 * Style lab, round 3: the decisions of the last review, in the dark and the light theme.
 * What is still undecided is an option here, so it can be compared instead of argued about.
 *
 * An option becomes an attribute on <html> (data-n-cards="hover"), which src/styles/lab/next.css reads.
 * It can be set in the address (?cards=open&theme=light), or with the Options button, which remembers it in this browser.
 * The theme follows the switch in the navbar.
 */
export interface OptionValue { value: string; label: string }
export interface LabOption {
    key: "bg" | "head" | "wave" | "hero" | "cards" | "engine" | "ambient" | "hi";
    title: string;
    /** The first one is the default. */
    values: OptionValue[];
}

export const OPTIONS: LabOption[] = [
    { key: "bg", title: "Background, light theme", values: [{ value: "a", label: "A. Deep water to first light" }, { value: "b", label: "B. First light to deep water" }, { value: "now", label: "As now" }] },
    { key: "head", title: "Headings", values: [{ value: "bold", label: "Poster" }, { value: "restrained", label: "Restrained" }, { value: "now", label: "As now" }] },
    { key: "wave", title: "Contact wave", values: [{ value: "on", label: "On" }, { value: "reverse", label: "Light: orange first" }, { value: "off", label: "Off" }] },
    { key: "hero", title: "Homepage hero", values: [{ value: "reel", label: "Reel" }, { value: "urp", label: "One project" }] },
    { key: "cards", title: "Project cards open", values: [{ value: "arrow", label: "With the arrow" }, { value: "hover", label: "Also on hover" }, { value: "open", label: "Always open" }] },
    { key: "engine", title: "Engine", values: [{ value: "name", label: "Name" }, { value: "logo", label: "Logo" }] },
    { key: "ambient", title: "Ambient light", values: [{ value: "off", label: "Off" }, { value: "left", label: "Top left" }, { value: "right", label: "Top right" }] },
    { key: "hi", title: "Highlight, dark theme", values: [{ value: "ice", label: "Ice" }, { value: "orchid", label: "Orchid" }, { value: "current", label: "Current blue" }] },
];

export const LAB = "/dev/style-lab";
export const NEXT = `${LAB}/next`;

/** Pages that exist in the lab. The navbar's own links are pointed at them; About and Features open the real page. */
export const LAB_PAGES: Record<string, string> = { "/": NEXT, "/projects": `${NEXT}/projects`, "/contact": `${NEXT}/contact` };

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

/** The comparison page: one topic at a time, the current site first. */
export const TOPICS: Topic[] = [
    {
        id: "background", title: "Background", height: 4200, phone: false,
        note: "The same project page from top to bottom. Dark stays flat. Light combines the two presets of round 2, in both orders. The colour follows the length of the page, so a long page changes slowly.",
        frames: [
            { label: "Light, as now", theme: "light", src: "/projects/first-spark" },
            lab("Light A. Deep water to first light", "/projects/first-spark", "bg=a", "light"),
            lab("Light B. First light to deep water", "/projects/first-spark", "bg=b", "light"),
            lab("Dark, flat nocturnal", "/projects/first-spark"),
        ],
    },
    {
        id: "grid", title: "Project grid", width: 1920, height: 2900, perRow: 2,
        note: "Three card sizes on one grid over the full width. Regular is one project, medium one large feature, large two features or a scope to match. Shown at 1920 wide.",
        frames: [{ label: "Current", src: "/projects" }, lab("Round 3", "/projects"), { label: "Current, light", theme: "light", src: "/projects" }, lab("Round 3, light", "/projects", "", "light")],
    },
    {
        id: "cards", title: "Project cards", height: 1250,
        note: "Status, title and role on the left; team, year, engine and the arrow on the right. The first card is shown open. The question is how a card opens.",
        frames: [lab("With the arrow", "/projects", "cards=arrow&demo=open"), lab("Always open", "/projects", "cards=open"), lab("With logos", "/projects", "engine=logo&demo=open")],
    },
    {
        id: "headings", title: "Headings", height: 1500, perRow: 3,
        note: "All headings of the site in two weights, next to the current one.",
        frames: (["dark", "light"] as const).flatMap((theme) => [["As now", "now"], ["Restrained", "restrained"], ["Poster", "bold"]].map(([label, head]) => lab(`${label}, ${theme}`, "/headings", `head=${head}`, theme))),
    },
    {
        id: "bars", title: "Navbar and footer", height: 900, perRow: 2,
        note: "A thin reflective line under the logo that fades to the right, and the same line turned around above the contact links. The logo lights up when you reach for it, the contact links when the footer comes into view. The ambient light is a separate option and off by default.",
        frames: [lab("Dark, footer in view", "/contact", "wave=off", "dark", ".site-footer"), lab("Light, footer in view", "/contact", "wave=off", "light", ".site-footer"), lab("Dark, ambient light left", "", "ambient=left"), lab("Dark, ambient light right", "", "ambient=right")],
    },
    {
        id: "contact", title: "Contact", height: 1000, perRow: 2,
        note: "Dark: stars above the title and a wave that turns into the Lifestream when you reach for a link. Light: the blue, purple and orange of Heaven or Las Vegas. Point at a link to see it change.",
        frames: [{ label: "Current", src: "/contact" }, lab("Round 3, dark", "/contact"), lab("Round 3, light", "/contact", "", "light"), lab("Light, orange first", "/contact", "wave=reverse", "light")],
    },
    {
        id: "status", title: "Status colours", height: 760, perRow: 2,
        note: "Completed is violet now, in the console and on the cards. The note under the project grid shows all three states next to each other.",
        frames: [lab("Dark", "/projects/dirt-jam", "", "dark", "project-console"), lab("Light", "/projects/dirt-jam", "", "light", "project-console"), lab("Dark, cards", "/projects", "demo=note", "dark", ".project-grid > :last-child"), lab("Light, cards", "/projects", "demo=note", "light", ".project-grid > :last-child")],
    },
    {
        id: "links", title: "Links", height: 900,
        note: "The main links stay in the strip under the console, the source code first. The Resources list at the end of the page becomes a row of pills and keeps its explanations.",
        frames: [lab("Under the console", "/projects/dirt-jam", "", "dark", "project-console"), { label: "Current: end of the page", src: "/projects/urp", at: "#resources" }, lab("Round 3: end of the page", "/projects/urp", "", "dark", "#resources")],
    },
    {
        id: "home", title: "Homepage", height: 900,
        note: "The large panel is reserved for the showreel. Until then: the temporary reel, or one project.",
        frames: [lab("Reel", ""), lab("Reel, light", "", "", "light"), lab("One project", "", "hero=urp")],
    },
];
