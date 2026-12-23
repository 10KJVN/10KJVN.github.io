# Open source worth using on this portfolio

Checked on 23 December 2026 against GitHub and npm. **Nothing here is installed.** Sizes are minified and gzipped, for the complete package; importing only what you use is smaller. Stars and popularity played no part in the choice: each one has to make your work easier to see, or be work you can show.

## Short version

| Repo | Use it for | Browser cost | Work | Verdict |
|---|---|---|---|---|
| [oframe/ogl](https://github.com/oframe/ogl) | Your own shaders, live on the page | 34 KB | M | **Start here** |
| [cocopon/tweakpane](https://github.com/cocopon/tweakpane) | Sliders that control those shaders | 30 KB | S | **Together with OGL** |
| [expressive-code/expressive-code](https://github.com/expressive-code/expressive-code) | Real, annotated code blocks | Almost none | S | **Yes** |
| [google/model-viewer](https://github.com/google/model-viewer) | Rotatable 3D models | 73 KB + three.js | M | When you have a model to show |
| [lycheeverse/lychee](https://github.com/lycheeverse/lychee) | Finding dead links | None | S | Yes, as a check |
| [delucis/astro-og-canvas](https://github.com/delucis/astro-og-canvas) | Share images per project | None | S | Nice to have |
| [patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) | Shader building blocks, and reading | Only what you include | S | Mostly to learn from; **check the licence** |
| [paper-design/shaders](https://github.com/paper-design/shaders) | Ready-made backgrounds | 66 KB | S | Prototype only |

The first two are the best match for a technical artist: a visitor who moves a slider and sees your terrain change doesn't need to be told you can write shaders.

## 1. OGL

**https://github.com/oframe/ogl**

- **What:** a small WebGL library that stays close to plain GLSL. You write the shader; it handles the rest.
- **On your site:** port the Way2Terrain terrain or the Radial Stamina ring to GLSL and run it in the page, under the heading that explains it. Later, the same component could fill the empty homepage hero.
- **Why this one:** three.js is far larger and hides the part you want to show.
- **Maintenance:** last code change April 2025, version 1.0.11 from January 2025. Quiet, but small and without dependencies.
- **Astro:** works in a normal `<script>`, no framework needed.
- **Licence:** Unlicense (public domain).
- **Performance and accessibility:** start it only when it is on screen, stop it when it leaves, limit the resolution on phones, and show a still image for reduced motion or missing WebGL. Give the canvas a text description.

## 2. Tweakpane

**https://github.com/cocopon/tweakpane**

- **What:** a compact panel of sliders, colours and graphs, like the inspector in a game engine.
- **On your site:** "Fill", "Fade" and "Thickness" for the stamina ring; noise scale and height for the terrain. It also fits the console look, because its colours are CSS variables.
- **Why:** shows that you build tools other people can tune, which is half of technical art.
- **Maintenance:** version 4.0.5 from November 2024, repository active in March 2026.
- **Astro:** plain JavaScript, loads only on pages that use it.
- **Licence:** MIT.
- **Performance and accessibility:** light. Test it by keyboard, and keep the page understandable without touching it.

## 3. Expressive Code

**https://github.com/expressive-code/expressive-code**

- **What:** code blocks with file names, highlighted lines, before/after markings, collapsible parts and a copy button.
- **On your site:** replace the code screenshots on URP. Mark the line that adds the `TintPass`, collapse the boilerplate.
- **Why:** your most technical page currently can't be selected, searched or read on a phone.
- **Maintenance:** very active; version 0.44.4 from November 2026.
- **Astro:** official integration (`astro-expressive-code`), supports Astro 5. It must come before MDX in the config, and it will restyle the existing code blocks.
- **Licence:** MIT.
- **Performance and accessibility:** highlighted during the build, so almost nothing in the browser. Supports a light and a dark theme.

## 4. model-viewer

**https://github.com/google/model-viewer**

- **What:** a `<model-viewer>` element that shows a glTF model you can rotate and zoom.
- **On your site:** the Octodrone, or the shooting gallery from The Kermis. Credit the artist if the model isn't yours.
- **Why:** inspecting a model says more than a turntable video.
- **Maintenance:** very active; version 4.4.0 from October 2026.
- **Astro:** a web component, works as is.
- **Licence:** Apache 2.0.
- **Performance and accessibility:** the heaviest option here, and three.js comes on top. Show a poster and load it only after a click. It has an `alt` attribute. Compress models; a few MB each at most.

## 5. lychee

**https://github.com/lycheeverse/lychee**

- **What:** a fast link checker for HTML and Markdown.
- **On your site:** run it on the built site before a deploy, or monthly through its GitHub Action. Your projects link to itch.io, LinkedIn, client sites and GitHub folders in other people's repositories, and those move.
- **Why:** a dead "GitHub Repo" link costs you the reader who wanted to look at your code.
- **Maintenance:** very active, last change December 2026.
- **Astro:** independent of it.
- **Licence:** Apache 2.0 or MIT, your choice.
- **Performance and accessibility:** nothing reaches visitors. LinkedIn blocks automated checks, so exclude it.

## 6. astro-og-canvas

**https://github.com/delucis/astro-og-canvas**

- **What:** generates link preview images during the build, from the title and description.
- **On your site:** a consistent card per project with name, role and thumbnail for LinkedIn and Discord. The site already sends previews with the thumbnail; this makes them branded.
- **Maintenance:** active; version 0.13.3 from November 2026.
- **Astro:** made for it, supports Astro 5.
- **Licence:** MIT according to npm. I found no licence file in the repository itself.
- **Performance and accessibility:** build time only. It adds a large build dependency (CanvasKit). For ten pages, making the images by hand in Figma is a fair alternative.

## 7. LYGIA

**https://github.com/patriciogonzalezvivo/lygia**

- **What:** hundreds of small shader functions (noise, lighting, blending, colour) in GLSL, HLSL and more.
- **On your site:** as a building block for an OGL demo. As study material, it shows the same function in GLSL and HLSL side by side, useful for someone who works in Godot and Unity.
- **Maintenance:** very active, last change December 2026.
- **Licence: read this first.** Prosperity licence: free for non-commercial use, 30-day trial for commercial use. Whether a portfolio that wins you paid work counts is unclear, so ask the author or write the function yourself. Always credit it.
- **Performance and accessibility:** you only ship what you include.

## 8. Paper Shaders

**https://github.com/paper-design/shaders**

- **What:** polished ready-made shader backgrounds (gradients, grain, metal, water) without dependencies.
- **On your site:** a quick way to test whether a moving background suits the hero.
- **Why only a prototype:** on a technical artist's site visitors will assume the shader is yours. Replace it with your own before publishing, or credit it visibly.
- **Maintenance:** very active; version 0.0.84 from December 2026. Still below 1.0, so expect breaking changes.
- **Astro:** a version without React exists.
- **Licence:** Apache 2.0.
- **Performance and accessibility:** 66 KB for everything. Pause it off screen and for reduced motion.

## Looked at and left out

- **[Pagefind](https://github.com/Pagefind/pagefind)** (search): excellent, but ten pages don't need search. Reconsider at 25 or more.
- **[Lenis](https://github.com/darkroomengineering/lenis)** (smooth scrolling): takes over the visitor's scrolling and adds nothing to your work.
- **[Theatre.js](https://github.com/theatre-js/theatre)** (motion editor): interesting, but its last change was in August 2024.
- **[glslCanvas](https://github.com/patriciogonzalezvivo/glslCanvas)**: simpler than OGL, but untouched since July 2023.
- **[Mermaid](https://github.com/mermaid-js/mermaid)** (diagrams): heavy in the browser. Your own diagrams look better.

## A good first project

One page section, one shader, three sliders: Radial Stamina with OGL and Tweakpane. The ShaderGraph version and its explanation already exist, so it is a port, not a new idea, and it answers the audit's main point: evidence for the specialism within seconds.
