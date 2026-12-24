/**
 * How large each project is on the lab's Projects page, and in which order they come.
 *
 *   regular  1x    a standalone project
 *   medium   1.5x  one substantial feature of its own (Parachute Panic: the Highscore System)
 *   large    2x    two features, or a scope to match (Operation Starfall, Z0NE)
 *
 * Move a line to change the order. The grid fills its rows by itself (src/lib/lab/packCards.ts).
 * Entries that are still a preview are shown in this lab with a "Preview" mark; the live site keeps leaving them out.
 */
import type { CardSize } from "../../lib/lab/packCards";

export interface GridItem { type: "project" | "feature"; slug: string; size: CardSize; group: string }

const item = (type: GridItem["type"], slug: string, size: CardSize, group: string): GridItem => ({ type, slug, size, group });

export const GRID: GridItem[] = [
    item("project", "zone", "large", "Student work"),
    item("project", "urp", "regular", "Personal work"),
    item("project", "first-spark", "regular", "Personal work"),
    item("project", "operation-starfall", "large", "Student work"),
    item("project", "dirt-jam", "regular", "Experiment"),
    item("project", "the-kermis", "regular", "Student work"),
    item("project", "parachute", "medium", "Personal work"),
    item("project", "the-ensemble", "medium", "Client work"), // a suggestion: two years of client work with its own Component Filter
    item("project", "candy-dandy", "regular", "Student work"),
    item("feature", "shopify-api", "regular", "Client work"),
    item("feature", "imagine-trailer", "regular", "Student work"),
];
