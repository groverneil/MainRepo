# Neil Grover · personal site

Hand-built React site, bundled with [Vite](https://vite.dev) and deployed to GitHub Pages.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173/MainRepo/
npm run build      # production build -> build/
npm run preview    # serve the production build
```

## Deploy

```sh
npm run deploy     # builds, then pushes build/ to the gh-pages branch
```

The site is served at `https://groverneil.github.io/MainRepo/`. The base path comes from
`SITE_BASE` in `vite.config.js` (default `/MainRepo/`). To serve from a root domain
(e.g. a `groverneil.github.io` repo or a custom domain), build with `SITE_BASE=/`.

## Updating content

All text lives in `src/data/`, so updating from the résumé never touches components:

| File | What it holds |
|---|---|
| `profile.js` | name, tagline, status line, bio, links, "last updated" |
| `education.js` | degrees and coursework |
| `experience.js` | timeline entries (role, org, dates, bullets, tags, logo/monogram/video) |
| `projects.js` | `featured` cards (image, video or generated title card) and the `more` list |
| `skills.js` | skill categories for the slideshow |

The résumé PDF is `public/Neil_Grover_Resume.pdf`; replace it when the résumé changes.

## Layout

```
index.html              meta/OG tags, theme bootstrap, JSON-LD
src/
  main.jsx, App.jsx     entry
  index.css             design tokens (light/dark), all styles
  data/                 content (see above)
  hooks/                useTheme, useReveal (scroll fade-in), useActiveSection (nav highlight)
  Components/           Nav, Hero, SectionBanner, ProjectCard, SkillsSlideshow, Tags, Icons, LazyVideo
  Pages/                Main (page order), AboutSection, Experience, Projects, Contact
  Pics/                 optimized images and videos
public/                 favicon, icons, OG image, résumé PDF
design-src/             Photoshop sources for the section banners (not deployed)
```
