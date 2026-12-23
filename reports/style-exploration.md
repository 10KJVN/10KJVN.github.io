# Style exploration: Nocturnal

23 December 2026, branch `experiment/style-lab`. An experiment only: the live dark and light themes, their tokens and the theme button are unchanged, and a production build contains nothing from the lab.

**See it:** run `npm install` once and then `npm run dev` in `portfolio-v3`, and open `/dev/style-lab`. It shows the current site and the three directions side by side, desktop and mobile. Each direction also has its own page with a token sheet: `/dev/style-lab/a`, `/b` and `/c`. Screenshots are in [`style-lab/`](style-lab/); start with [`compare-hero.jpg`](style-lab/compare-hero.jpg).

**About the references:** I could only open a small preview (640 pixels wide) of your Figma board. I recognised the PS3 menu, the Wii menu with "Explore project", the white PSPs, the dark and green sleeves, the icy Y2K renders, the chrome gadgets and the hazy Soft Club photos. Details and notes on the board are not in here.

## Recommendation

**A, Nocturnal Hardware Futurism, is the strongest**, with two ideas borrowed from the others. It builds on what the Project Console already says, it's the most readable, and it has the fewest effects to maintain. I would not replace the site with it, but use it to push the current dark theme further.

| | A. Hardware Futurism | B. Afterhours Chromecore | C. Dream Hardware |
|---|---|---|---|
| Nocturnal | Strong | Strong | At the top of the page only |
| Fits the Project Console | Best | Good | Good |
| Fits a technical artist | Best | Good | Fair |
| Memorable | Good | **Best** | Good |
| Friendly | Fair | Fair | **Best** |
| Risk of looking dated | Low | Medium | Medium |

These are my judgements, not test results.

## The directions

### A. Nocturnal Hardware Futurism
*A console in a dark room, on standby.*

- **Taken from the references:** PS2 start-up towers and the PS3 menu wave as the hero background, the thin lines of FFXIII menus, the darkness of trip hop sleeves.
- **Worked:** one light source. All edges are lit from the top left, so the page feels like one object without any glow. The filter as a menu row instead of pills. The cut corner, which links the cards to the console.
- **Didn't work:** Michroma is very wide. It's great for "Way2Terrain" at medium size, but too loud when large and hard to read when small. In the first version the towers were hidden behind the screenshot, and the cut corner sliced a piece off the images. Both are fixed.

### B. Afterhours Chromecore
*Outside the club at 4am.*

- **Taken from the references:** chrome lettering from record sleeves, sodium street light, frosted club glass.
- **Worked:** your name in chrome across the full width is the most memorable moment of all three. Keeping Oswald, because chrome needs thick letters. Cards without boxes, so the work is larger. The first project at double size.
- **Didn't work:** chrome wears out quickly. With chrome on headings and panels as well it looked like a theme pack, so it is limited to the name, media frames, the main button and the active filter. Glass was only convincing where the street light shines behind it.

### C. Dream Hardware
*The same night, just before sunrise.*

- **Taken from the references:** Wii channels, white PSP plastic, the soft horizon of Gen X Soft Club.
- **Worked:** the hero as a wall of channels shows six projects at once. Night at the top and sunrise further down gives scrolling a story.
- **Didn't work:** my first version was a daytime page and had nothing nocturnal. The pearl effect turned text areas green, so it now only sits on the bezel. Of the three, this one is furthest from the serious technical role you're aiming for.

## Bring these into the real site

In order of value:

1. **Work in the hero.** All three fill the empty right panel with a project, and all three are better for it. This doesn't depend on any style.
2. **One light direction** (from A). A thin lit top edge on cards and panels in the dark theme. Small change, large effect on unity.
3. **The first project larger** (from B) on the Projects page. It also solves the empty spots in the current grid.
4. **The filter as a menu row** (from A), if you want fewer pills.
5. **Chrome for one word** (from B): your name on the homepage and nothing else.
6. **Night to sunrise** (from C) as an idea for the light theme's hero.

Leave out Michroma as the main typeface, glass on panels, and the channel shape for all cards.

## Compromises

- **Images stay untouched** in every direction: no tint, no text on top, no cut corners. B and C do round the corners of thumbnails slightly.
- **No WebGL and no new packages.** Everything is CSS and one small SVG. The start-up towers would be a good first real shader (see `oss-recommendations.md` on the main branch).
- **Two extra fonts**, Michroma and M PLUS Rounded 1c, 63 KB together. Both have an open licence (OFL). They're only used in the lab.
- **The console's construction is unchanged.** Only its existing colour and material settings were used. Still and Gameplay keep their monospace labels in C.
- **The theme button is hidden** in A, B and C, because each is one fixed mood. A real version needs a light and a dark side.
- **Only the homepage hero is new.** Every other part is the real component with a different skin. About, Contact and long articles haven't been tried.

## Checked

- Five sizes (1440, 1024, 768, 390 and 320 wide) per direction: no sideways scrolling, no script errors, no violations in the automated accessibility check (axe).
- Text on gradients, which that check can't judge, calculated by hand at the darkest or lightest spot: at least 4.5:1. The chrome name is 4.1:1 at its darkest band, enough for large text.
- Reduced motion: the wave, the standby light and the lifting cards stay still.
- Not checked: real phones, Safari, Firefox and a screen reader.

## Files

Everything is new, nothing existing was edited for the lab:

- `src/pages/dev/style-lab/[...view].astro`: the page
- `src/components/lab/`: shell, heroes, token sheet
- `src/data/lab/directions.ts`: names and notes
- `src/styles/lab/`: one stylesheet per direction, shared layout, fonts
- `reports/style-exploration.md` and `reports/style-lab/`
