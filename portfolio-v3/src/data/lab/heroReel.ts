/**
 * The final sequence of the temporary homepage reel: the six items of src/data/heroReel.ts, in that order, and URP last.
 * How the list works is explained there. To take it over: turn on the URP block at the end of that file and delete this one.
 */
import { heroReel, type ReelItem } from "../heroReel";

export const labReel: ReelItem[] = [
    ...heroReel,
    {
        src: "/videos/urp/chromatic-aberration-fullscreen.gif",
        title: "URP",
        note: "Fullscreen effect: RGB channels split across the entire screen with customizable offset",
        alt: "A room whose red, green and blue channels are pulled apart",
        page: "projects/urp",
    },
];
