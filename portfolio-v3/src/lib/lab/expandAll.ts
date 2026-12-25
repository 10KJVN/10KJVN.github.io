/**
 * The button that opens or closes every project card at once (ExpandAll.astro), next to the filters.
 *
 * There is no second memory of "everything is open": the button simply describes the cards you can see.
 *   all visible cards kept open    it says "Collapse all" and closes them
 *   some or none                   it says "Expand all" and opens the rest
 * So closing one card by hand after "Expand all" can never leave the button wrong. A card that is only open because the
 * pointer or the keyboard is on it doesn't count; that one closes by itself.
 *
 * Filters: only visible cards are opened or closed. A card that comes back follows the button: open when everything
 * else is open, closed otherwise. Cards that stay in view keep the state you gave them.
 */
import type { StripCards } from "./stripCards";

export function startExpandAll(cards: StripCards): void {
    const button = document.querySelector<HTMLButtonElement>("[data-expand-all]");
    const status = document.getElementById("lab-expand-status");
    if (!button) return;
    const words = [...button.querySelectorAll<HTMLElement>("[data-word]")];
    const tip = button.querySelector<HTMLElement>("[data-tip-text]");

    const show = (): void => {
        const visible = cards.visible();
        const kept = visible.filter(cards.isKept).length;
        const all = visible.length > 0 && kept === visible.length;
        button.dataset.lit = all ? "all" : kept > 0 ? "some" : "none";
        words.forEach((word) => word.toggleAttribute("data-on", word.dataset.word === (all ? "close" : "open")));
        if (tip) tip.textContent = all ? "Close every project" : "Show the details of every project";
    };
    button.addEventListener("click", () => {
        const visible = cards.visible();
        const open = button.dataset.lit !== "all";
        visible.forEach((card) => cards.set(card, open ? "kept" : null));
        if (status) status.textContent = `${visible.length} projects ${open ? "expanded" : "collapsed"}.`;
    });
    cards.onChange(show);
    show();
}
