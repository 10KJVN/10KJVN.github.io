/**
 * Site-wide settings you are likely to want to tweak. Change a value here and rebuild: nothing else to edit.
 */
export const siteConfig = {
    /**
     * Page transitions (Astro view transitions).
     *   enabled: false  -> the site behaves exactly as before: normal page loads, the transition router isn't loaded.
     *   enabled: true   -> a short cross-fade between pages, and navigation without a full reload.
     * Transitions are skipped automatically for visitors who prefer reduced motion.
     */
    pageTransitions: {
        enabled: true,
        /** Length of the cross-fade in milliseconds. 120 to 250 feels subtle. */
        durationMs: 180,
    },

    /**
     * Light theme (Gen X Soft Club). The three palettes live in src/styles/light-theme.css,
     * the two console housings in src/styles/console/theme.css.
     *   variant:        "soft-club" (A. Soft Club Core) | "wii-mineral" (B. Wii Mineral) | "dream-pop" (C. Dream Pop Haze)
     *   consoleHousing: "wii-pearl" (A. Clean Wii Pearl) | "psp-grain" (B. PSP Grain / Pearl)
     * PROVISIONAL: these are placeholders so the site renders, not a final choice. Pick the final ones after review.
     * In `npm run dev` the floating Theme lab panel overrides both while you browse, without changing this file
     * or the visitor's light/dark preference.
     */
    lightTheme: {
        variant: "dream-pop" as "soft-club" | "wii-mineral" | "dream-pop",
        consoleHousing: "psp-grain" as "wii-pearl" | "psp-grain",
    },

    /**
     * The large visual in the homepage hero.
     *   showreel: ""     the temporary reel of clips and images, picked in src/data/heroReel.ts.
     *   showreel: "..."  the finished showreel: a YouTube link, or the path of an .mp4 in public/. Same place, same size.
     */
    hero: {
        showreel: "",
        showreelTitle: "Showreel",
    },

    /**
     * CV / resume. The PDF lives in public/documents/cv/. To publish a new version, overwrite that file
     * (keep the name), or change `href` if you rename it. The link is hidden if the file doesn't exist.
     */
    cv: {
        href: "/documents/cv/Jahvairo-Monkau-CV.pdf",
        label: "Download CV",
    },

    /**
     * Link previews: what LinkedIn, Discord and others show when a page is shared. Project and feature pages use their
     * own thumbnail; every other page uses `image`. A dedicated 1200x630 PNG or JPG would look best here.
     */
    share: {
        siteName: "Jahvairo Monkau",
        image: "/images/thumbnails/DirtJamThumb.png",
    },

    /** Table of contents on project/feature pages. */
    toc: {
        /** Pages with fewer headings than this don't get a TOC (it would add nothing). */
        minHeadings: 4,
        title: "On this page",
    },
};
