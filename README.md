# Fret - Website

Showcase website and user guide of [Fret](https://github.com/opalehq/fret), the self-hosted download manager where every file travels as a parcel. Live at [fretfromsokteam.vercel.app](https://fretfromsokteam.vercel.app).

It is a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), in eight languages: English, French, German, Spanish, Italian, Polish, European Portuguese and Russian.

## Pages

| Route | Content |
| --- | --- |
| `/` | Home: the label that travels, the live dock, the routes, privacy, installation, questions |
| `/features` | Every step of the journey, with screenshots of the app |
| `/carriers` | The forwarders and hosters Fret supports, by route |
| `/download` | The Docker image and the Linux binaries |
| `/roadmap` | What comes next |
| `/releases` | Every published version |
| `/guide` | User guide (see [User guide](#user-guide)) |
| `/docs` | Redirects to the technical documentation, [opalehq.github.io/fret](https://opalehq.github.io/fret/) |

Each route also exists under a language prefix: `/fr/carriers`, `/de/guide/dock`… English has none.

## Getting started

Requires **Node.js 22.18 or later** and **pnpm**.

```sh
pnpm install
pnpm dev
```

The site runs at [http://localhost:4321](http://localhost:4321).

| Command | Action |
| --- | --- |
| `pnpm dev` | Start the dev server with hot reload |
| `pnpm build` | Build the static site into `dist/` |
| `pnpm preview` | Serve the built site locally |
| `pnpm check:i18n` | Check that every language has every text and every guide page |
| `pnpm carriers --fret <path>` | Read the carriers from Fret (see [Data from Fret](#data-from-fret)) |
| `pnpm shots --fret <path>` | Take the screenshots of the app in every language |
| `pnpm og` | Render the share image, `public/og-image.png` |

## Project structure

```text
src/
├── components/
│   ├── home/ShippingLabel.astro  # The parcel label of the app
│   ├── shared/                   # Header (menus), Footer
│   └── ui/PageHead.astro         # Two-column head of the inner pages
├── content/guide/<lang>/         # User guide pages, in Markdown
├── data/
│   ├── carriers.json             # Read from Fret by scripts/carriers.mjs
│   └── carriers.ts               # The list the site counts from, with a few notes
├── i18n/
│   ├── config.ts                 # Languages, locales, the fret_lang cookie
│   └── ui/<lang>.ts              # The texts; en.ts is the reference
├── layouts/                      # BaseLayout (head, header, footer), GuideLayout
├── lib/release.js                # Release data from GitHub, at build time
├── pages/                        # One file per route, and the same under [lang]/
├── styles/                       # global.css (tokens, both themes) and one file per page
└── views/                        # The pages themselves, shared by every language
public/
├── fonts/                        # Geist, Geist Mono, Libre Barcode 128 (with their licences)
└── shots/<lang>/                 # Screenshots of the app, dark and light
scripts/                          # check-i18n, carriers, app-shots, og-image
```

## Languages

The texts of the site live in `src/i18n/ui/<lang>.ts`. `en.ts` is the reference: the other files have the same keys, the same number of items in the lists, the same `{placeholders}` and the same links. `pnpm check:i18n` checks it, and also that every language has the same guide pages.

- The site uses the formal form in every language (vous, Sie, usted, Lei, Państwo, вы); the app itself uses the informal one.
- The words of the app (dock, parcel, door, forwarder…) are those of the Fret interface in each language: take them from `web/src/lib/i18n/<lang>.ts` in the Fret repository.
- To add a text, add it to `en.ts` first, then to the seven other files.

## User guide

Each page of the guide is a Markdown file in `src/content/guide/<lang>/`. The file name becomes the URL: `dock.md` is served at `/guide/dock` (and `/fr/guide/dock`…). Every language has the same files.

```md
---
title: Page title
description: One sentence shown under the title and on the guide home page.
order: 3
---

Content in Markdown...
```

`order` sets the position in the sidebar. The guide is written for users, without jargon: the words of the interface in bold, exactly as the app shows them in that language. Links between pages carry the language (`/fr/guide/dock`); the box at the end of each page links to the technical documentation, which is in English.

## Data from Fret

Three things on the site come from Fret itself. They are not read at build time, because Fret cannot run on Vercel: run these commands after each version of Fret, with a built Fret (`make build` in its repository), then commit the result.

- **The carriers**: `pnpm carriers --fret ~/path/to/fret` starts Fret for a moment and writes `src/data/carriers.json` from `GET /api/v1/carriers`. A few facts only the interface of the app knows (no free mode for Rapidgator, the quota per IP address of MEGA…) are the `NOTES` of `src/data/carriers.ts`: keep them in step with the app. The home page and the roadmap name some counts in words ("eight hosters"): read them again when a service is added.
- **The screenshots**: `pnpm shots --fret ~/path/to/fret` sets up a demo scene and takes the three screens of the Features page in every language, dark and light, into `public/shots/<lang>/`. It needs Google Chrome and macOS (images are resized with `sips`). Fret really writes what it downloads: the scene writes about 3 GB in a temporary folder, deleted at the end, and the script stops below 8 GB free.
- **The release data**: `src/lib/release.js` calls the GitHub API at build time for the versions of `opalehq/fret` and their archives. Redeploy the site after each release. If GitHub cannot be reached, the links lead to the releases page: the site never shows a version number it has not read.

## Share image

`public/og-image.png` (1200 x 630) is rendered from `scripts/og/og-image.html` with `pnpm og`. It is in English and serves every language.

## Theming

Colors are CSS variables in `src/styles/global.css`: dark by default, light under `prefers-color-scheme: light`. Use the variables, never hard-coded colors, so that both themes keep working. Check new pages in both themes and at phone width (320px and up).

## Deployment

The site is hosted on [Vercel](https://vercel.com), which runs `pnpm build` and serves `dist/`. `vercel.json` redirects `/docs` to the technical documentation and sends visitors to their language with the `fret_lang` cookie.

## Related

- [Fret](https://github.com/opalehq/fret)
- [Technical documentation](https://opalehq.github.io/fret/)
- [Releases](https://github.com/opalehq/fret/releases)
