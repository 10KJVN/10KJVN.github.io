/**
 * Style lab, round 2: the current dark theme plus the parts of A, B and C that were picked in the review.
 * What is still undecided is an option here, so it can be compared instead of argued about.
 *
 * An option becomes an attribute on <html> (data-n-cards="unfold"), which src/styles/lab/next.css reads.
 * It can be set in the address (?cards=open), or with the Options button, which remembers it in this browser.
 */
export interface OptionValue { value: string; label: string }
export interface LabOption {
    key: "cards" | "engine" | "hi" | "bg" | "corner" | "wave";
    title: string;
    /** The first one is the default. */
    values: OptionValue[];
}

export const OPTIONS: LabOption[] = [
    { key: "cards", title: "Project cards", values: [{ value: "unfold", label: "A. Unfold" }, { value: "open", label: "B. Always open" }] },
    { key: "engine", title: "Engine", values: [{ value: "name", label: "Name" }, { value: "logo", label: "Logo" }] },
    { key: "hi", title: "Highlight", values: [{ value: "ice", label: "Ice" }, { value: "orchid", label: "Orchid" }, { value: "current", label: "Current blue" }] },
    { key: "bg", title: "Background", values: [{ value: "water", label: "Night to deep water" }, { value: "dawn", label: "Night to first light" }, { value: "flat", label: "Flat, as now" }] },
    { key: "corner", title: "Light from the top left", values: [{ value: "on", label: "On" }, { value: "off", label: "Off" }] },
    { key: "wave", title: "Contact wave", values: [{ value: "on", label: "On" }, { value: "off", label: "Off" }] },
];

export const LAB = "/dev/style-lab";
export const NEXT = `${LAB}/next`;

/** Pages that exist in the lab. The navbar's own links are pointed at them; About and Features open the real page. */
export const LAB_PAGES: Record<string, string> = { "/": NEXT, "/projects": `${NEXT}/projects`, "/contact": `${NEXT}/contact` };

export interface Frame {
    label: string;
    /** A page with its options in the address. A real page is always shown in its dark theme here. */
    src: string;
    /** Scroll this element to the top. */
    at?: string;
}
export interface Topic {
    id: string;
    title: string;
    note: string;
    /** Size of the window that is shown, in px. Phone frames are always 390 x 844. */
    height?: number;
    frames: Frame[];
}

const q = (page: string, options: string): string => `${NEXT}${page}?${options}`;

/** The comparison page: one topic at a time, the current site first. */
export const TOPICS: Topic[] = [
    {
        id: "home", title: "Homepage", height: 1000,
        note: "Lit navbar, featured project in the empty panel, role label that bounces. Same layout, type and buttons.",
        frames: [{ label: "Current", src: "/" }, { label: "Round 2", src: q("", "cards=unfold") }],
    },
    {
        id: "cards", title: "Project cards", height: 1500,
        note: "In A the first card is shown unfolded. Normally that happens on hover, on keyboard focus, or with the button on a touch screen.",
        frames: [
            { label: "Current", src: "/projects" },
            { label: "A. Unfold", src: q("/projects", "cards=unfold&demo=open") },
            { label: "B. Always open", src: q("/projects", "cards=open") },
        ],
    },
    {
        id: "engine", title: "Engine", height: 1100,
        note: "With logos, the name appears on hover and focus. On a touch screen it is always there.",
        frames: [{ label: "Name", src: q("/projects", "engine=name") }, { label: "Logo", src: q("/projects", "engine=logo") }],
    },
    {
        id: "highlight", title: "Highlight colour", height: 860,
        note: "Used for text selection, the active filter, the active page in the menu and the seam of an unfolded card. Links and buttons keep the current blue.",
        frames: [
            { label: "Current blue", src: q("/projects", "hi=current&tag=Unity&demo=open") },
            { label: "Ice", src: q("/projects", "hi=ice&tag=Unity&demo=open") },
            { label: "Orchid", src: q("/projects", "hi=orchid&tag=Unity&demo=open") },
        ],
    },
    {
        id: "background", title: "Background", height: 3600,
        note: "The same project page, top to bottom. The colour follows the length of the page, so a long page changes slowly.",
        frames: [
            { label: "Flat, as now", src: q("/projects/first-spark", "bg=flat") },
            { label: "Night to deep water", src: q("/projects/first-spark", "bg=water") },
            { label: "Night to first light", src: q("/projects/first-spark", "bg=dawn") },
        ],
    },
    {
        id: "links", title: "Links & media", height: 900,
        note: "URP has one main link and a Resources list at the bottom of the page. In round 2 both are together under the console.",
        frames: [
            { label: "Current: under the console", src: "/projects/urp", at: "project-console" },
            { label: "Current: end of the page", src: "/projects/urp", at: "#resources" },
            { label: "Round 2", src: q("/projects/urp", "bg=water"), at: "project-console" },
        ],
    },
    {
        id: "contact", title: "Contact", height: 1000,
        note: "The wave runs behind the page and stands still for visitors who prefer less motion. Point at a link.",
        frames: [{ label: "Current", src: "/contact" }, { label: "Round 2", src: q("/contact", "wave=on") }],
    },
];
