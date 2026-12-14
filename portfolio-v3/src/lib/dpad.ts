/**
 * Shape data for the Project Console's D-pad (ProjectConsole.astro).
 *
 * Each of the four buttons is a wedge-shaped CSS `clip-path: polygon(...)`, calculated here at build time so
 * the component markup stays short. Only the shape lives here: colours and effects are CSS
 * (ProjectConsole.astro and src/styles/console/).
 *
 * All sizes are percentages of the square D-pad box, measured from its centre (50 = the box edge).
 */
import type { Direction, NavTarget, ResolvedNav } from "./heroNav";

/** How far the buttons reach from the centre. Bigger = bigger buttons, less margin to the housing. */
const OUTER: number = 44;
/** Width of the empty X between the buttons. */
const GAP: number = 3.0;
/** The flat cut at each button's inner tip. 0 = a sharp point. */
const FLAT: number = 4;
/** Rim thickness: the line that lights up on hover and focus. */
const RIM: number = 1.4;

/** Points on each wedge's curved outer edge. More = smoother curve, longer CSS. */
const CURVE_STEPS: number = 14;

/** One D-pad button, ready to render. */
export interface PadView {
    dir: Direction;
    /** Rotation in degrees, clockwise from "up". Also rotates the arrow icon. */
    turn: number;
    /** clip-path of the whole button. Its visible edge is the rim. */
    rim: string;
    /** clip-path of the face: the same wedge pulled in by the rim thickness. */
    face: string;
    /** Where the button links to, or null for an inactive (drawn but disabled) direction. */
    target: NavTarget | null;
}

/** Clockwise from the top. This is also the keyboard Tab order. */
const PAD_ORDER: { dir: Direction; turn: number }[] = [
    { dir: "up", turn: 0 },
    { dir: "right", turn: 90 },
    { dir: "down", turn: 180 },
    { dir: "left", turn: 270 },
];

/** The "up" wedge, rotated clockwise by `turn` degrees, as a CSS polygon(). */
function wedge(radius: number, gap: number, turn: number): string {
    // Where the wedge's slanted sides meet the outer circle.
    const edgeU: number = (-gap + Math.sqrt(2 * radius * radius - gap * gap)) / 2;
    const edgeV: number = edgeU + gap;
    const firstAngle: number = Math.atan2(edgeV, edgeU);
    const lastAngle: number = Math.PI - firstAngle;

    // The flat inner tip, then the curved outer edge from one side to the other.
    const points: [number, number][] = [[-FLAT, FLAT + gap], [FLAT, FLAT + gap]];
    for (let i: number = 0; i <= CURVE_STEPS; i++) {
        const angle: number = firstAngle + ((lastAngle - firstAngle) * i) / CURVE_STEPS;
        points.push([radius * Math.cos(angle), radius * Math.sin(angle)]);
    }

    // Rotate around the centre and convert to CSS percentages (y points down in CSS).
    const rad: number = (turn * Math.PI) / 180;
    const corners: string[] = points.map(([u, v]: [number, number]): string => {
        const dx: number = u;
        const dy: number = -v;
        const x: number = 50 + dx * Math.cos(rad) - dy * Math.sin(rad);
        const y: number = 50 + dx * Math.sin(rad) + dy * Math.cos(rad);
        return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
    });
    return `polygon(${corners.join(", ")})`;
}

/** The four D-pad buttons for a page, given its resolved navigation (see resolveHeroNav in ./heroNav.ts). */
export function buildPads(navigation: ResolvedNav): PadView[] {
    return PAD_ORDER.map(({ dir, turn }): PadView => ({
        dir,
        turn,
        rim: wedge(OUTER, GAP, turn),
        // Pulled in by the rim on every side, so the rim is an even line all round.
        face: wedge(OUTER - RIM, GAP + RIM * Math.SQRT2, turn),
        target: navigation[dir],
    }));
}
