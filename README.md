# ribeirolabs.games

The landing page for our games: a home page that lists them and a detail page for each one. Static site built with [Astro](https://astro.build), with the text in Portuguese.

## Development

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev     # dev server, also reachable from a phone on the same network
npm run build   # type check and production build, in dist/
```

## Add or change a game

Everything about a game (texts, colors, typeface, images, address) is in `src/data/games.ts`. The home page, the detail page and the "Outros jogos" list come from it, in the order of the list.

1. Put `icone.png` (192 x 192) and three 16:10 images, 1280 px wide, in `src/assets/jogos/<slug>/`. The first image is the cover, and the second goes beside "Como se joga".
2. Add the game to `src/data/games.ts`. Set `online: true` only if it can be played over the internet.
3. If it uses a new typeface, install its `@fontsource` package and import it in `src/styles/global.css`. A page only downloads the typefaces it shows.

## Link previews

The pictures shown when someone shares a link are `src/assets/preview.webp` for the home page and `src/assets/jogos/<slug>/preview.webp` for each game. `art/previews.mjs` draws them from the home page itself, with the same covers, colors, lettering and taglines.

- After changing any of those, run `node art/previews.mjs <slug>`, or `inicio` for the home page. With no name it draws them all.
- For a new game, first copy any other game's `preview.webp` into its folder, because the site needs the file to start.
- The home page's picture has places for five covers, set in `homeStyle`. Adjust them when the number of games changes.

## Deploy

Every push to `main` is built and deployed to GitHub Pages by `.github/workflows/deploy.yml`.
Pages must use "GitHub Actions" as its source (Settings > Pages).

The build reads the address from the Pages settings, so the links work on `ribeirolabs.github.io/games` and on a custom domain. After changing the domain there, run the workflow again.

## Home page covers

Each cover on the home page is a tilted screen with loose pieces in front of it. `src/components/GameCover.astro` tilts and animates them, and `src/data/covers.ts` says where each piece goes.

The layers are `tela.webp` and `peca-*.webp` in `src/assets/jogos/<slug>/`. `art/capas.mjs` draws them from each game's screenshot and the pieces in `art/pecas/`, which come from the games. After changing a screenshot, run `node art/capas.mjs <slug>`.
