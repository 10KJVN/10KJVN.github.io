/**
 * The temporary reel in the homepage hero: hand-picked clips and images that fade into each other.
 * It has nothing to do with a project's own thumbnail or console video, so change it freely.
 *
 *   Reorder       move a block up or down. The first one is what visitors see on arrival.
 *   Add, remove   add or delete a block. One item is fine too: then there is nothing to fade to.
 *   src           an image, GIF or MP4 from public/. Use the original path: the light web version is picked by itself
 *                 (after adding a new file, run scripts/optimize-media.mjs once, see the README).
 *   title         shown under the reel, in bold.
 *   note          shown after it: what you are looking at.
 *   alt           describes the picture for people who can't see it.
 *   page          optional. The project or feature it comes from: "projects/<slug>" or "features/<slug>".
 *                 The title links to it. A page that isn't public yet is not linked on the live site.
 *   seconds       optional. How long it stays. Default: a clip plays once in full, an image stays 6 seconds.
 *
 * The showreel is ready? Set `hero.showreel` in src/config.ts. It takes this space over and nothing else changes.
 */
export interface ReelItem {
    src: string;
    title: string;
    note: string;
    alt: string;
    page?: `projects/${string}` | `features/${string}`;
    seconds?: number;
}

export const heroReel: ReelItem[] = [
    {
        src: "/videos/firstspark/MistTransition.mp4",
        title: "First Spark",
        note: "Animated mist",
        alt: "A lone figure between giant kneeling silhouettes, as glowing mist rolls in and turns the cave white",
        page: "projects/first-spark",
    },
    {
        src: "/videos/starfall/Patrolling.gif",
        title: "Octodrone",
        note: "Patrolling in Operation Starfall",
        alt: "A white octopus-like robot walking back and forth over red alien grass",
        page: "features/octodrone",
    },
    {
        src: "/images/dirtjam/cloudsTweaking.gif",
        title: "Way2Terrain",
        note: "Atmospheric variations explored",
        alt: "Pink and purple cloud variations above a procedural terrain in the Godot editor",
        page: "projects/dirt-jam",
    },
    {
        src: "/videos/zone/DaCatch.mp4",
        title: "Catch Mechanic",
        note: "Live debug layout, work in progress",
        alt: "Unity editor with enemy scripts on the left, catch scripts on the right and the VR game view in the middle",
        page: "features/catch-mechanic",
    },
    {
        src: "/images/kermis/WR01.png",
        title: "Weather Report",
        note: "Sunny state",
        alt: "Tall mushroom-shaped towers under a bright, hazy sky",
        page: "projects/the-kermis",
    },
    {
        src: "/videos/kermis/StarBreak.mp4",
        title: "The Kermis",
        note: "Chain reaction of stars breaking",
        alt: "A fairground shooting gallery where star targets shatter and break the stars next to them",
        page: "projects/the-kermis",
    },
    // Another candidate, the fullscreen shader effect from URP:
    // { src: "/videos/urp/chromatic-aberration-fullscreen.gif", title: "URP", note: "Fullscreen chromatic aberration", alt: "A room whose red, green and blue channels are pulled apart", page: "projects/urp" },
];
