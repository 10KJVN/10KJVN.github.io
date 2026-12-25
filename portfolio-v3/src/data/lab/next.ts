/**
 * Style lab, round 5: the chosen direction, in the dark and the light theme.
 * What was decided is simply how the lab looks now. The earlier variants are in the Git history (rounds 3 and 4).
 *
 * What is still undecided is an option here. An option becomes an attribute on <html> (data-n-bg="violet"), which the
 * stylesheets of the lab read. It can be set in the address (?bg=mostly&theme=light), or with the Options button, which
 * remembers it in this browser. The theme follows the switch in the navbar.
 */
export interface OptionValue { value: string; label: string }
export interface LabOption {
    key: "bg" | "text" | "more" | "all";
    title: string;
    /** The first one is the default. */
    values: OptionValue[];
}

export const OPTIONS: LabOption[] = [
    {
        key: "bg", title: "Background, light theme",
        values: [
            { value: "violet-teal", label: "Violet, teal at the bottom" }, { value: "violet", label: "Violet" }, { value: "spread", label: "Both colours, like 1C" },
            { value: "mostly", label: "One colour, 80%" }, { value: "round4", label: "Round 4" }, { value: "dusk", label: "Deep violet, light text" },
        ],
    },
    { key: "text", title: "Text, light theme", values: [{ value: "c", label: "C: deeper ink, a little heavier" }, { value: "b", label: "B: weight 500" }, { value: "a", label: "A: round 4" }] },
    { key: "more", title: "See more projects, dark theme", values: [{ value: "glow", label: "A: ice glow" }, { value: "fill", label: "B: fills when you reach for it" }] },
    { key: "all", title: "Expand all", values: [{ value: "both", label: "Bulb and words" }, { value: "text", label: "A: words" }, { value: "bulb", label: "B: bulb" }] },
];

export const LAB = "/dev/style-lab";
export const NEXT = `${LAB}/next`;

/** Pages that exist in the lab. The navbar's own links are pointed at them. Project and feature pages: NextLayout.astro. */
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
    /** Phones next to each other. Default: as many as there are frames. */
    phonesPerRow?: number;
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

/** The backgrounds next to each other: the four that were asked for, then the two extras. */
const BACKGROUNDS: [string, string][] = [["Round 4", "round4"], ["Both colours, like 1C", "spread"], ["One colour, 80%", "mostly"], ["Violet, teal at the bottom", "violet-teal"], ["Violet, nothing else", "violet"], ["Deep violet, light text", "dusk"]];
const backgrounds = (page: string, at?: string): Frame[] => BACKGROUNDS.map(([label, value]) => lab(label, page, `bg=${value}`, "light", at));
const texts = (page: string, at?: string): Frame[] => [["A: round 4", "a"], ["B: weight 500", "b"], ["C: deeper ink, weight 450", "c"]].map(([label, value]) => lab(label, page, `text=${value}`, "light", at));
/** Both themes. */
const both = (page: string, options = "", at?: string): Frame[] => (["light", "dark"] as const).map((theme) => lab(theme === "light" ? "Light" : "Dark", page, options, theme, at));

/** The comparison page, one topic at a time. First what is still open, then what was made this round. */
export const TOPICS: Topic[] = [
    { id: "background", title: "Background: whole page", height: 6400, phone: false, perRow: 6, note: "The same project page from top to bottom. The colours come from your reference picture. All of them except round 4 are equally bright from top to bottom.", frames: backgrounds("/projects/dirt-jam") },
    { id: "background-reading", title: "Background: reading", perRow: 3, phonesPerRow: 6, note: "In the middle of a long page. Judge the background here, not on the homepage: this is where people spend their time.", frames: backgrounds("/projects/dirt-jam", ".mdx-content h2:nth-of-type(2)") },
    { id: "background-home", title: "Background: homepage", perRow: 3, phonesPerRow: 6, note: "The first screen. The panel behind the reel follows the background, so there are no two gradients next to each other.", frames: backgrounds("") },
    { id: "background-footer", title: "Background: footer", perRow: 3, phone: false, note: "The end of a page. The teal here is the light that escapes from under the page.", frames: backgrounds("/projects/dirt-jam", ".site-footer") },
    { id: "text", title: "Text", perRow: 3, note: "Three treatments of the running text on the same background. Bold stays bold in all of them. On this page and the captions are the improved ones everywhere.", frames: texts("/projects/dirt-jam", ".mdx-content h2:nth-of-type(2)") },
    { id: "more", title: "See more projects", height: 520, perRow: 2, phone: false, note: "Dark theme. Hover, tab to it and press it. A always glows a little, in ice. B is calm until you reach for it.", frames: [lab("A: ice glow", "", "more=glow", "dark", ".see-more"), lab("B: fills when you reach for it", "", "more=fill", "dark", ".see-more")] },
    {
        id: "all", title: "Expand all", height: 620, perRow: 3, phonesPerRow: 6, note: "Three ways to show the same button. It opens or closes every card you can see and follows the filters.",
        frames: (["light", "dark"] as const).flatMap((theme) => [lab(`Bulb and words, ${theme}`, "/projects", "all=both", theme), lab(`A: words, ${theme}`, "/projects", "all=text", theme), lab(`B: bulb, ${theme}`, "/projects", "all=bulb", theme)]),
    },
    { id: "expanded", title: "All cards open", height: 3600, perRow: 4, phone: false, note: "Folded and expanded, in both themes. The cards push everything below them down.", frames: [...both("/projects"), ...both("/projects", "demo=all")] },
    { id: "states", title: "Every state", height: 1420, perRow: 2, note: "One row per role: at rest, hover, focus, pressed and disabled. Only this page shows them all at once.", frames: both("/states") },
    { id: "features", title: "Features", height: 1000, perRow: 2, note: "Still small and quiet, next to the project cards.", frames: both("/features") },
];
