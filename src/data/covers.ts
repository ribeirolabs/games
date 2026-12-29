import type { ImageMetadata } from 'astro';
import scoopScreen from '../assets/jogos/scoop/tela.webp';
import as from '../assets/jogos/scoop/peca-as.webp';
import rei from '../assets/jogos/scoop/peca-rei.webp';
import gato from '../assets/jogos/scoop/peca-gato.webp';
import pontinhosScreen from '../assets/jogos/pontinhos/tela.webp';
import dado from '../assets/jogos/pontinhos/peca-dado.webp';
import quadrado from '../assets/jogos/pontinhos/peca-quadrado.webp';
import palavraOcultaScreen from '../assets/jogos/palavra-oculta/tela.webp';
import maldicao from '../assets/jogos/palavra-oculta/peca-maldicao.webp';
import tudoOuNada from '../assets/jogos/palavra-oculta/peca-tudo-ou-nada.webp';
import pedritoScreen from '../assets/jogos/pedrito/tela.webp';
import verso from '../assets/jogos/pedrito/peca-verso.webp';
import dama from '../assets/jogos/pedrito/peca-dama.webp';
import nove from '../assets/jogos/pedrito/peca-nove.webp';
import comidinhaScreen from '../assets/jogos/comidinha/tela.webp';
import pizza from '../assets/jogos/comidinha/peca-pizza.webp';
import fritas from '../assets/jogos/comidinha/peca-fritas.webp';
import perguntaOcultaScreen from '../assets/jogos/pergunta-oculta/tela.webp';
import raposa from '../assets/jogos/pergunta-oculta/peca-raposa.webp';
import sapo from '../assets/jogos/pergunta-oculta/peca-sapo.webp';
import memoriaScreen from '../assets/jogos/memoria/tela.webp';
import memoryScreen from '../assets/jogos/memoria/tela-en.webp';
import raposaCarta from '../assets/jogos/memoria/peca-raposa.webp';
import leaoCarta from '../assets/jogos/memoria/peca-leao.webp';

export interface Cover {
  screen: ImageMetadata;
  /** What floats in front of the screen, from back to front. x and y are the centre, turn is in degrees. */
  pieces: { src: ImageMetadata; x: number; y: number; turn: number }[];
}

/** Positions and image sizes are in units of a cover this big. */
export const COVER = { width: 1600, height: 1120 };

/** The layers of the home page covers, drawn by art/capas.mjs. Pedrito's come from its own repository. */
export const covers = {
  scoop: {
    screen: scoopScreen,
    pieces: [
      { src: as, x: 1245, y: 815, turn: -9 },
      { src: rei, x: 1395, y: 850, turn: 10 },
      { src: gato, x: 1235, y: 150, turn: 8 },
    ],
  },
  pontinhos: {
    screen: pontinhosScreen,
    pieces: [
      { src: dado, x: 270, y: 830, turn: -13 },
      { src: quadrado, x: 215, y: 190, turn: -10 },
    ],
  },
  'palavra-oculta': {
    screen: palavraOcultaScreen,
    pieces: [
      { src: maldicao, x: 1200, y: 790, turn: -10 },
      { src: tudoOuNada, x: 1385, y: 825, turn: 9 },
    ],
  },
  pedrito: {
    screen: pedritoScreen,
    pieces: [
      { src: verso, x: 250, y: 215, turn: -14 },
      { src: dama, x: 235, y: 850, turn: -11 },
      { src: nove, x: 1365, y: 850, turn: 11 },
    ],
  },
  memoria: {
    screen: memoriaScreen,
    pieces: [
      { src: leaoCarta, x: 1385, y: 185, turn: 11 },
      { src: raposaCarta, x: 215, y: 845, turn: -13 },
      { src: raposaCarta, x: 400, y: 900, turn: 8 },
    ],
  },
  memory: {
    screen: memoryScreen,
    pieces: [
      { src: leaoCarta, x: 1385, y: 185, turn: 11 },
      { src: raposaCarta, x: 215, y: 845, turn: -13 },
      { src: raposaCarta, x: 400, y: 900, turn: 8 },
    ],
  },
  comidinha: {
    screen: comidinhaScreen,
    pieces: [
      { src: pizza, x: 300, y: 850, turn: -8 },
      { src: fritas, x: 1420, y: 195, turn: 12 },
    ],
  },
  'pergunta-oculta': {
    screen: perguntaOcultaScreen,
    pieces: [
      { src: raposa, x: 1380, y: 815, turn: 8 },
      { src: sapo, x: 1355, y: 175, turn: 10 },
    ],
  },
} satisfies Record<string, Cover>;
