# Note Galaxy

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A 3D note graph for [Obsidian](https://obsidian.md). Notes become stars orbiting an
animated black hole, projects glow as golden cores, and a dashboard greets you with
the day's context.

![Note Galaxy](./docs/screenshot.png)

## Features

- **3D graph** — force layout (spiral + springs + soft shell), notes slowly drift and bob.
- **Accretion disk** — GLSL shader with differential rotation, turbulent clumps,
  a temperature gradient and Doppler beaming on one side.
- **Bloom** — `UnrealBloomPass` for the disk, the photon ring and the stars.
- **Dashboard** — time-of-day greeting, clock, stats (notes / projects / links / tags),
  folder "constellations" with a filter, and recent notes.
- **Interaction** — hover highlights a star's links and title, click opens the note,
  scroll zooms, drag orbits.
- **Graph search & filters** — search notes by title, path or tag on the graph (`/`),
  filter by folder, tag and celestial type, hide unlinked notes, include or exclude.
- **Keyboard shortcuts** — `/` search, `R` rebuild, `F` reset view, `Esc` clear.
- **11 languages** — English, Русский, Українська, Deutsch, Español, Français, Italiano,
  Português (Brasil), Polski, 简体中文, 日本語. Auto-detected from Obsidian, switchable in settings.
- **Procedural celestial shaders & rings** — stars with convective boiling plasma, gas giants with atmospheric bands and Cassini-divided rings, terrestrial planets with oceans and Rayleigh scattering, and vertex-displaced craggy asteroids.
- **Keplerian orbital dynamics** — notes orbit with differential angular velocities according to Kepler's laws, updating connection lines dynamically at 60 FPS.
- **Photon pulse packets** — glowing energy packets continuously traverse links between connected notes.
- **Dedicated Dashboard view** — open the dashboard in the right sidebar or split pane with live fly-to camera navigation.
- **Focal gravity center** — right-click or use the toolbar button to center the whole galaxy around any note or tag-star ("Solar System" mode).
- **Infall transition** — opening a note sends it spiralling into the horizon, with a
  shock ring at the crossing. Skipped when the system asks for reduced motion.
- **Quasar jets** — the most connected note powers jets above and below the disk and
  feeds them with a visible accretion stream.
- **Activity layout** — recently edited notes orbit closer to the disk and glow hotter,
  stale ones drift out to the shell and cool down.
- **Adaptive quality** — glow and resolution step down when frames drop, and a lost
  WebGL context rebuilds itself instead of freezing on a black canvas.

![Dashboard](./docs/dashboard.png)

### Opening a note

![A note falling into the black hole](./docs/gallery/infall.gif)

### Quasar jets

![Quasar jets above the most connected note](./docs/gallery/quasar-jets.png)

## Install

### Manual

1. Download `main.js`, `manifest.json` and `styles.css` from the latest release.
2. Put them into `<vault>/.obsidian/plugins/note-galaxy/`.
3. Enable **Note Galaxy** in *Settings → Community plugins*.

### BRAT

Add the repository `remageht/note-galaxy` in the BRAT plugin and click **Add Plugin**.

## Usage

Open the graph with the orbit ribbon icon or run **Note Galaxy: Open 3D graph** from the
command palette. In the view: drag to orbit, scroll to zoom, click a star to open the note.

Notes are ranked by link degree, so the most connected ones make it into the scene.
A note counts as a *project* when it lives in a `project`/`projects`/`проект`/`проекты`
folder, has a `#project`/`#проект` tag, or `type: project` in frontmatter.

## Settings

Settings are grouped into **General**, **Appearance**, **Motion & effects** and **Filters**.

| Setting | What it does |
| --- | --- |
| Language | Auto / English / Русский, applies without reload; Auto re-syncs with Obsidian |
| Name for the greeting | `Good evening, …` |
| Dashboard | Show or hide the side panel |
| Dashboard position | Open the panel on the left or right |
| Celestial core | Black hole and disk theme (amber / cyan / violet) |
| Core tilt | Tilt of the black hole and disk |
| Note color scheme | Color notes by folder, celestial type, recency or monochrome |
| Star size | Scale of note dots |
| Note labels | Titles of the most connected notes in space |
| Label count | How many titles to show (0 hides all) |
| Link brightness | Opacity of lines between linked notes |
| Glow (bloom) | Halo strength |
| Glow spread | How far the bloom halo spreads |
| Background stars | Density of the distant starfield |
| Disk speed | Accretion disk animation speed |
| Galaxy rotation | Rotation speed of the note cloud |
| Keplerian orbital motion | Inner notes orbit faster than outer ones |
| Camera field of view | Wide vs. close camera |
| Auto-rotate camera | Slowly orbit the camera when idle |
| Auto-rotate speed | Rotation speed when auto-rotate is on |
| Open-note animation | Spiral into the horizon on open |
| Open-note animation speed | Duration of that spiral |
| Light pulses along links | Photon packets travelling between notes |
| Pulse speed | How fast those packets move |
| Quasar jets | The most connected note powers the jets |
| Recent notes orbit closer | Fresh notes near the disk, stale ones outside |
| Adaptive quality | Lower glow and detail when frames drop |
| Maximum notes | How many nodes to render |
| Include tags as stars | Render popular tags as stellar bodies |
| Filter mode | Show only selected or hide selected |
| Filter panel | Show the folder/tag/type panel on the graph |
| Reset settings | Restore every setting to its default |

## Development

```bash
npm install
npm run dev     # watch build into main.js
npm run build   # type-check + production bundle
```

```
src/
  main.ts              plugin entry, commands, settings
  i18n/                dictionaries and locale matching
  view/GraphView.ts    ItemView: scene, camera, raycasting, labels
  scene/blackhole.ts   black hole, accretion disk, starfield
  scene/notes.ts       instanced note stars and links
  data/graph.ts        graph from metadataCache
  data/layout.ts       3D force layout
  ui/dashboard.ts      dashboard panel
```

A standalone scene preview lives in `preview/`:

```bash
npx esbuild preview/preview.ts --bundle --format=iife --outfile=preview/bundle.js
```

Then open `preview/index.html` in a browser.

## Adding a language

1. Copy `src/i18n/en.ts` to `src/i18n/<code>.ts` and translate the strings.
2. Add the code to `LanguageCode` in `src/i18n/types.ts`.
3. Import the dictionary and add it to `DICTS` and `LANGUAGES` in `src/i18n/index.ts`.
4. Run `npm run build`. The settings dropdown picks the new language automatically.

## Credits

Built with [three.js](https://threejs.org) (MIT). The bundled license notice is
preserved at the end of `main.js`.

## License

[MIT](LICENSE)
