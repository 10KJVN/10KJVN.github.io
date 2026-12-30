/**
 * Behaviour of the project cards (StripCard.astro). A card unfolds in its place in the grid and pushes what is below it down.
 *
 *   mouse      resting on a card unfolds it, leaving it folds it again. The arrow keeps it open, or closes it.
 *   keyboard   a focused title unfolds its card until the focus leaves the card. The arrow is a button of its own.
 *   touch      the arrow only. A tap on the rest of the card opens the project.
 *   Escape     folds everything.
 *   all        the button next to the filters keeps every visible card open, or closes them (expandAll.ts).
 *
 * data-open on the card says why it is open: "hover", "focus" or "kept" (with the arrow). A kept card stays open until its
 * own arrow or Escape closes it, so unfolding one card never makes another one jump. The movement itself is CSS (next.css).
 */
const OPEN_DELAY = 140;  // ms. Long enough to cross a card without unfolding it.
const CLOSE_DELAY = 90;
/** A click on the arrow this soon after the card unfolded by itself means "open", not "close". */
const SAME_GESTURE = 600;

type Reason = "hover" | "focus" | "kept";

/** The cards on the page, for the filter and for "Expand all". */
export interface StripCards {
    visible: () => HTMLElement[];
    isKept: (card: HTMLElement) => boolean;
    set: (card: HTMLElement, reason: Reason | null) => void;
    /** Called whenever a card opens or closes, and after filtering. */
    onChange: (listener: () => void) => void;
    changed: () => void;
}

/**
 * Remember how high every card is while it is folded. In the grid the cards in a row are equally high, and some pictures
 * fill the height that is left. Without this a card that unfolds would stretch its neighbours along with it.
 * Runs at the start, after filtering, and when the width of the grid changes.
 */
export function settle(grid: HTMLElement): void {
    const faces = [...grid.querySelectorAll<HTMLElement>(".strip-card:not([hidden]) .strip-card__face")];
    grid.removeAttribute("data-settled");
    grid.setAttribute("data-measuring", "");
    const heights = faces.map((face) => face.getBoundingClientRect().height);
    faces.forEach((face, i) => face.style.setProperty("--rest", `${heights[i]}px`));
    grid.removeAttribute("data-measuring");
    grid.setAttribute("data-settled", "");
}

function startCard(card: HTMLElement, changed: () => void): (reason: Reason | null) => void {
    const toggle = card.querySelector<HTMLButtonElement>(".strip__toggle");
    const title = card.querySelector<HTMLAnchorElement>(".strip__title a");
    let timer = 0;
    let openedAt = 0;
    let dismissed = false; // closed with the arrow or Escape while the pointer was on it: wait until it has left

    const set = (reason: Reason | null): void => {
        window.clearTimeout(timer);
        if (reason && !card.dataset.open) openedAt = performance.now();
        if (reason) card.dataset.open = reason;
        else delete card.dataset.open;
        toggle?.setAttribute("aria-expanded", String(reason !== null));
        changed();
    };

    card.addEventListener("pointerenter", (event) => {
        window.clearTimeout(timer);
        if (event.pointerType !== "mouse" || card.dataset.open || dismissed) return;
        timer = window.setTimeout(() => set("hover"), OPEN_DELAY);
    });
    card.addEventListener("pointerleave", () => {
        window.clearTimeout(timer);
        dismissed = false;
        if (card.dataset.open === "hover") timer = window.setTimeout(() => set(null), CLOSE_DELAY);
    });
    title?.addEventListener("focus", () => { if (!card.dataset.open && title.matches(":focus-visible")) set("focus"); });
    card.addEventListener("focusout", (event) => {
        if (card.dataset.open === "focus" && !card.contains(event.relatedTarget as Node | null)) set(null);
    });
    toggle?.addEventListener("click", () => {
        const byItself = card.dataset.open === "hover" && performance.now() - openedAt < SAME_GESTURE;
        if (card.dataset.open && !byItself) { set(null); dismissed = card.matches(":hover"); }
        else set("kept");
    });

    // The unfolded part belongs to the card, so a click there opens the project. Selecting its text doesn't.
    card.querySelector(".strip-card__more")?.addEventListener("click", (event) => {
        if ((event.target as Element).closest("a")) return;
        if (window.getSelection()?.isCollapsed ?? true) title?.click();
    });
    // A mouse click on an icon with a tooltip still opens the project. A tap shows the tooltip.
    card.querySelectorAll<HTMLElement>("[data-tip]").forEach((mark) => {
        mark.addEventListener("click", (event) => {
            if ((event as PointerEvent).pointerType === "mouse") title?.click();
            else mark.toggleAttribute("data-tip-open");
        });
        mark.addEventListener("pointerleave", () => mark.removeAttribute("data-tip-open"));
    });

    return (reason) => { set(reason); if (!reason) dismissed = card.matches(":hover"); };
}

// Replaced on every visit, so old Escape listeners don't pile up.
let escapeListener: AbortController | null = null;

export function startStripCards(): StripCards {
    const listeners: (() => void)[] = [];
    let waiting = false;
    /** Many cards can change at once. The listeners hear it one time, when all of them are done. */
    const changed = (): void => {
        if (waiting) return;
        waiting = true;
        queueMicrotask(() => { waiting = false; listeners.forEach((listener) => listener()); });
    };
    const cards = new Map([...document.querySelectorAll<HTMLElement>(".strip-card")].map((card) => [card, startCard(card, changed)]));
    escapeListener?.abort();
    escapeListener = new AbortController();
    document.addEventListener("keydown", (event: KeyboardEvent) => {
        if (event.key === "Escape") cards.forEach((set: (reason: Reason | null) => void) => set(null));
        }, { signal: escapeListener.signal });

    document.querySelectorAll<HTMLElement>(".project-grid").forEach((grid) => {
        let width = 0;
        new ResizeObserver(([entry]) => {
            if (entry.contentRect.width === width) return; // an unfolding card changes the height, not the width
            width = entry.contentRect.width;
            settle(grid);
        }).observe(grid);
        document.fonts.ready.then(() => settle(grid));
    });
    // On the comparison page: ?demo=open shows the first card unfolded, ?demo=all every card.
    const { demo } = document.documentElement.dataset;
    if (demo === "open" || demo === "all") [...cards.values()].slice(0, demo === "open" ? 1 : undefined).forEach((set) => set("kept"));

    return {
        visible: () => [...cards.keys()].filter((card) => !card.hidden),
        isKept: (card) => card.dataset.open === "kept",
        set: (card, reason) => cards.get(card)?.(reason),
        onChange: (listener) => { listeners.push(listener); },
        changed,
    };
}
