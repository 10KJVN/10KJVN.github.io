/**
 * The Contact page wave: the PS3 menu ribbon, and the Lifestream when you reach for a contact link.
 * Plain 2D canvas, no library. One ribbon is drawn as a bundle of thin lines between two edges that slowly twist
 * around each other; where the lines come together it looks bright, like light on silk.
 *
 * Kept cheap on purpose: 30 frames per second, at most 1.5x pixel density, and no drawing at all while the canvas is off
 * screen, the tab is hidden, or the visitor prefers reduced motion (then one still picture is drawn).
 *
 * Colours: one pair at rest and one pair while a contact link is pointed at or focused. Each pair runs from left to right.
 *   dark   the cold light of the night, then the green of the Lifestream
 *   light  the sleeve of Cocteau Twins' "Heaven or Las Vegas": dark blue into purple, then red into orange.
 *          With data-n-wave="reverse" the two change places.
 *
 * Tune: LINES (density), SPEED (1 = as designed, 0.5 = half speed), PALETTES, and the strengths in `draw`.
 */
const LINES = 38;
const MOTES = 20;
const FPS = 30;
const SPEED = 1;
type Rgb = [number, number, number];
type Pair = [Rgb, Rgb];
interface Palette { rest: Pair; reach: Pair; /** Light adds up on a dark page. On a light page it is ink instead. */ ink: boolean }
const PALETTES: Record<"dark" | "light", Palette> = {
    dark: { rest: [[146, 184, 246], [146, 184, 246]], reach: [[122, 240, 196], [122, 240, 196]], ink: false },
    light: { rest: [[34, 40, 128], [104, 44, 140]], reach: [[206, 44, 34], [238, 122, 24]], ink: true },
};
const root = document.documentElement;
const palette = (): Palette => {
    const chosen = PALETTES[root.dataset.theme === "light" ? "light" : "dark"];
    return chosen.ink && root.dataset.nWave === "reverse" ? { ...chosen, rest: chosen.reach, reach: chosen.rest } : chosen;
};
const mix = (a: Rgb, b: Rgb, t: number): Rgb => a.map((value, i) => Math.round(value + (b[i] - value) * t)) as Rgb;

export function startWave(canvas: HTMLCanvasElement, links: Iterable<HTMLElement>): () => void {
    const context = canvas.getContext("2d");
    if (!context) return () => {};
    const ctx = context;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, time = 40, last = 0, frame = 0, onScreen = false;
    let near = 0, nearTarget = 0; // 0 = night, 1 = Lifestream

    /** Height of the ribbon at x, for a line between its two edges (u from 0 to 1). `s` keeps the wave length steady on phones. */
    const at = (s: number, u: number): number => {
        const centre = 0.5 + 0.15 * Math.sin(s * 2.1 + time * 0.2) + 0.06 * Math.sin(s * 4.3 - time * 0.31 + 1.2);
        const twist = 0.17 * Math.sin(s * 1.6 - time * 0.13 + 0.6) + 0.06 * Math.sin(s * 3.3 + time * 0.19);
        const fold = 0.03 * Math.sin(s * 5.2 + u * 3.4 + time * 0.36) * (1 - Math.abs(2 * u - 1));
        return (centre + twist * (2 * u - 1) + fold) * height;
    };

    const draw = (): void => {
        const scale = Math.max(width * 0.6, 520);
        const { rest, reach, ink } = palette();
        const from = mix(rest[0], reach[0], near);
        const to = mix(rest[1], reach[1], near);
        const weight = ink ? 2.4 : 1;
        const fade = (alpha: number): CanvasGradient => {
            const gradient = ctx.createLinearGradient(0, 0, width, 0);
            [[0, 0], [0.18, 0.7], [0.62, 1], [1, 0.25]].forEach(([stop, part]) => gradient.addColorStop(stop, `rgb(${mix(from, to, stop).join(" ")} / ${Math.min(1, alpha * part * weight)})`));
            return gradient;
        };
        const trace = (u: number, back = false): void => {
            for (let i = 0, steps = Math.ceil(width / 14); i <= steps; i += 1) {
                const x = ((back ? steps - i : i) / steps) * width;
                ctx.lineTo(x, at(x / scale, u));
            }
        };

        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = ink ? "source-over" : "lighter";
        ctx.beginPath(); trace(0); trace(1, true); ctx.closePath();
        ctx.fillStyle = fade(0.075 + 0.035 * near);
        ctx.fill();

        ctx.lineWidth = 1;
        // Brighter towards the crest, so the ribbon has a lit and a dark side.
        const thread = [0.2, 0.13, 0.09, 0.065].map((alpha) => fade(alpha * (1 + 0.35 * near)));
        for (let i = 1; i < LINES - 1; i += 1) { ctx.strokeStyle = thread[Math.floor((i / LINES) * 4)]; ctx.beginPath(); trace(i / (LINES - 1)); ctx.stroke(); }
        ctx.lineWidth = 1.6; ctx.strokeStyle = fade(0.85); ctx.beginPath(); trace(0); ctx.stroke();
        ctx.lineWidth = 1; ctx.strokeStyle = fade(0.26); ctx.beginPath(); trace(1); ctx.stroke();

        for (let i = 0; i < MOTES; i += 1) {
            const place = (i * 0.61803 + time * (0.006 + (i % 5) * 0.0016)) % 1;
            const x = place * width;
            const y = at(x / scale, (i * 0.377) % 1) + Math.sin(i * 7 + time * 0.5) * height * 0.05;
            const light = (0.4 + 0.5 * Math.abs(Math.sin(time * 0.6 + i * 2.4))) * Math.sin(place * Math.PI) * (0.6 + 0.6 * near);
            ctx.fillStyle = `rgb(${mix(from, to, place).join(" ")} / ${light})`;
            ctx.beginPath(); ctx.arc(x, y, 0.8 + (i % 3) * 0.45, 0, Math.PI * 2); ctx.fill();
        }
    };

    const tick = (now: number): void => {
        frame = requestAnimationFrame(tick);
        if (now - last < 1000 / FPS - 2) return;
        time += Math.min((now - last) / 1000, 0.1) * SPEED;
        last = now;
        near += (nearTarget - near) * 0.07;
        draw();
    };
    const update = (): void => {
        cancelAnimationFrame(frame);
        frame = 0;
        if (still.matches) { near = nearTarget; draw(); }
        else if (onScreen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(tick); }
    };

    const resize = new ResizeObserver(([entry]) => {
        const density = Math.min(window.devicePixelRatio || 1, 1.5);
        ({ width, height } = entry.contentRect);
        canvas.width = Math.round(width * density);
        canvas.height = Math.round(height * density);
        ctx.setTransform(density, 0, 0, density, 0, 0);
        draw();
    });
    const watch = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    const reach = (on: number) => (): void => { nearTarget = on; if (still.matches) update(); };
    // Another theme or another choice in the Options: with reduced motion there is no next frame to pick it up.
    const recolour = new MutationObserver(() => { if (!frame) draw(); });
    recolour.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-n-wave"] });

    const stop = new AbortController();
    const { signal } = stop;
    resize.observe(canvas);
    watch.observe(canvas);
    document.addEventListener("visibilitychange", update, { signal });
    still.addEventListener("change", update, { signal });
    for (const link of links) {
        link.addEventListener("pointerenter", reach(1), { signal });
        link.addEventListener("pointerleave", reach(0), { signal });
        link.addEventListener("focusin", reach(1), { signal });
        link.addEventListener("focusout", reach(0), { signal });
    }
    return () => { stop.abort(); recolour.disconnect(); resize.disconnect(); watch.disconnect(); cancelAnimationFrame(frame); };
}
