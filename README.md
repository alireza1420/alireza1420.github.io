# alireza1420.github.io

Personal academic portfolio for **Alireza Faghihi Moghaddam** — MSc Computer Science, Uppsala University.

Static site. No build step, no dependencies, no framework. Plain HTML + one CSS file + one small JS file.
GitHub Pages serves it as-is.

## Structure

```
.
├── index.html          Home — hero, research themes, selected work, news, contact
├── research.html       Research statement, publications, research experience, education
├── projects.html       Selected technical projects, grouped by area
├── teaching.html       Supervision (6 student projects) + teaching assistantships
├── cv.html             Embedded PDF CV, skills, languages, referees
├── 404.html            Not-found page
├── robots.txt
├── sitemap.xml
├── .nojekyll           Tells GitHub Pages to serve files verbatim
└── assets/
    ├── css/style.css   Entire design system: colors, type, layout, dark mode, print
    ├── js/main.js      Theme toggle, mobile nav, portrait swap, footer year
    ├── img/
    │   ├── favicon.svg
    │   └── profile.jpg  ← add your headshot here (see below)
    └── cv/Alireza_Faghihi_Moghaddam_CV.pdf
```

## Adding your photo

Drop a square headshot at `assets/img/profile.jpg` (600×600 or larger, JPEG or PNG).
The home page shows an "AM" monogram until that file exists, then swaps to the photo
automatically — no HTML edit needed. If you use a `.png`, update the `data-photo`
attribute on the `.portrait` element in `index.html`.

## Updating the CV

Replace `assets/cv/Alireza_Faghihi_Moghaddam_CV.pdf` with the new file, keeping the same
filename. Every link on the site points at that path.

## Changing the accent color

One line in `assets/css/style.css`:

```css
:root { --accent: #8c1d1d; }   /* light theme */
html[data-theme="dark"] { --accent: #e0938a; }   /* dark theme */
```

There is also a `prefers-color-scheme: dark` block that mirrors the dark values for
visitors who have never touched the toggle — update all three if you change the palette.

## Editing the navigation

The header and footer are duplicated in each HTML file (deliberately — it keeps the site
buildless). If you add a page, add the link in all five files and set
`aria-current="page"` on the active link in the new page.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

Pushing to the `main` branch of the repository `alireza1420/alireza1420.github.io`
publishes to <https://alireza1420.github.io> within a minute or two.
Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.

## Notes

- Referee email addresses are intentionally **not** published — the CV page lists names and
  affiliations with "contact details available on request". The uploaded PDF still contains
  them; consider maintaining a public version of the CV with that section trimmed.
- Some projects have no repository link yet. Add the URL to the relevant `<h3>` in
  `projects.html` as `<h3><a href="...">Title</a></h3>` when the repo is public.
