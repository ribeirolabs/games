// Draws the tilted covers of the home page: node art/capas.mjs [slug...]
// Needs Playwright with Chromium (npm install --no-save playwright && npx playwright install chromium).
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('../', import.meta.url);
const TYPES = { png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' };
const data = (path) => `data:${TYPES[path.split('.').pop()]};base64,${readFileSync(new URL(path, root)).toString('base64')}`;

const WIDTH = 1600, HEIGHT = 1120;

/** The dice of Pontinhos, showing six. */
const dice = `<svg viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="24" fill="#fff" stroke="#E86A10" stroke-width="6"/>${[30, 70].flatMap((x) => [26, 50, 74].map((y) => `<circle cx="${x}" cy="${y}" r="8.5" fill="#22252D"/>`)).join('')}</svg>`;
/** A box of Pontinhos, closed by the blue player. */
const box = `<svg viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" fill="#fff" stroke="#2358D8" stroke-width="8"/><path d="M34 70 50 30 66 70" fill="none" stroke="#1B45A3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${[12, 88].flatMap((x) => [12, 88].map((y) => `<circle cx="${x}" cy="${y}" r="9" fill="#22252D"/>`)).join('')}</svg>`;
const piece = (name) => `<img src="${data(`art/pecas/${name}`)}">`;

/**
 * side: where the image sits on the home page. The screen turns to face the text.
 * pieces: what comes out of the screen. x and y are the centre, w the width, turn in degrees.
 */
const COVERS = {
  scoop: {
    side: 'left', screen: '2.webp', rim: '#F6EAD0', radius: 0,
    pieces: [
      { art: piece('as.png'), x: 1245, y: 815, w: 205, turn: -9 },
      { art: piece('rei.png'), x: 1395, y: 850, w: 205, turn: 10 },
      { art: piece('gato.png'), x: 1235, y: 150, w: 290, turn: 8 },
    ],
  },
  pontinhos: {
    side: 'right', screen: '1.webp', rim: '#FFFFFF', radius: 44,
    pieces: [
      { art: dice, x: 270, y: 830, w: 255, turn: -13 },
      { art: box, x: 215, y: 190, w: 195, turn: -10 },
    ],
  },
  'palavra-oculta': {
    side: 'left', screen: '2.webp', rim: '#B9A06A', radius: 30,
    pieces: [
      { art: piece('maldicao.png'), x: 1200, y: 790, w: 245, turn: -10 },
      { art: piece('tudo-ou-nada.png'), x: 1385, y: 825, w: 255, turn: 9 },
    ],
  },
  comidinha: {
    side: 'right', screen: '1.webp', rim: '#FFFFFF', radius: 48,
    pieces: [
      { art: piece('pizza.webp'), x: 300, y: 850, w: 440, turn: -8 },
      { art: piece('fritas.webp'), x: 1420, y: 195, w: 270, turn: 12 },
    ],
  },
  'pergunta-oculta': {
    side: 'left', screen: '2.webp', rim: '#FFC93C', radius: 44,
    pieces: [
      { art: piece('fox.svg'), x: 1380, y: 815, w: 330, turn: 8 },
      { art: piece('frog.svg'), x: 1355, y: 175, w: 230, turn: 10 },
    ],
  },
};

const page = ({ side, screen, rim, radius, pieces }, slug) => {
  const turn = side === 'left' ? 1 : -1;
  return `<!doctype html><style>
    * { margin: 0; box-sizing: border-box; }
    body { position: relative; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
    .far { position: absolute; inset: 0; perspective: 2000px; filter: drop-shadow(0 44px 36px #0008); }
    .screen { position: absolute; left: 140px; top: 130px; width: 1320px; height: 830px; padding: 15px; background: ${rim}; border-radius: ${radius}px;
      transform: rotateX(9deg) rotateY(${turn * 11}deg) rotateZ(${turn * 1.5}deg); }
    .screen img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: ${Math.max(0, radius - 14)}px; }
    .piece { position: absolute; transform: translate(-50%, -50%) rotate(var(--turn)); filter: drop-shadow(0 26px 20px #0008); }
    .piece > * { display: block; width: 100%; height: auto; }
  </style>
  <div class="far"><div class="screen"><img src="${data(`src/assets/jogos/${slug}/${screen}`)}"></div></div>
  ${pieces.map(({ art, x, y, w, turn: t }) => `<div class="piece" style="left:${x}px;top:${y}px;width:${w}px;--turn:${t}deg">${art}</div>`).join('')}`;
};

const wanted = process.argv.slice(2);
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
for (const [slug, cover] of Object.entries(COVERS)) {
  if (wanted.length && !wanted.includes(slug)) continue;
  await tab.setContent(page(cover, slug));
  await tab.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  const png = await tab.screenshot({ omitBackground: true });
  writeFileSync(new URL(`src/assets/jogos/${slug}/capa.webp`, root), await sharp(png).webp({ quality: 90, alphaQuality: 95 }).toBuffer());
}
await browser.close();
