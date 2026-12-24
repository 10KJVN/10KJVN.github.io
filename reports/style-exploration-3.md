# Style lab, round 3

24 December 2026, branch `experiment/style-lab`. Still an experiment: the live themes are unchanged, and a production build contains nothing from the lab (checked).

**See it:** run `npm run dev` in `portfolio-v3` and open `/dev/style-lab`. Each tab puts one topic next to the current site. To walk through it, open `/dev/style-lab/next`. The switch in the navbar changes the theme. The **Options** button changes everything that is still open.

## Your decisions, built

| | Now in the lab | See |
|---|---|---|
| **Background** | Dark stays flat. Light runs through Deep Water and First Light, in both orders | [full pages](style-lab-3/backgrounds.jpg) |
| **Stars** | A faint arc near the top, dark theme only. No star touches text or a button (measured on 4 pages at 5 widths) | [contact](style-lab-3/contact.jpg) |
| **Contact wave** | Dark: night, then the green Lifestream. Light: dark blue and purple, then red and orange, after *Heaven or Las Vegas* | [contact](style-lab-3/contact.jpg) |
| **Navbar and footer** | One thin reflective line, brightest under JVN, fading to the right. The footer has it turned around. No spots at rest | [both](style-lab-3/navbar-footer.jpg) |
| **Light that reacts** | JVN lights up when you point at it or reach it by keyboard. The contact links light up when the footer comes into view | [both](style-lab-3/navbar-footer.jpg) |
| **Headings** | A poster version and a restrained one, on every heading you listed | [headings](style-lab-3/headings.jpg) |
| **Project grid** | Three card sizes over the full width, without gaps, with the filter above it | [1920](style-lab-3/project-grid-1920.jpg), [smaller](style-lab-3/project-grid-smaller.jpg) |
| **One card design** | Left: status, title, role. Right: team, year, engine, arrow. The same on every card | [open card](style-lab-3/cards-open.jpg) |
| **Status** | Completed is violet, in the console and on the cards. Ongoing is green, On Hold amber | [console](style-lab-3/status-and-links.jpg) |
| **Links** | Main links stay under the console, source code first, five at most. The Resources list becomes pills with their explanation | [links](style-lab-3/status-and-links.jpg) |
| **Homepage hero** | The place of the showreel, filled with the temporary reel. URP is the other option | [homepage](style-lab-3/homepage.jpg) |

## Card sizes

| Picture | 1920 px wide | 1440 px wide | Used for |
|---|---:|---:|---|
| Regular | 549 × 309 | 424 × 238 | URP, First Spark, Way2Terrain, The Kermis, Candy Dandy, Shopify API, Broke 'N Cold |
| Medium | 837 × 471 | 648 × 365 | Parachute Panic, The Ensemble |
| Large | 1125 × 704 | 873 × 572 | Z0NE, Operation Starfall |
| *Now, on the site* | *291 × 164* | *291 × 164* | *every project* |

- **The Ensemble as Medium is my suggestion:** two years of client work with its own Component Filter. One word in `src/data/lab/cardSizes.ts` changes it. The order of the cards is in the same file.
- Large cards list their features when you open them: Catch Mechanic and Jarvis UI, Octodrone and Radial Stamina.
- After filtering, the remaining cards fill the rows again.
- "Personal work" and "Client work" are no longer headings. You see them when you open a card.
- Z0NE, Parachute Panic and Broke 'N Cold are still previews. They carry a mark here and stay off the live site.
- On a phone the role and engine move to a second line, so no title is cut off.

## Still open

Bold is what you see first. The picks are my judgement, not test results.

| | Options | My pick | Why |
|---|---|---|---|
| Light background | **A. Deep Water to First Light**, B. the other way round, as now | A | Starts close to the teal of the console and ends warm. B puts pink behind the console, and they compete |
| Headings | **Poster**, restrained, as now | Poster for page titles | See below |
| Cards open | **With the arrow**, also on hover, always | Arrow | Nothing moves until you ask for it, and it's the same on a phone |
| Engine | **Name**, logo | Name | A logo only helps people who already know it |
| Wave in the light theme | **Blue first**, orange first | Blue | Orange as an answer to your hand is the better surprise |
| Ambient light | **Off**, top left, top right | Off | The line already does the work. Top right is the better one if you want it: it lights the reel, not the text |
| Highlight, dark | **Ice**, orchid, current blue | Ice | Unchanged from round 2 |

**Headings, honestly.** In the dark theme the poster version works: heavy, metallic, clearly yours. In the light theme it's readable, but the metal hardly shows and the teal second print does most of the work. It's also loud above long write-ups. My advice: poster for page titles, restrained for the sections inside a write-up. That mix isn't built yet.

The poster font is Anton (free to use, 18.6 KB). The restrained one is Oswald, which you already have.

## Good to know

- **The light gradient needed a deeper teal.** Yours has 4.23:1 contrast on the blue-green end, and small text needs 4.5:1. The lab uses `#0f6472`, which gives at least 4.87:1. The live site has the same problem on its current background (4.03:1).
- **The gradient follows the length of the page.** On a short page you see all of it, on a long one it changes slowly.
- **An open card covers part of the card below it.** The alternative is a page that jumps. On phones it opens in place.
- **The pills only replace a Resources list when every line in it is a link.** Today that is URP. Credits and remarks on The Kermis and Parachute Panic stay as you wrote them.
- **Parachute Panic and Broke 'N Cold** have no status yet, so their light is an empty ring.
- **About and Features** in the lab menu open the real pages.
- **XL cards** aren't built, as you asked.

## Bring these into the real site

1. **Status colours.** Small, and no open questions.
2. **Links:** source code first, and the pills.
3. **Project cards and grid**, once you agree with the sizes.
4. **Navbar and footer line.**
5. **Light background**, after you pick A or B, together with the deeper teal.
6. **Headings, stars and the wave.**

## Checked

- axe finds no problems on six pages in both themes. Contrast on the gradients is calculated separately, because axe can't read those.
- No sideways scrolling on any page I photographed, 390 to 1920 px wide.
- Cards work with mouse, keyboard and touch. Escape closes them, and only one is open at a time.
- All seven filters give a complete grid without overlap.
- Tested in Edge only, not in Safari, Firefox or on a real phone.
