/** The filter above the project grid. Same rules as FilterBar.astro; afterwards the cards that are left fill the grid again. */
import { packCards, type CardSize } from "./packCards";

export function startStripFilter(): void {
    const buttons = [...document.querySelectorAll<HTMLButtonElement>("main .filter-btn")];
    const cards = [...document.querySelectorAll<HTMLElement>(".project-grid .strip-card")];
    const status = document.getElementById("lab-filter-status");
    const apply = (active: HTMLButtonElement): void => {
        const wanted = active.dataset.match ? active.dataset.match.split(",") : [];
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));
        cards.forEach((card) => { card.hidden = wanted.length > 0 && !wanted.some((tag) => card.dataset.tags?.split(",").includes(tag)); });
        const shown = cards.filter((card) => !card.hidden);
        packCards(shown.map((card) => card.dataset.size as CardSize)).forEach((place, i) => {
            shown[i].style.setProperty("--col", place.column);
            shown[i].style.setProperty("--row", place.row);
            shown[i].style.setProperty("--order", String(place.order));
            shown[i].toggleAttribute("data-fill", place.fill);
        });
        if (status) status.textContent = shown.length === cards.length ? `${cards.length} projects` : `${shown.length} of ${cards.length} projects`;
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b)));
    const initial = buttons.find((b) => b.dataset.tag === new URLSearchParams(location.search).get("tag"));
    if (initial?.dataset.tag) apply(initial);
}
