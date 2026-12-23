/**
 * The site-wide image/clip viewer opened by <Media lightbox> (Media.astro), also used by Carousel.astro.
 *
 * How it connects: Media.astro renders a <button data-lightbox data-full=... data-w data-h data-caption>
 * around the image or clip. One click listener on `document` (bottom of this file) opens any such button,
 * so it also works for content that arrives with a page transition. Imported once, from Media.astro's script.
 *
 * Three kinds of trigger (the button's data-kind):
 *   (none)    an image: zoom and pan.
 *   "video"   a silent looping clip, e.g. a converted GIF: plays muted, zoom and pan like an image.
 *   "player"  a native MP4: native controls, no zoom. The trigger is the video itself when it has no controls of
 *             its own (an autoplay clip), or an expand button in its corner when it does. It plays as soon as it opens,
 *             muted unless the visitor was already listening to the inline video, and continues from the inline
 *             position. The inline video is paused meanwhile and gets the position back on close (resuming if it
 *             was playing). See openPlayer() / closePlayer().
 *
 * Carousels: a trigger inside a [data-lightbox-group] (Carousel.astro sets it) can be browsed from the lightbox with
 * the arrow buttons, the arrow keys or a swipe. Only that group's own slides take part, and it loops like the carousel.
 * The page behind it doesn't move: closing returns to the slide that was opened. See step().
 *
 * Lifecycle: the <dialog> is built on first use and rebuilt if a page transition removed it. It is closed
 * before every navigation. Styles: the "lightbox" rules in src/styles/global.css.
 */
const OPEN_CLASS = "lightbox-open"; // on <html> while open: stops the page behind it from scrolling

/* ------------------------------------------------------------------ *
 * Lightbox with zoom and pan.
 *   Mouse     wheel = zoom at cursor, drag = pan, double-click = zoom in / reset
 *   Touch     pinch = zoom, drag = pan, double-tap = zoom in / reset, swipe = previous / next (carousel, not zoomed)
 *   Keyboard  + / - zoom, 0 reset, Esc closes, arrow keys pan when zoomed. Not zoomed: left / right = previous / next
 *   Buttons   zoom out, zoom in, fit, and previous / next for a carousel
 * The zoom and pan listeners live on the dialog itself, so none of this can touch normal page scrolling.
 * ------------------------------------------------------------------ */
type ViewerMedia = HTMLImageElement | HTMLVideoElement;

const BUTTON_STEP = 1.5; // zoom factor for the +/- buttons and keys
const PAN_STEP = 80; // px per arrow key press
const TAP_MS = 300; // double-tap window
const SWIPE_PX = 50; // how far a finger has to travel sideways to change slide

let dialog: HTMLDialogElement | null = null;
let opener: HTMLElement | null = null;
let media: ViewerMedia | null = null;

// The triggers that can be browsed, in order, and which one is shown. Outside a carousel: just the one that was opened.
let group: HTMLElement[] = [];
let index = 0;

const view = { scale: 1, x: 0, y: 0 };
let natural = { w: 0, h: 0 }; // pixel size of the file shown
let fit = { w: 0, h: 0 }; // size it takes at "fit" (scale 1)
let base = { cx: 0, cy: 0 }; // centre of the media at scale 1, in viewport coordinates
let maxScale = 8;
let suppressCloseUntil = 0;

// Listeners that belong to one opening. Aborted on close, so a file that finishes loading after a quick
// open-and-close can't resize or seek whatever is opened next.
let session: AbortController | null = null;

// Player mode only: the inline video the lightbox took over, and whether it was playing at that moment.
let inlineVideo: HTMLVideoElement | null = null;
let resumeInline = false;

/** Zoom and pan are off in player mode: they would fight the native video controls. */
const zoomable = (): boolean => !dialog?.hasAttribute("data-player");

const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const $ = <T extends Element>(selector: string): T => dialog!.querySelector<T>(selector)!;

const build = (): HTMLDialogElement => {
    const el: HTMLDialogElement = document.createElement("dialog");
    el.className = "lightbox";
    el.setAttribute("aria-label", "Image viewer");
    el.innerHTML = `
        <div class="lightbox__tools" role="toolbar" aria-label="Zoom controls">
            <button type="button" class="lightbox__btn" data-zoom="out" aria-label="Zoom out">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
            </button>
            <span class="lightbox__zoom label" data-zoom-label aria-live="polite">1.0×</span>
            <button type="button" class="lightbox__btn" data-zoom="in" aria-label="Zoom in">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </button>
            <button type="button" class="lightbox__btn" data-zoom="fit" aria-label="Reset zoom to fit">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" /></svg>
            </button>
        </div>
        <button type="button" class="lightbox__close" aria-label="Close image viewer">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <button type="button" class="lightbox__nav lightbox__nav--prev" data-step="-1" aria-label="Previous image">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" class="lightbox__nav lightbox__nav--next" data-step="1" aria-label="Next image">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
        <span class="lightbox__count label" data-count aria-hidden="true"></span>
        <span class="sr-only" data-count-status aria-live="polite"></span>
        <div class="lightbox__stage">
            <figure class="lightbox__figure">
                <img class="lightbox__img lightbox__media" alt="" decoding="async" draggable="false" />
                <video class="lightbox__video lightbox__media" muted loop playsinline hidden></video>
                <figcaption class="lightbox__caption label" hidden></figcaption>
            </figure>
        </div>`;

    // Anything except the media, caption, arrows and zoom controls closes it, including the close button.
    el.addEventListener("click", (event: MouseEvent) => {
        if (performance.now() < suppressCloseUntil) return; // the click that ended a drag
        const target = event.target as Element;
        if (!target.closest(".lightbox__media, .lightbox__caption, .lightbox__tools, .lightbox__nav")) el.close();
    });

    // Fires for the close button, Escape and backdrop clicks alike.
    el.addEventListener("close", () => {
        document.documentElement.classList.remove(OPEN_CLASS);
        release(el);
        media = null;
        group = [];
        opener?.focus();
        opener = null;
    });

    document.body.append(el);
    return el;
};

/** Let go of whatever is shown: on close, and before the next slide of a carousel. */
const release = (el: HTMLDialogElement): void => {
    session?.abort();
    session = null;
    const clip = el.querySelector<HTMLVideoElement>(".lightbox__video");
    if (!clip?.hasAttribute("src")) return;
    closePlayer(clip);
    clip.pause();
    clip.removeAttribute("src");
    clip.removeAttribute("poster");
    clip.load(); // without this the browser keeps downloading the file that was playing
};

/** Size the media to fit the stage, then re-measure where its centre sits. */
const layout = (): void => {
    if (!dialog || !media) return;
    const stage = $<HTMLElement>(".lightbox__stage");
    const style = getComputedStyle(stage);
    const availW = stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const caption = $<HTMLElement>(".lightbox__caption");
    const availH = stage.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - (caption.hidden ? 0 : 48);

    media.style.transform = "none";
    if (natural.w && natural.h) {
        const f = Math.min(1, availW / natural.w, availH / natural.h);
        fit = { w: natural.w * f, h: natural.h * f };
        media.style.width = `${fit.w}px`;
        media.style.height = `${fit.h}px`;
        // Enough range to reach 1:1 pixels and then some, without runaway zoom.
        maxScale = clamp((natural.w / fit.w) * 3, 4, 20);
    } else {
        media.style.width = "";
        media.style.height = "";
        fit = { w: media.offsetWidth, h: media.offsetHeight };
        maxScale = 6;
    }

    const rect = media.getBoundingClientRect();
    base = { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2 };
    render();
};

/** Keep the zoomed media covering the viewport (never drag it into empty space), then paint. */
const render = (): void => {
    if (!dialog || !media) return;
    const vw = dialog.clientWidth;
    const vh = dialog.clientHeight;
    const ws = fit.w * view.scale;
    const hs = fit.h * view.scale;
    view.x = ws <= vw ? 0 : clamp(view.x, vw - base.cx - ws / 2, ws / 2 - base.cx);
    view.y = hs <= vh ? 0 : clamp(view.y, vh - base.cy - hs / 2, hs / 2 - base.cy);

    media.style.transform = view.scale === 1 && view.x === 0 && view.y === 0
        ? "none"
        : `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
    dialog.toggleAttribute("data-zoomed", view.scale > 1.001);
    $<HTMLElement>("[data-zoom-label]").textContent = `${view.scale.toFixed(1)}×`;
    $<HTMLButtonElement>("[data-zoom='out']").disabled = view.scale <= 1.001;
    $<HTMLButtonElement>("[data-zoom='in']").disabled = view.scale >= maxScale - 0.001;
    $<HTMLButtonElement>("[data-zoom='fit']").disabled = view.scale <= 1.001 && view.x === 0 && view.y === 0;
};

/** Zoom to `next`, keeping the point at (px, py) fixed on screen. */
const zoomAt = (next: number, px: number, py: number): void => {
    const s0 = view.scale;
    const s1 = clamp(next, 1, maxScale);
    if (s1 === s0) return;
    const ratio = s1 / s0;
    view.x = (px - base.cx) - ((px - base.cx) - view.x) * ratio;
    view.y = (py - base.cy) - ((py - base.cy) - view.y) * ratio;
    view.scale = s1;
    render();
};

const centre = (): { x: number; y: number } => ({ x: dialog!.clientWidth / 2, y: dialog!.clientHeight / 2 });

const reset = (): void => {
    view.scale = 1;
    view.x = 0;
    view.y = 0;
    render();
};

/** Fit <-> zoom toggle for double-click / double-tap: zoom in to at least 1:1 pixels. */
const toggleZoom = (px: number, py: number): void => {
    if (view.scale > 1.05) reset();
    else zoomAt(Math.min(maxScale, Math.max(2.5, natural.w ? natural.w / fit.w : 2.5)), px, py);
};

const bindInteractions = (el: HTMLDialogElement): void => {
    const pointers = new Map<number, { x: number; y: number }>();
    let pinch: { dist: number; scale: number } | null = null;
    let downAt = { x: 0, y: 0 };
    let dragged = false;
    let pinched = false; // two fingers at any moment since the first one went down: never a swipe
    let lastTap = { t: 0, x: 0, y: 0 };

    const spread = (): number => {
        const [a, b] = [...pointers.values()];
        return Math.hypot(a.x - b.x, a.y - b.y);
    };

    el.addEventListener("pointerdown", (event: PointerEvent) => {
        if (!zoomable()) return; // the press belongs to the native video controls
        const target = event.target as Element;
        if (!target.closest(".lightbox__media") || (event.pointerType === "mouse" && event.button !== 0)) return;
        (target as Element).setPointerCapture(event.pointerId);
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        downAt = { x: event.clientX, y: event.clientY };
        dragged = false;
        pinched = pointers.size > 1;
        if (pointers.size === 2) pinch = { dist: spread(), scale: view.scale };
    });

    el.addEventListener("pointermove", (event: PointerEvent) => {
        const prev = pointers.get(event.pointerId);
        if (!prev) return;
        const next = { x: event.clientX, y: event.clientY };
        pointers.set(event.pointerId, next);

        if (pointers.size === 2 && pinch) {
            const [a, b] = [...pointers.values()];
            zoomAt(pinch.scale * (spread() / pinch.dist), (a.x + b.x) / 2, (a.y + b.y) / 2);
            dragged = true;
        } else if (pointers.size === 1 && view.scale > 1.001) {
            view.x += next.x - prev.x;
            view.y += next.y - prev.y;
            if (Math.hypot(next.x - downAt.x, next.y - downAt.y) > 4) {
                dragged = true;
                el.classList.add("lightbox--dragging");
            }
            render();
        }
    });

    const end = (event: PointerEvent): void => {
        if (!pointers.delete(event.pointerId)) return;
        if (pointers.size < 2) pinch = null;
        el.classList.remove("lightbox--dragging");
        if (dragged) {
            suppressCloseUntil = performance.now() + 80;
            return;
        }
        const dx = event.clientX - downAt.x;
        const swiped = event.type === "pointerup" && event.pointerType !== "mouse" && !pinched && group.length > 1
            && view.scale <= 1.001 && Math.abs(dx) > SWIPE_PX && Math.abs(dx) > 1.5 * Math.abs(event.clientY - downAt.y);
        if (swiped) {
            suppressCloseUntil = performance.now() + 80;
            step(dx < 0 ? 1 : -1);
            return;
        }
        // A tap or click, not a drag. Double-click / double-tap is detected here from pointer events
        // (touch has no reliable dblclick, and this keeps mouse and touch behaving the same).
        const now = performance.now();
        if (now - lastTap.t < TAP_MS && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 30) {
            toggleZoom(event.clientX, event.clientY);
            lastTap = { t: 0, x: 0, y: 0 };
        } else {
            lastTap = { t: now, x: event.clientX, y: event.clientY };
        }
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);

    // Without this, browsers count a very fast swipe as a scroll and swallow the next tap, e.g. on an arrow button.
    el.addEventListener("touchmove", (event: TouchEvent) => {
        if (zoomable() && event.cancelable && (event.target as Element).closest(".lightbox__media")) event.preventDefault();
    }, { passive: false });

    // Wheel / trackpad pinch (which arrives as ctrl+wheel) zoom at the cursor.
    el.addEventListener("wheel", (event: WheelEvent) => {
        if (!zoomable()) return;
        event.preventDefault();
        const speed = event.ctrlKey ? 0.01 : 0.0018;
        zoomAt(view.scale * Math.exp(-event.deltaY * speed), event.clientX, event.clientY);
    }, { passive: false });

    el.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        // Left and right change slide, except when zoomed in (they pan) or on a video's own controls (they seek).
        const side = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
        if (side !== 0 && group.length > 1 && view.scale <= 1.001 && !(event.target instanceof HTMLVideoElement)) {
            event.preventDefault();
            step(side);
            return;
        }
        if (!zoomable()) return;
        const c = centre();
        switch (event.key) {
            case "+": case "=": event.preventDefault(); zoomAt(view.scale * BUTTON_STEP, c.x, c.y); break;
            case "-": case "_": event.preventDefault(); zoomAt(view.scale / BUTTON_STEP, c.x, c.y); break;
            case "0": event.preventDefault(); reset(); break;
            case "ArrowLeft": if (view.scale > 1.001) { event.preventDefault(); view.x += PAN_STEP; render(); } break;
            case "ArrowRight": if (view.scale > 1.001) { event.preventDefault(); view.x -= PAN_STEP; render(); } break;
            case "ArrowUp": if (view.scale > 1.001) { event.preventDefault(); view.y += PAN_STEP; render(); } break;
            case "ArrowDown": if (view.scale > 1.001) { event.preventDefault(); view.y -= PAN_STEP; render(); } break;
        }
    });

    el.querySelector("[data-zoom='in']")?.addEventListener("click", () => { const c = centre(); zoomAt(view.scale * BUTTON_STEP, c.x, c.y); });
    el.querySelector("[data-zoom='out']")?.addEventListener("click", () => { const c = centre(); zoomAt(view.scale / BUTTON_STEP, c.x, c.y); });
    el.querySelector("[data-zoom='fit']")?.addEventListener("click", reset);
    el.querySelectorAll<HTMLElement>("[data-step]").forEach((button) =>
        button.addEventListener("click", () => step(Number(button.dataset.step))));

    window.addEventListener("resize", () => { if (el.open) layout(); });
};

/**
 * Player mode: show `inline`'s video in the lightbox with native controls, carrying on where it is.
 * The lightbox has its own <video>, pointed at the same file, so the browser can reuse what it already downloaded.
 */
const openPlayer = (
    inline: HTMLVideoElement, clip: HTMLVideoElement, img: HTMLImageElement,
    fallbackSrc: string, known: { w: number; h: number }, signal: AbortSignal,
): void => {
    img.hidden = true;
    img.removeAttribute("src");
    clip.hidden = false;
    media = clip;

    inlineVideo = inline;
    resumeInline = !inline.paused;
    const listening: boolean = resumeInline && !inline.muted;
    const startAt: number = inline.ended ? 0 : inline.currentTime;
    inline.dataset.inLightbox = ""; // tells Media.astro's autoplay observer to leave it paused
    inline.pause();

    clip.controls = true;
    clip.loop = inline.loop;
    clip.muted = !listening; // muted by default; the controls unmute it
    clip.volume = inline.volume;
    if (inline.poster) clip.poster = inline.poster; // something to look at while the file loads
    // Use the real pixel size once known, so a large screen gets the full resolution.
    natural = inline.videoWidth ? { w: inline.videoWidth, h: inline.videoHeight } : known;
    clip.addEventListener("loadedmetadata", () => {
        if (startAt > 0) clip.currentTime = startAt;
        natural = { w: clip.videoWidth, h: clip.videoHeight };
        layout();
    }, { once: true, signal });
    clip.src = inline.currentSrc || fallbackSrc;
    // Opening it is asking to watch it, so it plays right away (also with reduced motion: nothing moved unasked).
    clip.play().catch(() => { /* blocked: the visitor presses Play */ });
};

/** Player mode, on close: give the inline video the lightbox's position back and resume it if it was playing. */
const closePlayer = (clip: HTMLVideoElement): void => {
    if (!inlineVideo) return;
    const inline: HTMLVideoElement = inlineVideo;
    if (clip.readyState > 0) inline.currentTime = clip.currentTime;
    delete inline.dataset.inLightbox;
    if (resumeInline) inline.play().catch(() => { /* blocked: it stays paused at the new position */ });
    inlineVideo = null;
    resumeInline = false;
};

/** Every slide of the trigger's own carousel. Its looping copies are left out, and so is the rest of the page. */
const groupOf = (trigger: HTMLElement): HTMLElement[] => {
    const root = trigger.closest("[data-lightbox-group]");
    if (!root) return [trigger];
    return [...root.querySelectorAll<HTMLElement>("[data-lightbox]")].filter((el) => !el.closest("[data-clone]"));
};

/** Go to the previous (-1) or next (1) slide. Past the last one comes the first again, as in the carousel. */
const step = (by: number): void => {
    if (!dialog?.open || group.length < 2) return;
    index = (index + by + group.length) % group.length;
    release(dialog);
    show(group[index]);
    layout();
};

/** Put one trigger's image or video in the dialog. */
const show = (trigger: HTMLElement): void => {
    if (!dialog) return;
    session = new AbortController();
    const { signal } = session;

    const isPlayer = trigger.dataset.kind === "player";
    const isClip = trigger.dataset.kind === "video";
    const img = $<HTMLImageElement>(".lightbox__img");
    const clip = $<HTMLVideoElement>(".lightbox__video");
    const caption = $<HTMLElement>(".lightbox__caption");
    // A player's trigger is around its video, or next to it when the video has native controls the button mustn't cover.
    const thumb = isPlayer
        ? trigger.querySelector<HTMLVideoElement>("video") ?? trigger.parentElement?.querySelector<HTMLVideoElement>("video")
        : trigger.querySelector<HTMLImageElement | HTMLVideoElement>(isClip ? "video" : "img");
    if (!thumb) return;
    const browsable = group.length > 1;
    dialog.toggleAttribute("data-group", browsable);
    $<HTMLElement>("[data-count]").textContent = browsable ? `${index + 1} / ${group.length}` : "";
    $<HTMLElement>("[data-count-status]").textContent = browsable
        ? `${index + 1} of ${group.length}${trigger.dataset.caption ? `: ${trigger.dataset.caption}` : ""}`
        : "";
    if (browsable) {
        // Slides that were never on screen are still waiting to load. Fetch the small files of both neighbours now.
        for (const by of [-1, 1]) {
            const next = group[(index + by + group.length) % group.length].querySelector("img");
            if (next) next.loading = "eager";
        }
    }
    dialog.toggleAttribute("data-player", isPlayer);
    dialog.setAttribute("aria-label", isPlayer ? "Video player" : "Image viewer");
    $<HTMLElement>(".lightbox__close").setAttribute("aria-label", isPlayer ? "Close video player" : "Close image viewer");

    caption.textContent = trigger.dataset.caption ?? "";
    caption.hidden = !caption.textContent;
    view.scale = 1;
    view.x = 0;
    view.y = 0;

    // The size comes from the build when known; otherwise from the loaded thumbnail.
    const known = { w: Number(trigger.dataset.w) || 0, h: Number(trigger.dataset.h) || 0 };

    if (isPlayer) {
        openPlayer(thumb as HTMLVideoElement, clip, img, trigger.dataset.full ?? "", known, signal);
    } else if (isClip) {
        img.hidden = true;
        img.removeAttribute("src");
        clip.hidden = false;
        clip.controls = false; // the same <video> also serves player mode, so reset what that changes
        clip.loop = true;
        clip.muted = true;
        media = clip;
        const v = thumb as HTMLVideoElement;
        natural = known.w ? known : { w: v.videoWidth, h: v.videoHeight };
        clip.addEventListener("loadedmetadata", () => {
            if (!natural.w) { natural = { w: clip.videoWidth, h: clip.videoHeight }; layout(); }
        }, { once: true, signal });
        clip.src = trigger.dataset.full ?? "";
        clip.play().catch(() => { /* the clip stays on its first frame */ });
    } else {
        clip.hidden = true;
        img.hidden = false;
        media = img;
        const t = thumb as HTMLImageElement;
        const loaded: boolean = t.complete && t.naturalWidth > 0;
        const thumbUrl: string = t.currentSrc || t.src; // already cached, so it appears instantly
        const fullUrl: string = trigger.dataset.full
            ? new URL(trigger.dataset.full, window.location.href).href
            : thumbUrl;
        natural = known.w ? known : { w: t.naturalWidth, h: t.naturalHeight };
        img.alt = t.alt;
        img.removeAttribute("src"); // or the previous picture stays visible, in this one's shape, until this one is there
        delete img.dataset.media;
        img.toggleAttribute("data-skeleton", !loaded); // still loading: the site's placeholder (src/lib/mediaState.ts)
        img.addEventListener("load", () => {
            if (!natural.w && img.naturalWidth) { natural = { w: img.naturalWidth, h: img.naturalHeight }; layout(); }
        }, { signal });
        img.src = thumbUrl;

        // Swap in the full-resolution file once it has loaded (the box is already sized, so nothing jumps).
        if (fullUrl !== thumbUrl) {
            const preload = new Image();
            preload.onload = () => {
                if (!signal.aborted) img.src = fullUrl;
            };
            preload.src = fullUrl;
        }
    }

    // Say so when the file can't be loaded, instead of leaving an empty frame.
    media?.addEventListener("error", () => {
        caption.textContent = isPlayer || isClip ? "This video couldn't be loaded." : "This image couldn't be loaded.";
        caption.hidden = false;
        layout();
    }, { once: true, signal });
};

const open = (trigger: HTMLElement): void => {
    // Rebuild if the node was removed (e.g. by a page swap).
    if (!dialog || !dialog.isConnected) {
        dialog = build();
        bindInteractions(dialog);
    }

    opener = trigger; // gets the focus back on close, also after browsing: its slide is still the visible one
    group = groupOf(trigger);
    index = Math.max(0, group.indexOf(trigger));
    release(dialog);
    show(trigger);
    if (!media) return; // nothing to show: the trigger has no image or video in it

    document.documentElement.classList.add(OPEN_CLASS);
    dialog.showModal();
    layout();
};

document.addEventListener("click", (event: MouseEvent) => {
    const trigger = (event.target as Element).closest<HTMLElement>("[data-lightbox]");
    if (trigger) open(trigger);
});

// With view transitions, never carry an open viewer across a navigation.
document.addEventListener("astro:before-swap", () => dialog?.close());

export {}; // marks this file as a module, so its top-level names stay private to it
