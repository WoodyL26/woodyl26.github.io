# Portfolio: Lim Wei Sheng (Wilson)

My personal portfolio site, built with Vue 3 and Vite and hosted on GitHub Pages.

Press `~` anywhere on the site to open a small terminal and explore it by typing commands.

## Edit the content

All the text, links and images are in **`src/content.js`**. Search that file for `TODO` to find what still needs filling in:

- LinkedIn URL
- CodeQuest demo video (YouTube video ID) and screenshots
- CodeQuest case study: result and what I learned
- CV: put the PDF at `public/cv.pdf`

To add an image, put it in `src/assets/`, import it at the top of `content.js`, and use the imported name instead of `null`. Images are best as `.webp` or `.jpg`, about 1600 px wide at most.

## Add photos and videos to an album

The "Beyond code" albums show every file in `src/assets/album/<folder>/`, sorted by file name:

- The file name becomes the photo's description for screen readers (it isn't shown on screen): `03-waffle-with-ice-cream.webp` reads as "Waffle with ice cream". The number only sets the order.
- Photos: `.webp` or `.jpg`, about 1400 px on the long side.
- Videos: `.mp4` (H.264, 720p is plenty). Add a still picture with the same name plus `.poster.webp`, e.g. `02-concert-clip.mp4` and `02-concert-clip.poster.webp`.
- To add a new album, make a new folder and add it to `albums` in `content.js`.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:5173 with hot reload
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Publish to GitHub Pages

1. Create a new public repository on GitHub. If you name it `woodyl26.github.io`, the site lives at https://woodyl26.github.io/. Any other name, such as `portfolio`, gives https://woodyl26.github.io/portfolio/.
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "First version of my portfolio"
   git branch -M main
   git remote add origin https://github.com/WoodyL26/<repo-name>.git
   git push -u origin main
   ```
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push. The first run takes about a minute; the address appears under **Settings > Pages**.

If the site address is not `https://woodyl26.github.io/`, update the `og:url` and `og:image` lines in `index.html` and `source` in `content.js`, so link previews and the "See the code" link point to the right place.

## Project structure

```
src/
├── content.js              # every word, link and image on the site
├── App.vue                 # page layout and sections
├── style.css               # colours, type scale, buttons
└── components/
    ├── ProjectFeature.vue  # one project: media, details, links
    ├── CaseStudy.vue       # "Read how I built it" section
    ├── VideoSlot.vue       # YouTube demo that loads on click
    ├── MediaSlot.vue       # image, or a marked empty slot
    ├── TerminalOverlay.vue # the ~ terminal
    └── Icon.vue            # inline icons
public/
├── favicon.svg
├── og.png                  # link-preview image (1200 x 630)
└── cv.pdf                  # add this
```

## Notes

- Light and dark mode follow the system setting; the toggle remembers the visitor's choice.
- The YouTube player loads only after a click, which keeps the page fast.
- Fonts (Bricolage Grotesque, JetBrains Mono) are bundled, so there are no requests to Google Fonts.
- `npm run build:single` makes one self-contained HTML file in `dist-single/`, useful for sharing a preview.
