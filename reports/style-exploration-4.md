# Style lab, round 4: the chosen direction

24 December 2026, branch `experiment/style-lab`. Your choices from round 4, built into one direction. The live themes are unchanged, and a production build contains nothing from the lab (checked).

**See it:** run `npm run dev` in `portfolio-v3` and open `/dev/style-lab/next`. The switch in the navbar changes the theme. `/dev/style-lab` puts every topic next to the current site.

## Your choices

| | Now in the lab | See |
|---|---|---|
| **Light background** | First Light at the top, Deep Water at the bottom. Dusty rose, mauve, violet, blue, teal, with some teal already in the rose and violet still in the teal. Clearly darker than before, no pure white surfaces, with the site's own grain | [pages](style-lab-4/pages-top-to-bottom.jpg) |
| **Headings** | Restrained (Oswald, heaviest weight) on the homepage, About, Projects, Features, Contact, project pages and write-ups | [pages](style-lab-4/pages-top-to-bottom.jpg) |
| **Contact wave** | Light: dark blue and purple, then orange. Dark: night, then the green Lifestream | [contact](style-lab-4/contact.jpg) |
| **Reel** | Your seven items in your order, URP last | [homepage](style-lab-4/homepage.jpg) |
| **Cards** | Unfold on hover, on keyboard focus and with the arrow, and push everything below them down | [folded and unfolded](style-lab-4/card-unfolding.jpg) |
| **Engine** | Always the name | [projects](style-lab-4/projects.jpg) |
| **Ambient light** | Top right. Reaching for the theme switch previews the other theme: warm in the dark theme, a hint of night in the light one | [preview](style-lab-4/theme-preview.jpg) |
| **Team icons** | Light: glossy, green for solo, orange and red for a group. Dark: the blue ones, unchanged | [icons](style-lab-4/team-icons.jpg) |

Phone versions: [seven pages](style-lab-4/phone.jpg).

## How the cards behave

- The card gets longer inside the grid. Cards below it move down by the same amount, cards beside it don't move or stretch.
- **Mouse:** rest on a card for a moment and it unfolds; leave and it folds. Crossing it quickly does nothing.
- **Arrow:** keeps a card open after you leave. Press again to close it. Escape closes everything.
- **Touch:** the arrow opens, a tap on the rest opens the project. Other cards stay as they are, so nothing jumps under your finger.

## Please check

1. **Your screenshot didn't reach me.** I used `BackgroundColor_and_ContactPage_ref.png`, where the middle and right examples are Deep Water and First Light, as you describe. If you meant another picture, please send it. <- This was the right one, its fine>
2. **The group icon.** Your reference has a blue person in front of an orange one. You wrote red/orange, so I made the front one orange and the back one red. If you want the blue one, it's one colour in `TeamIcon.astro` and `TeamIconPaint.astro`.
3. **Highlight colour in the dark theme.** You didn't mention it, so it's the only thing left under **Options**: ice (now), orchid or the current blue.

## What was tested

- **Cards:** all 11, at 1920, 1440, 1100 and 800 px wide, each opened and measured. Also hover, arrow, keyboard, touch and all filters. A shorter version passed in Firefox and WebKit (Safari's engine).
- **Smoothness:** about 55 frames per second while unfolding, on a computer slowed down four times.
- **Text contrast:** measured against the real pixels on 8 pages in the light theme and 6 in the dark one. All text has 4.5:1 or more, except three small things: the arrows and `›` signs next to links and lists (3.5 to 4.4, decoration), and "Project status" in the console in the dark theme (4.04). That last one is on the live site too.
- **Accessibility check (axe):** no problems on 6 pages in both themes.
- **Reel:** order, proportions, pause, one clip loaded at the start, stills with reduced motion.

## Limits

- Checked with automated browsers, not on a real phone or in Safari itself.
- To stay readable on the darker background, text, links and the teal are deeper than in the live light theme. Those colours belong to this background, so take them over together.
- About and Features show your real pages in the new style. A feature's own page still opens on the real site.
- Your last content polish on `feature/theme-system` (role texts, commit 65eb2c0) isn't in this branch yet.

## Files

All paths are in `portfolio-v3/src`. Nothing outside the lab was changed.

| | Files |
|---|---|
| **Changed** | `styles/lab/next.css`, `data/lab/next.ts`, `lib/lab/`: `packCards.ts`, `stripCards.ts`, `stripFilter.ts`, `wave.ts` |
| | `components/lab/next/`: `Compare`, `LabBar`, `NextHome`, `NextLayout`, `NextProjects`, `StripCard`, `TeamIcon` |
| | `pages/dev/style-lab/next/[...view].astro` |
| **New** | `data/lab/heroReel.ts`, `components/lab/next/`: `AmbientLight`, `RealPage`, `TeamIconPaint` |
| **Removed** | `styles/lab/fonts/anton-400-latin.woff2`, the font of the poster headings. The other variants are gone too; round 3 is in the Git history |

**Changing the reel:** the first six items are in `data/heroReel.ts`, the same list as the live homepage. URP is added in `data/lab/heroReel.ts`. On the live site, turn on the URP block at the end of the first file. When your showreel is ready, set `hero.showreel` in `config.ts` and it takes the reel's place.
