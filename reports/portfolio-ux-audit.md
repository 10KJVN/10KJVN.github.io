# Portfolio UX audit

23 December 2026, branch `feature/astro-rebuild`. Covers every public page in both themes, at 1440×900, 1024×768, 768×1024, 390×844 and 320×700 in Microsoft Edge.

**How to read this.** "Measured" findings come from a test or a count. The rest is my professional judgement from reading every page as a recruiter or lead would. No real visitors were involved, so section 6 lists what only user testing can settle. This file criticises the site bluntly; if the repository is public, it becomes public when you commit it.

## 1. Verdict

The site already does the hard part: it has its own identity, and the Project Console is a stronger proof of UI skill than most portfolio pages manage in words. The build quality is high.

What holds it back is not the interface. It is **what the interface shows first**:

1. The first screen contains no work.
2. The "specialist technical artist" claim is hard to verify quickly, although the evidence exists.
3. Results and contributions sit below lessons learned, or in the middle of long sections.
4. The published site is over GitHub Pages' size limit.

Fixing those four would do more than any visual change.

## 2. Findings

Severity: High = costs you visitors or credibility, Medium = noticeable friction, Low = polish. Effort: S = under an hour, M = half a day, L = more.

### Content and hierarchy

| # | Location | Principle | Observation | Impact | Recommendation | Severity | Effort |
|---|---|---|---|---|---|---|---|
| 1 | Homepage, first screen | Show, don't tell | 63% of the desktop hero is an empty caustics panel. On a phone it is a blank blue band. No project, video or shader is visible before scrolling. | A visitor who gives the page five seconds sees a name and a gradient. | Put real work in that panel: a muted Way2Terrain loop, or your own shader running live. The layout already has the space. | High | M |
| 2 | Homepage, hero text | Clear positioning | "Code-driven aesthetics" and "I craft games through gameplay, design and graphics" could belong to many people. "Generalist Game Developer, Specialist Technical Artist" appears nowhere on the site. | The visitor has to work out what role you fit. | Use that sentence, or a version of it, as the subtitle. | High | S |
| 3 | About, Skills | Evidence supports claims | HLSL shows "4 months" and GLSL "1 month", right under a Technical Art card. | The numbers undercut the specialism you lead with. They are honest, but time is the weakest measure of shader skill. | Drop durations for shader languages and link each skill to the project that proves it (HLSL → URP, GLSL → Way2Terrain, ShaderGraph → Radial Stamina). | High | S |
| 4 | Homepage, Highlighted Work | Lead with the strongest evidence | URP (custom render features, post-processing) is your clearest technical art project and is not featured. | The specialism rests on Way2Terrain alone on the homepage. | Consider featuring URP, or name the shader work in the Operation Starfall card. | Medium | S |
| 5 | Operation Starfall page | Depth where attention goes | The largest homepage card leads to 185 words of write-up. The technical substance is on two other pages (Octodrone, Radial Stamina). | A reader who doesn't click further concludes there is little here. | Add two or three sentences per contribution on this page: the problem, what you built, the result. | High | M |
| 6 | All project pages, overview panel | Results before reflection | The box beside "About this project" is "What I learned / TL;DR". A TL;DR normally says what was made. | Hiring readers look for contribution and outcome first, and get lessons. | Keep the lessons, but add a "What I did" line or list above them. | High | M |
| 7 | The Ensemble, Phase 2 | Surface the numbers | "Reduced the build size from ~8GB to 1.6GB" is the best measurable result on the site, and it is one sentence deep in a long section. | Almost nobody will find it. | Move it to the overview. Look for similar numbers elsewhere (frame time, draw calls, players, downloads). | High | S |
| 8 | First Spark | Complete metadata | It has no `role`, the only public project without one. | It breaks the pattern readers learn from the other pages. | Add a role. | Low | S |
| 9 | The Kermis (38), URP (25), Way2Terrain (17), Starfall (14) | Emphasis needs contrast | Code formatting is used to stress ordinary words: `pivotal`, `existing`, `still actively exploring!`, `fireworks, a flower that…`. | Real code terms no longer stand out, and paragraphs read as interrupted. | Reserve code style for code. Use bold for emphasis, two or three times per section at most. | Medium | S |
| 10 | URP | Readable code | Shader and renderer code is shown as screenshots. | It can't be selected, searched or read by a screen reader, and is tiny on a phone. This is your most technical page. | Use real code blocks. See Expressive Code in `oss-recommendations.md`. | Medium | M |
| 11 | Way2Terrain, The Kermis | Scannability | 799 and 928 words. The headings, table of contents and media handle it well, but the decisions are inside paragraphs. | Skimmers see the pictures, not the reasoning. | Start each section with one bold sentence that states the decision or result. | Medium | M |
| 12 | Credits and team roles | Honest attribution | The Kermis (3 contributors) and Candy Dandy ("My features" list) handle this well. Starfall says "pair programming" but not which part was yours. | Unclear ownership on the most prominent card. | Copy the Candy Dandy list format to Starfall. | Medium | S |
| 13 | Several pages | Attention to detail | "An low-level exploration" (Way2Terrain, also on the homepage card and in link previews), "Mask texturew" (Radial Stamina, alt text), "a Architectural Visualization" and "I Introduced" (About), "Propadeutic" next to the correct "Propaedeutic" (About), `transform.positon` and `movmentForce` (Octodrone code). | The first is the one most visitors will see. | Fix them. I left them because the brief says not to edit your writing. | Medium | S |
| 14 | About | Content that stays true | The age is typed into the text (21). | It will be wrong on your birthday. | Remove it or calculate it. | Low | S |

### Navigation and structure

| # | Location | Principle | Observation | Impact | Recommendation | Severity | Effort |
|---|---|---|---|---|---|---|---|
| 15 | Projects page order | Best first | Way2Terrain is the first card on the homepage and the last on Projects, alone in "Experiments & Game Jams". | The order tells two different stories. | Order the sections by strength. | Medium | S |
| 16 | Projects page grid | Efficient space | Four sections hold 2, 2, 3 and 1 cards in a three-column grid. | Large gaps on the right; the page looks emptier than it is. | Fewer sections, or two wider columns. | Medium | S |
| 17 | Main navigation: Features | Distinct categories | Features holds three items. One also appears on Projects and two are reached through Starfall. | "Features or Projects?" is a question visitors shouldn't have. | Rename it to something concrete such as "Breakdowns", or fold it into Projects. | Medium | M |
| 18 | Filter tags | Consistent vocabulary | Some projects say Shaders, some Graphics, some only HLSL or GLSL. First Spark has HLSL but doesn't appear under Shaders. | Filtering misses relevant work. | The new relations file covers Graphics. If you agree, add `"HLSL", "GLSL"` to the same line. | Low | S |
| 19 | Project Console, D-pad | Recognition over recall | Where a direction leads is only shown on hover and keyboard focus. | Touch users press without knowing where they'll go. | On touch screens, show the labels permanently or on first tap. | Medium | M |
| 20 | Contact page | Reduce doubt | Good and short, but it doesn't say what you're looking for (internship, job, freelance) or when. | Recruiters have to ask. | One line above the links. | Medium | S |

### Performance and technical

| # | Location | Principle | Observation | Impact | Recommendation | Severity | Effort |
|---|---|---|---|---|---|---|---|
| 21 | Whole site | Stay within platform limits | **Measured:** the build is 1,032 MB. GitHub Pages allows [at most 1 GB](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) per published site. About 259 MB (90 files) isn't mentioned anywhere in the source, and originals of up to 88 MB ship next to their optimised copies. | Deployments can start failing without a code change. | Move originals out of `public/` and delete unused files after checking them. I deleted nothing. | High | M |
| 22 | First Spark, console video | Respect data | **Measured:** the video that plays on arrival is a 39 MB file. | Slow start and heavy use on mobile data. | Cut a 10 to 15 second loop under 5 MB and link the full video. | High | S |
| 23 | Pages with animated clips | Motion under control | Silent clips loop without a pause button. They do stop for visitors who ask for reduced motion. | Fails WCAG 2.2.2 for clips over five seconds; distracting next to text. | A small pause button on looping clips. | Medium | M |
| 24 | Internal links | Avoid redirects | Links point to `/projects`, while the host serves `/projects/`. | One extra redirect per full page load. In-site navigation hides it. | Settle on one form in the Astro config and test it live. | Low | M |

### Accessibility and responsiveness

| # | Location | Principle | Observation | Impact | Recommendation | Severity | Effort |
|---|---|---|---|---|---|---|---|
| 25 | Hero tags, console captions | Legible type | **Measured:** 10px uppercase text. | Hard to read, though the contrast passes. | 11 or 12px. I left it because it touches the console. | Low | S |
| 26 | Placeholder and image descriptions | Useful alt text | Several Kermis photos share one description ("Fairground attraction reference photographed during the visit"). | Screen reader users can't tell them apart. | Name what is in each picture. | Low | S |

## 3. Fixed during this sprint

These were small, safe and clear.

| Was | Now |
|---|---|
| Every page scrolled sideways at 320px, The Kermis also at 390px | No sideways scrolling on any page at any tested width |
| Light theme body text at 3.2 to 4.4:1 contrast | At least 4.5:1. Dark theme unchanged |
| Two main headings on the homepage, skipped levels on About | One main heading per page, levels in order, same look |
| Footer, breadcrumb and timeline links only 15 to 20px tall | At least 28px |
| On mobile, Tab jumped past the open menu | Tab goes into the menu |
| Filter lost when you returned from a project | Kept in the address, so Back restores it and it can be shared |
| No preview image or canonical address when sharing a link; no sitemap; no 404 page | All present |
| Empty frames while images loaded | Placeholder of the same size, and a clear tile when a file is missing |
| External timeline links replaced the site | They open in a new tab, like all other external links |

## 4. Already good: keep

- **Project Console.** Original, on theme, fast, works by keyboard, and it frames the media instead of competing with it.
- **The facts strip** (role, team, duration, engine, language) above every project. Exactly what a recruiter needs, in the right place.
- **Two real themes.** The light theme is designed, not inverted.
- **Restraint.** One display typeface, one accent, thin borders, few effects.
- **Table of contents and section numbers** on long pages.
- **Honest writing.** "What went wrong" in URP and the post-mortem in Way2Terrain are rare and convincing.
- **Links to technical pull requests** (Way2Terrain) and exact source folders (Candy Dandy).
- **Media handling.** Correct aspect ratios, lazy loading, no layout shift.

## 5. No change needed, and matters of taste

**No change needed:** navbar, theme toggle, breadcrumb, lightbox zoom, comparison slider, carousel, contact layout, previous/next links, page transitions.

**Taste, not problems:** "Wassup!" on About (it has personality), the favourite anime and game, the grain texture, uppercase display headings, the ❖ symbol, one large and two small homepage cards, and mixing monospace buttons with a sans-serif body.

## 6. Needs real users

1. Do first-time visitors recognise the D-pad as navigation *between projects*, or expect it to control the media?
2. Do they notice Still / Gameplay under the screen?
3. After ten seconds on the homepage, what do they say your job is?
4. Does a technical art lead find the shader work without being told where it is?
5. Do visitors understand Features next to Projects?

Three to five people from the field are enough. Ask them to "find proof that this person can write shaders" and watch.

## 7. Suggested order

1. Findings 2, 3, 7 and 13: an hour of text changes.
2. Findings 21 and 22: before the next deploy.
3. Findings 5, 6 and 12: contribution and result at the top of each project.
4. Finding 1: real work in the hero.
5. The rest as you touch those pages.
