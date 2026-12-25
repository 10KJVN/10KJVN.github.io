# Style lab, round 5: readability, buttons and the light background

25 December 2026, branch `experiment/style-lab`. The live themes are unchanged and nothing was merged.

**See it:** run `npm run dev` in `portfolio-v3` and open `/dev/style-lab/next`. Switch versions under **Options** at the bottom. `/dev/style-lab` puts the versions next to each other, on desktop and phone. `/dev/style-lab/next/states` shows every button in every state.

## What needs your choice

The first one in each row is on now, and is what I recommend.

| | On now | Also built | See |
|---|---|---|---|
| **Light background** | Violet-blue from top to bottom, with teal light escaping at the footer | Both colours in every window (like 1C). Rose on top, blue towards the footer. Round 4. Two extras: violet only, and deep violet with light text | [reading](style-lab-5/background-reading.jpg), [project page](style-lab-5/background-project-page.jpg), [homepage](style-lab-5/background-home.jpg), [footer](style-lab-5/background-footer.jpg), [whole page*](style-lab-5/background-whole-page.jpg) |
| **Text, light theme** | C: full dark ink, slightly heavier than normal (450) | A: round 4. B: weight 500 | [A, B, C](style-lab-5/text.jpg) |
| **See more projects, dark** | A: always a quiet ice glow, stronger when you reach for it | B: calm, fills with ice when you reach for it | [all states](style-lab-5/see-more.jpg) |
| **Expand all** | Lightbulb and words | Words only. Bulb only | [all states](style-lab-5/expand-all.jpg) |

\* In the whole-page picture, "both colours in every window" shows steps. On the site that background stands still while you scroll, so you never see them.

**Why this background.** I measured your reference picture. Its two colours run from violet to rose and from blue to teal. Round 4 had drifted away from both: too pink at the top, too green at the bottom. The violet-blue you marked with arrows sits between the two reference colours and close to the hue of your dark theme. It also stays equally bright everywhere, so text reads the same on the whole page.

**Why text C.** Dark letters on a mid-tone look thinner than light letters on black, even when the contrast number passes. Weight 500 helps, but it brings normal text closer to your bold words. C gets most of its gain from colour, so bold still stands out.

**Light text** isn't readable on the violet you marked (2.2:1). It needs a much darker background, which is the "deep violet" extra. That one has the strongest text of all, but it feels like a second dark theme.

## What changed

| | Now | See |
|---|---|---|
| **On this page** | Medium weight, darker, larger numbers. The current section has a pale plate, a bar and bolder text. Still smaller than the article | [before and after](style-lab-5/reading-before-after.jpg) |
| **Captions** | Larger, normal letters instead of small capitals, on a pale plate | [before and after](style-lab-5/reading-before-after.jpg) |
| **Light filters and tags** | Milky white pills after round 1C, with a soft edge and shadow. The chosen filter is pressed in. The dark ones are unchanged | [before and after](style-lab-5/pills.jpg) |
| **Buttons** | One rule per role in both themes. Dark: glow and lines. Light: soft plastic that brightens with a sky-blue ring and sinks when pressed. The red-brown hover colour is gone | [every state](style-lab-5/states.jpg) |
| **Bounce** | Only when you press, about 1% past full size, in both themes. Off with reduced motion | |
| **Ice** | The one highlight in the dark theme: selected text, active filter, current page, focus and hover. The option is gone. Status colours and the blue main button are as they were | [every state](style-lab-5/states.jpg) |
| **Features** | Not redesigned. Still small cards without year, status or arrow, so they don't compete with the projects. Write-ups now open inside the lab | |

Phone versions: [six screens](style-lab-5/phone.jpg). All cards open: [both themes](style-lab-5/all-open.jpg).

## How Expand all works

- It opens or closes the cards you can see, so it follows the filters.
- The button describes the cards. All open: "Collapse all", bulb on. Some open: "Expand all", bulb half lit. Close one card by hand and the button follows.
- A card that is only open because your mouse is on it doesn't count, so hovering never changes the button.
- When you go back to **All**, returning cards follow the button.
- Escape closes everything.

## What was tested

- **Expand all:** 33 checks on filters, closing by hand, hover, keyboard, touch and four screen widths. The 21 checks on behaviour also passed in Firefox and WebKit (Safari's engine).
- **Text contrast:** measured on the real pixels. On the new background, project-page text went from 4.6:1 to at least 6.2:1. A stricter measure that looks at how letters are perceived (APCA) went from 48–52 to 58–64 for running text; higher is better. Your dark theme scores 55.
- **All six backgrounds** were measured. Real text has 4.5:1 or more everywhere. Below that: the `›` list signs (3.6, decoration), "Project status" in the dark console (4.0) and the faded label on a comparison slider (2.8). None of these is new.
- **Accessibility check (axe):** no problems on 8 pages in both themes.
- **Focus:** every stop has a visible ring, on 4 pages in both themes. The console keeps its own focus style.
- **Reduced motion:** nothing bounces, slides or keeps running.
- **Sideways scroll:** none, on 8 pages at 5 widths from 320 to 1920 px.
- **Smoothness:** opening all 11 cards on a computer slowed down four times gives 2 or 3 slow frames at the start, then it runs smoothly.
- **Production build:** 17 pages, as before, with no lab pages, scripts or styling.

**A round 4 bug, fixed:** on a phone, the last two cards jumped 113 px when you tapped their arrow.

## Limits

- Checked with automated browsers, not on a real phone or in Safari itself. Look at the background on your own screen before you choose.
- Tailwind also reads the lab files, so five unused helper classes from earlier rounds are in the production stylesheet. They do nothing, and disappear when the lab is removed.
- Your newest content on `feature/theme-system` (parachute picture, role texts, Zone logo, Candy Dandy) isn't in this branch. Keep your own versions of those files when you merge.
- The light colours, text and pills were tuned together, so take them over together.

## Files

All paths are in `portfolio-v3/src`. Nothing outside the lab was changed.

| | Files |
|---|---|
| **New** | `styles/lab/light.css` (background, text, contents list, captions), `styles/lab/interaction.css` (every button and pill), `lib/lab/expandAll.ts`, `components/lab/next/`: `ExpandAll`, `NextStates` |
| **Changed** | `styles/lab/next.css`, `data/lab/next.ts`, `lib/lab/`: `stripCards.ts`, `stripFilter.ts` |
| | `components/lab/next/`: `Compare`, `LabBar`, `NextHome`, `NextLayout`, `NextProjects`, `RealPage` |
| | `pages/dev/style-lab/next/[...view].astro` |
