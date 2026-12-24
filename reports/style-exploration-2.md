# Style lab, round 2

24 December 2026, branch `experiment/style-lab`. Still an experiment: the live themes are unchanged, and a production build contains nothing from the lab.

**See it:** run `npm run dev` in `portfolio-v3` and open `/dev/style-lab`. Each tab puts one topic next to the current site, desktop and phone. To walk through it yourself, open `/dev/style-lab/next`. The **Options** button at the bottom right switches everything that is still undecided, and remembers your choice. Screenshots are in [`style-lab-2/`](style-lab-2/); start with [`compare-cards.jpg`](style-lab-2/compare-cards.jpg).

Round 2 is the current dark theme plus the parts you picked. Typography, page structure, console, texts and image proportions are the same. Round 1 is still at `/dev/style-lab/round-1`.

## Your choices

| Undecided | Options | My pick | Why |
|---|---|---|---|
| Project card | **A. Unfold**, B. Always open | A | Images are 2.4 times as large as now, and the list stays as long as it is |
| Engine | **Name**, logo | Name | A logo only helps people who already know it |
| Highlight | **Ice**, orchid, current blue | Ice | Closest to the cyan of the console |
| Background | **Night to deep water**, night to first light, flat | Deep water | Fits the console and the contact wave |
| Light from the top left | **On**, off | On | Soft enough to miss, but the page looks flatter without it |
| Contact wave | **On**, off | On | Costs almost nothing and stays behind the content |

Bold is what you see first. The picks are my judgement, not test results.

## What was built

**1. Navbar and footer light.** A thin bright edge under the logo that fades to the right, with a soft spill above it. The footer has the reverse: it starts at the social icons and fades to the left. It isn't a mirrored copy; it is wider, softer and takes the colour the page ends in. The lab footer shows GitHub, LinkedIn and Email. Itch is only gone here. ([navbar](style-lab-2/navbar-hover.jpg), [footer](style-lab-2/footer.jpg))

**2. Menu.** Pointing at an item draws a thin line above and below it. The current page has a filled background and one coloured line, so the two states can't be confused. Keyboard focus shows the same lines. I read "the second button of concept A" as its About Me button, so that button has them too.

**3. Highlight colour.** Used for selected text, the active filter, the active menu item and the seam of an unfolded card. Links and buttons keep the current blue.

**4. Project card.** Image, title, role, engine, year, status light and team icon, all from your existing project data.
- The status light uses the exact colours of the console. All listed projects are Completed, so every light is the same grey for now. A note on the lab's Projects page shows all three.
- The team icon shows one person for "Solo" and two for everything else, with your own text as the tooltip. "Solo + 3 contributors" (The Kermis) counts as a group.
- Silver numerals are for years only. Periods are written as `'23–'25`.
- **A** unfolds on hover and keyboard focus, and has its own button on touch screens. Escape closes it.
- **B** always shows the description and tags.

| | Current | A | B |
|---|---|---|---|
| Image on desktop | 291 × 164 | 450 × 253 | 450 × 253 |
| First to last card, desktop | 1706 px | 1737 px | 2055 px |
| First to last card, phone | 2840 px | 2284 px | 2956 px |

**5. Contact wave.** A slow ribbon of thin lines, like the PS3 menu. Point at a contact link and it turns green, like the Lifestream. No WebGL. It uses about 4% of one processor core on my computer, and stops when it's off screen. ([still](style-lab-2/compare-contact.jpg), [Lifestream](style-lab-2/contact-lifestream-1440.jpg))

**6. Soft bounce.** Only on the role label, the large buttons and the link pills.

**7. Links & Media.** Pills directly under the console: your main links first, then the page's Resources, each with an icon, a label and an arrow or file type. A link that isn't available has a dashed edge and says so. ([desktop](style-lab-2/project-links-1440.jpg), [phone](style-lab-2/project-links-390.jpg))

**8. Background.** Two gradients that start as the current night and change slowly over the length of the page. ([comparison](style-lab-2/compare-background.jpg))

**One extra:** the empty panel on the homepage now shows Way2Terrain as the featured project. That was my first recommendation in round 1.

## Good to know

- **Resources only move up when every line is a link.** That is true for URP. Parachute and Highscore System still have lines without a link, so their lists stay where they are and nothing gets lost. The Kermis has credits in that section, which belong in the text.
- **An unfolded card covers the small number of the section below it.** The alternative is a page that jumps every time you move the mouse.
- **First Spark has no role**, so that line is empty.
- **About and Features** in the lab menu open the real pages. I didn't make lab versions of them.
- **The light theme has none of the lighting or gradients.** The new cards and link pills do appear in it, in its own colours.
- **A typo in your text**, which I left alone: Way2Terrain says "An low-level exploration"; that should be "A low-level exploration".

## Bring these into the real site

1. **Links & Media.** Useful in any style.
2. **The project card**, once you've picked A or B.
3. **The navbar and footer light**, with the menu lines.
4. **Highlight colour and background.** A few lines each.
5. **Contact wave and bounce**, last.

## Checked

- Lab pages at 1440, 768, 390 and 320 wide: no sideways scrolling, no script errors, no violations in the automated accessibility check (axe).
- Text on the gradients, measured at the brightest spot behind it: at least 4.5:1.
- Mouse, keyboard and touch behaviour of the cards, the filter, the options and the menu.
- Reduced motion: the label doesn't bounce and the wave is one still picture.
- Production build: the same files as before, with the same content.
- Not checked: real phones, Safari, Firefox and a screen reader.

## Files

All in `portfolio-v3/src`, and only used by the lab:

- `pages/dev/style-lab/next/` and `components/lab/next/`: the pages and parts
- `data/lab/next.ts`: the options and the comparison tabs
- `lib/lab/`: project data for the cards, unfolding, filter, wave
- `styles/lab/next.css`: the design; `next-tools.css`: the lab's own bar and comparison page
- Changed: `components/lab/LabLayout.astro` and `pages/dev/style-lab/[...view].astro`, both from round 1
