/**
 * Loading states for images and video posters. Imported once, from Layout.astro.
 *
 * Anything with `data-skeleton` (set by Img.astro, Media.astro, the YouTube thumbnail and the console video) shows a
 * placeholder drawn by src/styles/skeleton.css in the space it already reserves. This file only says when to stop:
 *   data-media="ready"    loaded. The placeholder goes; lazy images also get data-fade for a short fade-in.
 *   data-media="failed"   could not be loaded. The placeholder becomes a quiet "no image" tile.
 *
 * There are no per-image listeners: `load` and `error` don't bubble but they can be captured on document, which also
 * covers everything that arrives with a page transition. Without JavaScript the placeholder is off (Layout's <noscript>).
 */
type MediaEl = HTMLImageElement | HTMLVideoElement;

const PENDING = "[data-skeleton]:not([data-media])";

export const settle = (el: MediaEl, ok: boolean, fade = false): void => {
    el.toggleAttribute("data-fade", ok && fade);
    el.dataset.media = ok ? "ready" : "failed";
};

/** Load a poster, then show it: until it is really there, the video keeps its placeholder. */
export const showPoster = (video: HTMLVideoElement, url: string): void => {
    const image = new Image();
    image.onload = () => {
        if (video.getAttribute("poster") !== url) video.poster = url;
        settle(video, true);
    };
    image.onerror = () => settle(video, true); // no poster is not a broken video: it can still play
    image.src = url;
};

const onLoad = (event: Event): void => {
    const el = event.target;
    if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement) || !el.matches("[data-skeleton]")) return;
    // Above-the-fold images appear at once: fading in the largest image would only delay it.
    settle(el, true, el instanceof HTMLImageElement && el.loading === "lazy" && el.dataset.media === undefined);
};

const onError = (event: Event): void => {
    const el = event.target;
    if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement) || !el.matches("[data-skeleton]")) return;
    // A browser doesn't fall back from a broken WebP <source> by itself. Drop the sources so it tries the original.
    const sources = el instanceof HTMLImageElement ? el.closest("picture")?.querySelectorAll("source") : undefined;
    if (sources?.length) {
        sources.forEach((source) => source.remove());
        return;
    }
    settle(el, false);
};

document.addEventListener("load", onLoad, true);
document.addEventListener("loadeddata", onLoad, true);
document.addEventListener("error", onError, true);

/** Catch what finished before this script ran (cached and above-the-fold files). Those never flash or fade. */
const sweep = (): void => {
    document.querySelectorAll<MediaEl>(PENDING).forEach((el) => {
        if (el instanceof HTMLVideoElement) {
            const poster = el.getAttribute("poster");
            if (el.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) settle(el, true);
            else if (poster) showPoster(el, poster);
            return;
        }
        if (!el.complete) return;
        if (el.naturalWidth > 0) { settle(el, true); return; }
        // Complete without a size: broken, an SVG without dimensions, or (in some browsers) lazy and not started yet.
        // Only a file that was actually requested can have failed, so ask for that one again to find out.
        if (!el.currentSrc) return;
        const probe = new Image();
        probe.onload = () => { if (el.dataset.media === undefined) settle(el, true); };
        probe.onerror = () => { if (el.dataset.media === undefined) onError({ target: el } as unknown as Event); };
        probe.src = el.currentSrc;
    });
};

sweep();
document.addEventListener("astro:after-swap", sweep);
