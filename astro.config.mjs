import { defineConfig } from 'astro/config';

// The deploy workflow fills these in from the repository's GitHub Pages settings, so the
// links keep working both on ribeirolabs.github.io/games and on ribeirolabs.games.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'https://ribeirolabs.games',
  base: process.env.BASE_PATH || '/',
  // Its first address here
  redirects: { '/jogo-da-memoria': '/memoria/', '/en/jogo-da-memoria': '/en/memoria/' },
});
