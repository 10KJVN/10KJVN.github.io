# Portfolio V3

Jahvairo Monkau's portfolio, built with Astro, Tailwind CSS v4 and MDX. Static site, deployed to GitHub Pages.

## 🗂️ Where things live

```text
src/
├── pages/          one file per route (index, about, projects, features, contact)
│   ├── projects/   [slug].astro: one page per project MDX file
│   ├── features/   [slug].astro: one page per standalone feature
│   └── dev/        dev-only test pages (never built for the live site)
├── content/        the case studies: projects/*.mdx and features/*.mdx
├── content.config.ts   the front matter fields each MDX file can use (validated at build time)
├── components/     reusable Astro components (ProjectConsole, Media, Carousel, ...)
│   └── dev/        dev-only tools (Theme lab, console comparisons)
├── layouts/        Layout.astro: the page shell (head, navbar, footer, theme)
├── lib/            build-time helpers: visibility, links between pages, media lookup, the lightbox script
├── data/           plain lists to edit: Projects page sections, nav links, skills
├── styles/         global.css, light-theme.css, and console/ (the Project Console's finish and D-pad looks)
└── config.ts       site-wide switches (see below)
public/             images, videos, fonts, icons and documents, served as-is
scripts/            optimize-media.mjs (see Media pipeline)
```

Good starting points:
- **Add a project:** a new `src/content/projects/<slug>.mdx`, then list it in `src/data/projectSections.ts`.
- **Unfinished work:** `visibility: "preview"` in its front matter keeps it out of the live site (see `src/lib/content.ts`).
- **Retire older work:** `archived: true` in its front matter moves it from Projects, Features and the homepage to `/projects/archive`. The page keeps its URL. The archive link at the bottom of Projects appears once something is archived. Links you set by hand (`heroNavigation`, `src/lib/pageNav.ts`) keep pointing to it, and features of an archived project stay listed until you archive them too.
- **Homepage cards:** `featuredSlugs` in `src/pages/index.astro`.
- **Project links:** `links` in the front matter. The icon follows from the URL (GitHub, docs, game, website, file); `icon: globe` overrides it. No public source? Use `- unavailable: true`, optionally with a `note`.
- **Filter pills that cover several tags:** `src/data/tagRelations.ts` ("Shaders" also shows "Graphics").
- **Videos in the lightbox:** `lightbox` on `<Media>`. With `autoPlay` the whole clip opens it; otherwise the video keeps its own controls and gets a button in the corner.
- **Expand icon on images:** only shown when the page hides at least 15% of the picture, so opening it reveals more. `expandHint="show"` or `"hide"` on `<Media>` (or on a carousel slide) overrides that. Images without the icon still open.
- **Carousels:** with `lightbox` on (the default), the opened image has arrows, arrow keys and swipe for the slides of that carousel only.
- **Dark pills:** tags, filters and link buttons share one look in `src/styles/dark-theme.css`. The light ones are in `light-theme.css`.
- **Profiles and email:** `src/data/contact.ts` (footer and Contact page).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## ⚙️ Site settings

`src/config.ts` is the one place for switches you may want to flip:

- `pageTransitions.enabled`: `false` turns page transitions off completely (normal page loads, no transition code). `durationMs` sets the cross-fade length.
- `cv.href` / `cv.label`: the CV download on the Contact page (the PDF lives in `public/documents/cv/`; the link is hidden if the file is missing).
- `share`: the site name and default image for link previews. Project and feature pages use their own thumbnail.
- `toc.minHeadings`: how many sections a page needs before it gets a table of contents.

Per project/feature front matter (all optional): `infoTitle` changes the heading of the Project Info panel, `infoHide: ["engine", ...]` leaves fields out of it.

## 🖼️ Media pipeline

Pages reference the original files (`/images/...`, `/videos/...`). `scripts/optimize-media.mjs` writes web-friendly siblings next to them and the components pick those up automatically, so MDX never changes:

- `foo.png|jpg` → `foo.webp`, `foo-1280.webp`, `foo-640.webp` (only sizes that are actually smaller)
- `foo.gif|mp4` → `foo.web.mp4` (GIFs become silent looping clips; big MP4s are re-encoded) and `foo.poster.webp`

```sh
FFMPEG=/path/to/ffmpeg node scripts/optimize-media.mjs        # new or changed files only
node scripts/optimize-media.mjs --dry                          # preview
node scripts/optimize-media.mjs --only=images                  # skip video
```

Run it after adding images or videos. Originals are never modified. GIFs with real transparency are skipped and stay GIFs. Videos load only when they come near the viewport; images use `<picture>` with WebP and a size hint (`sizes` prop on `Media`).
