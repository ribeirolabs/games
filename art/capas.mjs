// Draws the layers of the home page covers, flat and with their shadows: node art/capas.mjs [slug...]
// The page tilts, places and animates them. Their positions are in src/data/covers.ts.
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url);
const TYPES = { png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' };
const data = (path) => `data:${TYPES[path.split('.').pop()]};base64,${readFileSync(new URL(path, root)).toString('base64')}`;

/** Room for the shadow on each side. src/data/covers.ts counts on the screen's. */
const SCREEN_MARGIN = 120, PIECE_MARGIN = 80;

/** The dice of Pontinhos, showing six. */
const dice = `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="24" fill="#fff" stroke="#E86A10" stroke-width="6"/>${[30, 70].flatMap((x) => [26, 50, 74].map((y) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#22252D"/>`)).join('')}</svg>`;
/** A box of Pontinhos, closed by the blue player. */
const box = `<svg viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" fill="#fff" stroke="#2358D8" stroke-width="8"/><path d="M34 70 50 30 66 70" fill="none" stroke="#1B45A3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${[12, 88].flatMap((x) => [12, 88].map((y) => `<circle cx="${x}" cy="${y}" r="9" fill="#22252D"/>`)).join('')}</svg>`;
const piece = (name) => `<img src="${data(`art/pecas/${name}`)}">`;

/** Sizes are in the units of the cover, which is 1600 wide. w: width of a piece. */
const COVERS = {
  scoop: {
    screen: '2.webp', rim: '#F6EAD0', radius: 0,
    pieces: { as: [piece('as.png'), 205], rei: [piece('rei.png'), 205], gato: [piece('gato.png'), 290] },
  },
  pontinhos: {
    screen: '1.webp', rim: '#FFFFFF', radius: 44,
    pieces: { dado: [dice, 255], quadrado: [box, 195] },
  },
  'palavra-oculta': {
    screen: '2.webp', rim: '#B9A06A', radius: 30,
    pieces: { maldicao: [piece('maldicao.png'), 245], 'tudo-ou-nada': [piece('tudo-ou-nada.png'), 255] },
  },
  comidinha: {
    screen: '1.webp', rim: '#FFFFFF', radius: 48,
    pieces: { pizza: [piece('pizza.webp'), 440], fritas: [piece('fritas.webp'), 270] },
  },
  'pergunta-oculta': {
    screen: '2.webp', rim: '#FFC93C', radius: 44,
    pieces: { raposa: [piece('fox.svg'), 330], sapo: [piece('frog.svg'), 230] },
  },
};

const page = ({ screen, rim, radius, pieces }, slug) => `<!doctype html><style>
    * { margin: 0; box-sizing: border-box; }
    .layer { width: fit-content; }
    .layer > * { display: block; }
    .screen { padding: ${SCREEN_MARGIN}px; filter: drop-shadow(0 44px 36px #0008); }
    .screen > * { width: 1320px; height: 830px; padding: 15px; background: ${rim}; border-radius: ${radius}px; }
    .screen img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: ${Math.max(0, radius - 14)}px; }
    .piece { padding: ${PIECE_MARGIN}px; filter: drop-shadow(0 26px 20px #0008); }
    .piece > * { width: var(--w); height: auto; }
  </style>
  <div class="layer screen" id="tela"><div><img src="${data(`src/assets/jogos/${slug}/${screen}`)}"></div></div>
  ${Object.entries(pieces).map(([name, [art, w]]) => `<div class="layer piece" id="peca-${name}" style="--w:${w}px">${art}</div>`).join('')}`;

const wanted = process.argv.slice(2);
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1600, height: 1120 } });
for (const [slug, cover] of Object.entries(COVERS)) {
  if (wanted.length && !wanted.includes(slug)) continue;
  await tab.setContent(page(cover, slug));
  await tab.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  for (const layer of await tab.locator('.layer').all()) {
    const png = await layer.screenshot({ omitBackground: true });
    const file = new URL(`src/assets/jogos/${slug}/${await layer.getAttribute('id')}.webp`, root);
    writeFileSync(file, await sharp(png).webp({ quality: 90, alphaQuality: 95 }).toBuffer());
  }
}
await browser.close();
