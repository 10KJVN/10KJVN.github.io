/** The views of the style lab (/dev/style-lab). Tokens live in src/styles/lab/<file>.css; the notes here explain them. */
export type ViewId = "current-dark" | "current-light" | "a" | "b" | "c";

export interface Direction {
    id: ViewId;
    name: string;
    /** Which production theme it starts from. */
    base: "dark" | "light";
    idea: string;
    /** Only the experiments have notes for the token sheet. */
    notes?: {
        references: string;
        type: string;
        materials: string;
        edges: string;
        light: string;
        states: string;
        motion: string;
    };
}

export const DIRECTIONS: Direction[] = [
    { id: "current-dark", name: "Current dark", base: "dark", idea: "The site as it is, for comparison." },
    { id: "current-light", name: "Current light", base: "light", idea: "The site as it is, for comparison." },
    {
        id: "a",
        name: "A. Nocturnal Hardware Futurism",
        base: "dark",
        idea: "A console in a dark room, on standby. One cold light from the top left, everything else stays black.",
        notes: {
            references: "PS2 start-up towers, PS3 menu wave, Final Fantasy XIII menus, Dark Aero, trip hop sleeves.",
            type: "Michroma for titles (wide, engineered, small sizes only). Geist for text. JetBrains Mono for readouts.",
            materials: "Matte black panels. Metal only shows as a thin lit edge on the side that faces the light.",
            edges: "Square. One cut corner, bottom right and away from the picture, borrowed from the Project Console. Lines are 1px.",
            light: "Cold light from the top left, fixed. One amber standby LED per view. No glow around objects.",
            states: "Hover switches the top edge light on. Active filters get a light under the word. Focus is an inner ice-blue frame.",
            motion: "160ms, linear, like hardware. The menu wave drifts in 28s. Reduced motion: still.",
        },
    },
    {
        id: "b",
        name: "B. Afterhours Chromecore",
        base: "dark",
        idea: "Outside the club at 4am. Street light from one side, chrome where your hand would go.",
        notes: {
            references: "Chromecore, underground hip hop sleeves, car trim, wet asphalt, frosted club glass.",
            type: "Oswald stays: chrome needs thick strokes. Geist for text. JetBrains Mono for labels.",
            materials: "Chrome on three things only: your name, frames around media, the main button. Frosted glass only where light shines behind it.",
            edges: "Small radius on frames, full pill on buttons. Text sits next to media, never in a box around it.",
            light: "Warm sodium light from the bottom right, faint cold light at the top left. Fixed to the window.",
            states: "Hover moves the reflection along the chrome. Active is solid chrome. Focus is an orange ring with a gap.",
            motion: "320ms, slow start and end, like something heavy. Reduced motion: no moving reflection.",
        },
    },
    {
        id: "c",
        name: "C. Dream Hardware",
        base: "light",
        idea: "The same night, just before sunrise. The console is still on and the window is open.",
        notes: {
            references: "Wii menu channels, white PSP, dream pop and shoegaze sleeves, Gen X Soft Club, Ray of Light.",
            type: "M PLUS Rounded 1c for titles, in sentence case. Geist for text and labels. No monospace labels.",
            materials: "Milky translucent plastic with a white bevel. A pearl sheen on the bezel of what you touch.",
            edges: "Round on things you press (channels, buttons). Information panels stay nearly square.",
            light: "Night at the top of the page, sunrise when you scroll. Shadows are blue, never grey.",
            states: "Hover lights a sky-blue ring and lifts 2px. Active is a pressed blue pill. Focus is a dark blue ring.",
            motion: "220ms with a slight settle. Reduced motion: colour changes only.",
        },
    },
];

/** Shown in the token sheet, with the value read live from the page. */
export const TOKEN_GROUPS: { title: string; vars: [string, string][] }[] = [
    { title: "Surfaces", vars: [["--color-background", "Background"], ["--color-surface", "Panel"], ["--color-surface-alt", "Panel, raised"]] },
    { title: "Text", vars: [["--color-text", "Text"], ["--color-soft", "Running text"], ["--color-muted", "Secondary"]] },
    { title: "Interaction", vars: [["--color-accent", "Accent"], ["--color-on-accent", "On accent"], ["--color-hover", "Hover"]] },
    { title: "Atmosphere", vars: [["--color-primary", "Primary"], ["--color-chrome", "Chrome"], ["--color-warm", "Warm"]] },
    { title: "Lines", vars: [["--color-border", "Line"], ["--color-border-strong", "Line, strong"]] },
];
