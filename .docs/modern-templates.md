# New versions: the recipe

How a new version of an old template is made, checked and listed. The old folders are never changed: they belong to their authors, who are named in their footers.

## Where things are

| Path | What |
| --- | --- |
| `_data/templates.json` | The list: number, slug, name, category, `family` (near-duplicates that can share one new version) and `modern` where a new version exists. README and the home page are made from it. An old template without `modern` links to the new version of its family. The line that says how many are ready is counted from this file, too. |
| `modern-src/starter/` | What every new template starts from: palettes, colour menu, form with validation, field, base styles. |
| `modern-src/templates/<slug>/` | The source of one template. The slug is the folder name of the old one. |
| `modern-src/tools/` | Build, checks, pictures and the two lists in the README. `list.mjs` holds the counts and the family rule. |
| `modern/<slug>/` | The built result, committed. GitHub Pages serves it as it is, and it also works when copied alone. |
| `_layouts/home.html`, `assets/css/home.css`, `assets/js/home.js` | The home page. It counts and lists everything from `_data/templates.json`; a new version appears there by itself. |
| `assets/modern/<slug>.webp` | The preview for the README and the home page. |

Jekyll leaves out `modern-src` (see `exclude` in `_config.yml`) and copies `modern` unchanged. No GitHub Actions are needed.

## Steps

All commands run in `modern-src`. Node 22.23.4 or newer.

1. `npm run new -- <slug>`, then `npm install`. There is one shared `node_modules` for all templates.
2. Open the old version. Write down its purpose and its sections. The new one keeps both and adds pages, a working part (filter, calendar, search) and real states.
3. Decide on the character before writing code: what the place looks, sounds and works like. Typeface, layout, colours and the one memorable part come from that, not from another template here.
4. Write the texts, colours and three palettes in `src/site.config.ts`. Each palette has a light and a dark set.
5. Write new markup and styles. Nothing is copied from the old template: no code, no texts, no photos.
6. Pictures: only with a licence that allows passing them on (CC0 and similar), otherwise a drawing in SVG. Author, source and licence go to `public/CREDITS.txt`. Astro writes them as AVIF or WebP. No recognisable people as clients or staff.
7. Fonts: open licences only, from Fontsource packages. The build copies the licence to `licenses/`.
8. `npm run build -- <slug>`, then `npm run review -- <slug> --shots <folder>` and look at the pictures.
9. Add the walk through the working parts as `tools/flows/<slug>.mjs` and run `npm run flows -- <slug>`.
10. Add `modern` with `name`, `stack` and `text` to the row in `_data/templates.json`, then `npm run preview -- <slug>`, `npm run readme` and `npm run check`.
11. Add the start page to `sitemap.xml`, a line to `CHANGELOG.md` and tick the batch in [TODO.md](TODO.md).

## Which framework

Astro, Tailwind CSS 4 and TypeScript for every template. An island only where the page keeps a state that plain script would make hard to read: a booking calendar, an appointment in steps, a dashboard. React, Vue and Svelte are all used, one per template.

A template without islands also opens by a double click, as long as no script module is shared by several pages: a shared one becomes a file of its own. Such a template, like every one with islands, needs a server, because browsers do not load script modules from `file://`. Say so where it matters; `alone = true` in the walk checks the double click.

## Links and addresses

Write links from the root (`/menu.html`, `/CREDITS.txt`). The build turns them into relative ones in HTML and CSS. Links made in script or inside an island are written relative by hand (`orders.html`). No output folder or file may start with an underscore: Jekyll would leave it out. The script of a page called `[home].astro` and a shared file of Vue would get such a name; `astro.config.mjs` of Park City and of B-School shows the cure.

## When it is good enough

- `npm run review`: axe finds nothing in WCAG 2.2 AA in every palette and theme at 390 and 1440 px, nothing scrolls sideways and no text is cut off at 320 px, the console is clean, no request leaves the site.
- `npm run flows`: every step passes.
- `npm run check`: every row and address works, the folder is under 3 MB, no em dash in visible text.
- Somebody has looked at every page at 390, 768, 1024 and 1440 px in each palette, light and dark.
- It would not be taken for a sibling of another template here with other colours.
- Not used: cream with serif and terracotta, amber on black, small capitals above each heading, rows of identical rounded cards, gradient washes, reviews with names, numbers presented as facts. Sample content says that it is sample content.
- Forms check the answers and say that nothing was sent.
