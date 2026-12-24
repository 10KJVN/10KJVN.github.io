/**
 * Fills the project grid: three card sizes on twelve columns, without holes and without masonry.
 * Used at build time and again in the browser after filtering, so a filtered page is a complete grid too.
 *
 *   large + 2 regular   8 columns and two rows high, with the two regular cards stacked beside it. Sides alternate.
 *   medium + medium     6 + 6
 *   regular x 3         4 + 4 + 4
 * When the numbers don't work out, two cards share a row as 7 + 5, and a card that is left alone keeps its own size.
 */
export type CardSize = "regular" | "medium" | "large";
export interface Place {
    column: string;
    row: string;
    /** Position in the grid. */
    order: number;
    /** This card's picture stretches to the height of its neighbours. The others keep 16:9. */
    fill: boolean;
}

export function packCards(sizes: CardSize[]): Place[] {
    const places: Place[] = new Array(sizes.length);
    const left: Record<CardSize, number[]> = { large: [], medium: [], regular: [] };
    sizes.forEach((size, i) => left[size].push(i));
    let row = 1;
    let order = 0;
    let mirrored = false;
    const put = (i: number, start: number, span: number, fill = false, at = row, rows = 1): void => {
        places[i] = { column: `${start} / span ${span}`, row: `${at} / span ${rows}`, order: order++, fill };
    };

    while (left.large.length || left.medium.length || left.regular.length) {
        const { large, medium, regular } = left;
        if (large.length && regular.length >= 2) {
            put(large.shift()!, mirrored ? 5 : 1, 8, true, row, 2);
            const side = mirrored ? 1 : 9;
            put(regular.shift()!, side, 4);
            put(regular.shift()!, side, 4, false, row + 1);
            mirrored = !mirrored;
            row += 2;
            continue;
        }
        if (large.length) {
            const first = large.shift()!;
            const second = large.shift() ?? medium.shift() ?? regular.shift();
            if (second === undefined) put(first, 1, 8);
            else if (sizes[second] === "large") { put(first, 1, 6); put(second, 7, 6); }
            else { put(first, 1, 7); put(second, 8, 5, true); }
        } else if (medium.length) {
            const first = medium.shift()!;
            const second = medium.shift();
            // Three regular cards make a row of their own, so only borrow one that would otherwise be left over.
            const spare = second === undefined && regular.length % 3 !== 0 ? regular.shift() : undefined;
            if (second !== undefined) { put(first, 1, 6); put(second, 7, 6); }
            else if (spare !== undefined) { put(first, 1, 7); put(spare, 8, 5, true); }
            else put(first, 1, 6);
        } else {
            regular.splice(0, 3).forEach((i, n) => put(i, 1 + n * 4, 4));
        }
        row += 1;
    }
    return places;
}
