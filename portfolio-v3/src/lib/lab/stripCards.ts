/**
 * Behaviour of the lab cards (StripCard.astro). Hover and keyboard focus are plain CSS; this adds what CSS can't do:
 *   - the details button on touch screens
 *   - Escape closes an unfolded card until the pointer or focus has left it
 *   - a mouse click on an icon with a tooltip still opens the project, and a tap shows the tooltip
 */
export function startStripCards(): void {
    document.querySelectorAll<HTMLElement>(".strip-card").forEach((card) => {
        const toggle = card.querySelector<HTMLButtonElement>(".strip__toggle");
        const setOpen = (open: boolean): void => {
            card.toggleAttribute("data-open", open);
            toggle?.setAttribute("aria-expanded", String(open));
        };
        toggle?.addEventListener("click", () => setOpen(!card.hasAttribute("data-open")));

        const wake = (): void => card.removeAttribute("data-dismissed");
        card.addEventListener("pointerleave", wake);
        card.addEventListener("focusout", wake);

        // The unfolded part belongs to the card, so a click there opens the project. Selecting its text doesn't.
        card.querySelector(".strip-card__more")?.addEventListener("click", () => {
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
    // ?demo=open on the comparison page: a phone shows the first card opened with its button.
    if (document.documentElement.dataset.demo === "open" && window.innerWidth < 640) document.querySelector<HTMLButtonElement>(".strip-card .strip__toggle")?.click();

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") document.querySelectorAll(".strip-card:is(:hover, :focus-within)").forEach((card) => card.setAttribute("data-dismissed", ""));
    });
}
