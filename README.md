# Aguachica Tourism App

Bilingual (EN/ES) tourism guide for Aguachica, Cesar — Phase 2, Aplicaciones Multimedia (213026), UNAD.

## Project structure

```
aguachica-app/
├── index.html              # Home page (hero + context map + 4 category cards)
├── routes.html              # Map with all 8 experiences plotted together
├── about.html                # About the guide
├── credits.html              # APA references / photo credits
├── sections/                 # 8 subsection pages (one per place)
│   ├── cerro-cruz.html
│   ├── bosque-aguil.html
│   ├── parque-sanroque.html
│   ├── parque-morrocoy.html
│   ├── casa-vieja.html
│   ├── parroquia-sanvicente.html
│   ├── restaurante-sanroque.html
│   └── centros-comerciales.html
├── css/style.css             # Design system (colors, type, layout)
├── js/
│   ├── content.js            # ALL bilingual text + experience data lives here
│   ├── i18n.js                # Language toggle logic (EN/ES)
│   ├── nav.js                  # Shared header/footer injection
│   └── map.js                  # Leaflet map builders
└── images/                    # Put your own photos here
```

12 pages total: index, routes, about, credits + 8 section pages — meets the
Phase 2 minimum of 12 independent pages.

## How the bilingual system works

Any element with `data-en="..."` (short text) or wrapping content with
`data-en` / `data-es` attributes is shown/hidden by `js/i18n.js` depending
on the selected language. The language buttons are in the header
(injected by `nav.js`). Longer text (experience descriptions, nav labels,
buttons) lives in `js/content.js` inside the `UI` and `SECTIONS` objects —
edit text there, not in the HTML, whenever possible.

## What you still need to do

1. **Add real photos.** Every experience currently shows a dashed
   placeholder box. Put your own photos in `/images` and update the
   subsection pages (or content.js) to reference them — see the
   `photo-placeholder` divs in each `sections/*.html` file.
2. **Fix the map coordinates.** The `coords` in `js/content.js` are
   *approximate placeholders* scattered around the city center. Get the
   real coordinates for each place (right-click the location in Google
   Maps → copy coordinates) and replace them.
3. **Double-check the "Verify" notes** from the content reference doc —
   a few details (schedules, current offerings) weren't confirmed by an
   official source and should be checked locally before publishing.
4. **Update credits.html** with APA citations for any photo you did not
   take yourself, or any AI-generated text, per the Phase 2 guide.
5. **Test in a real browser** (not just opening the file — Leaflet maps
   need the page served over http, not `file://`, in some browsers). The
   easiest way locally: run `python3 -m http.server` inside the project
   folder and open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `aguachica-tourism`).
2. Push this folder as the repository content:
   ```
   git init
   git add .
   git commit -m "Phase 2: initial multimedia app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/aguachica-tourism.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set the source branch to
   `main` and the folder to `/ (root)`.
4. Your site will be published at
   `https://YOUR-USERNAME.github.io/aguachica-tourism/`.
5. **Share that URL with your tutor in the Phase 2 forum before the final
   deadline**, as the guide requires, since you won't be able to change
   the URL after submitting.

## Notes on originality

This design was built specifically for this project (green/white/red
palette inspired by the city, Poppins + Inter type, minimalist layout) —
avoid switching to a generic template/theme if you want to keep it
distinct from classmates using the same tools.
