// Draws the pictures for link previews, one for the home page and one per language for each game: node art/previews.mjs [inicio | slug...]
// They are the covers, colors and lettering of the home page rearranged, so run it after changing any of those.
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dev } from 'astro';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url);
const SIZE = { width: 1200, height: 630 };

const shared = `
  astro-dev-toolbar { display: none; }
  * { transition: none !important; }
  .cover { position: absolute; margin: 0; }
  .brand { display: flex; align-items: center; font-weight: 700; }
  .brand svg { width: 1.9em; height: 1.9em; flex: none; }
`;

/** The text on the left, the cover coming in from the right. */
const gameStyle = `
  .row { position: relative; width: 1200px; height: 630px; overflow: hidden; background: var(--main); }
  .cover { --side: -1; width: 750px; left: 470px; top: 48px; }
  .text { position: absolute; inset: 0 auto 0 64px; width: 440px; padding: 0; justify-content: center; gap: 24px; }
  .text .icon, .meta, .actions { display: none; }
  h2 { font-size: calc(92px * var(--scale)); line-height: 0.98; }
  p { font-size: 32px; line-height: 1.3; }
  .brand { position: absolute; left: 0; bottom: 48px; gap: 12px; font-size: 25px; }
`;

/** The name on top and two rows of three covers below it, the first three games in front. */
const homeStyle = `
  body { position: relative; width: 1200px; height: 630px; overflow: hidden; }
  .brand { position: absolute; inset: 32px 0 auto; justify-content: center; gap: 20px; font-size: 62px; letter-spacing: -0.02em; }
  .cover { width: 400px; }
  .cover:nth-of-type(1) { left: 400px; top: 352px; z-index: 2; --side: 0; }
  .cover:nth-of-type(2) { left: 5px; top: 348px; z-index: 2; --side: 1; }
  .cover:nth-of-type(3) { left: 795px; top: 348px; z-index: 2; --side: -1; }
  .cover:nth-of-type(n + 4) { width: 330px; z-index: 1; }
  .cover:nth-of-type(4) { left: 290px; top: 176px; --side: 1; }
  .cover:nth-of-type(5) { left: 580px; top: 176px; --side: -1; }
  .cover:nth-of-type(6) { left: 0; top: 172px; --side: 1; }
  .cover:nth-of-type(7) { left: 870px; top: 172px; --side: -1; }
`;

const server = await dev({ root, base: '/', logLevel: 'error' });
const browser = await chromium.launch();
// The covers stand still with reduced motion. Drawn at twice the size, for smoother edges.
const tab = await browser.newPage({ viewport: SIZE, deviceScaleFactor: 2, reducedMotion: 'reduce' });
const address = `http://localhost:${server.address.port}/`;

/** Written at the end, because the server reloads the page when one of them changes. */
const pictures = [];

async function draw(file, page, style, arrange, slug) {
  await tab.goto(address + page);
  await tab.evaluate(arrange, slug);
  // The nesting makes these win over the page's own styles.
  await tab.addStyleTag({ content: `:root:root:root { ${shared + style} }` });
  await tab.evaluate(async () => {
    for (const image of document.images) {
      image.loading = 'eager';
      image.sizes = '1600px';
    }
    await Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]);
  });
  const png = await tab.screenshot();
  pictures.push([file, await sharp(png).resize(SIZE).webp({ quality: 95 }).toBuffer()]);
}

const arrangeHome = () => {
  const brand = document.querySelector('header h1 span');
  brand.classList.add('brand');
  document.body.replaceChildren(brand, ...document.querySelectorAll('.cover'));
};
const arrangeGame = (slug) => {
  const brand = document.querySelector('header h1 span');
  brand.classList.add('brand');
  const row = document.querySelector(`.cover[href$="/${slug}/"]`).closest('.row');
  row.querySelector('.text').append(brand);
  document.body.replaceChildren(row);
};

await tab.goto(address);
const slugs = await tab.locator('.cover').evaluateAll((links) => links.map((link) => link.pathname.split('/').at(-2)));
const wanted = process.argv.slice(2);
const isWanted = (name) => !wanted.length || wanted.includes(name);

if (isWanted('inicio')) await draw('src/assets/preview.webp', '', homeStyle, arrangeHome);
for (const slug of slugs.filter(isWanted)) {
  await draw(`src/assets/jogos/${slug}/preview.webp`, '', gameStyle, arrangeGame, slug);
  await draw(`src/assets/jogos/${slug}/preview-en.webp`, 'en/', gameStyle, arrangeGame, slug);
}

await browser.close();
await server.stop();
for (const [file, picture] of pictures) {
  writeFileSync(new URL(file, root), picture);
  console.log(file);
}
