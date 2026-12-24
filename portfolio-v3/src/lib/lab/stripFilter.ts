/** Same behaviour as FilterBar.astro, which looks for links as cards; the lab cards are articles. */
export function startStripFilter(): void {
    const buttons = [...document.querySelectorAll<HTMLButtonElement>("main .filter-btn")];
    const cards = [...document.querySelectorAll<HTMLElement>("main .strip-card")];
    const apply = (active: HTMLButtonElement, announce = true): void => {
        const wanted = active.dataset.match ? active.dataset.match.split(",") : [];
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));
        cards.forEach((card) => { card.hidden = wanted.length > 0 && !wanted.some((tag) => card.dataset.tags?.split(",").includes(tag)); });
        document.querySelectorAll<HTMLElement>("[data-lab-section]").forEach((section) => { section.hidden = !section.querySelector(".strip-card:not([hidden])"); });
        const status = document.getElementById("lab-filter-status");
        if (status && announce) status.textContent = `Showing ${cards.filter((card) => !card.hidden).length} of ${cards.length} items`;
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b)));
    const initial = buttons.find((b) => b.dataset.tag === new URLSearchParams(location.search).get("tag"));
    if (initial?.dataset.tag) apply(initial, false);
}
