/**
 * Behaviour of the lab cards (StripCard.astro). What happens on hover is plain CSS; this adds what CSS can't do:
 *   - the arrow opens and closes the card, and only one card is open at a time
 *   - Escape closes it, and with "hover" keeps it closed until the pointer or focus has left it
 *   - a mouse click on an icon with a tooltip still opens the project, and a tap shows the tooltip
 */
const closeAll = (): void => document.querySelectorAll<HTMLElement>(".strip-card[data-open]").forEach((card) => {
    card.removeAttribute("data-open");
    card.querySelector(".strip__toggle")?.setAttribute("aria-expanded", "false");
});

export function startStripCards(): void {
    document.querySelectorAll<HTMLElement>(".strip-card").forEach((card) => {
        const toggle = card.querySelector<HTMLButtonElement>(".strip__toggle");
        const setOpen = (open: boolean): void => {
            if (open) closeAll();
            card.toggleAttribute("data-open", open);
            toggle?.setAttribute("aria-expanded", String(open));
        };
        toggle?.addEventListener("click", () => setOpen(!card.hasAttribute("data-open")));

        const wake = (): void => card.removeAttribute("data-dismissed");
        card.addEventListener("pointerleave", wake);
        card.addEventListener("focusout", wake);

        // The unfolded part belongs to the card, so a click there opens the project. Selecting its text doesn't.
        card.querySelector(".strip-card__more")?.addEventListener("click", (event) => {
            if ((event.target as Element).closest("a")) return;
            if (window.getSelection()?.isCollapsed ?? true) card.querySelector<HTMLAnchorElement>(".strip__title a")?.click();
        });

        card.querySelectorAll<HTMLElement>("[data-tip]").forEach((mark) => {
            mark.addEventListener("click", (event) => {
                if ((event as PointerEvent).pointerType === "mouse") card.querySelector<HTMLAnchorElement>(".strip__title a")?.click();
                else mark.toggleAttribute("data-tip-open");
            });
            mark.addEventListener("pointerleave", () => mark.removeAttribute("data-tip-open"));
        });
    });
    // ?demo=open on the comparison page: the first card is shown open.
    if (document.documentElement.dataset.demo === "open") document.querySelector<HTMLButtonElement>(".strip-card .strip__toggle")?.click();

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        closeAll();
        document.querySelectorAll(".strip-card:is(:hover, :focus-within)").forEach((card) => card.setAttribute("data-dismissed", ""));
    });
}
