# r0bertLiu|Portfolio

My portfolio, live at https://r0bertliu.github.io/

Built with React 19, react-bootstrap (Bootstrap 5.3) and Vite. Features: dark mode, responsive layout, scroll navigation, CSS animated text.

## Quick start

1. Install Node 22.22+, 24.15+ or 26+
2. Check out the `dev` branch
3. `npm install`
4. `npm start`, then open http://localhost:3000

## Commands

- `npm start`: dev server with hot reload
- `npm test`: Vitest in watch mode (`npm test -- --run` for a single run)
- `npm run build`: production build into `build/`
- `npm run preview`: serve `build/` locally to check it before a deploy
- `npm run deploy`: build, then publish `build/` to `master`

## Branches and deploying

- `dev`: source code (default branch). Feature branches merge into it.
- `master`: the built site that GitHub Pages serves. Only `npm run deploy` writes to it.

Merge into `dev` first and run `npm run deploy` from `dev`. Each deploy replaces the whole site, so deploying from an out-of-date branch removes pages.

## Code layout

- `index.html`: page template, meta tags, web fonts and Font Awesome
- `src/sections/`: one component per section; experience and project entries are arrays at the top of their files
- `src/useTheme.js`: dark mode. It sets `data-bs-theme` on `<html>` and remembers the choice in `localStorage`
- `src/App.css`: styles, with the light and dark colours as CSS variables at the top

## Adding a separate page

Everything in `public/` is copied as is into the build, so a page at
`https://r0bertliu.github.io/riceey/` is just `public/riceey/index.html`.
To add another one, make a new folder with an `index.html` in it.

- URLs are case sensitive; prefer lowercase folder names.
- Do not name a folder `static` or `img` (used by the portfolio), or the same as another repo that has GitHub Pages enabled.
- For local dev, open `http://localhost:3000/riceey/`.

### Riceey

`public/riceey/` holds the Riceey app's pages, plain HTML in English and Chinese (switch at the top right, or `?lang=zh`):

- `/riceey/`: product and support page
- `/riceey/privacy/`: privacy policy. The app links to this exact URL, so don't move it.
- `/riceey/licenses/`: open source acknowledgements

Screenshots in `assets/screens/` are resized copies of the Riceey repo's framed App Store screenshots.
