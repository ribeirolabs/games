import type { ImageMetadata } from 'astro';
import { covers, type Cover } from './covers';
import comidinhaIcon from '../assets/jogos/comidinha/icone.png';
import comidinhaPreview from '../assets/jogos/comidinha/preview.webp';
import comidinha1 from '../assets/jogos/comidinha/1.webp';
import comidinha2 from '../assets/jogos/comidinha/2.webp';
import comidinha3 from '../assets/jogos/comidinha/3.webp';
import scoopIcon from '../assets/jogos/scoop/icone.png';
import scoopPreview from '../assets/jogos/scoop/preview.webp';
import scoop1 from '../assets/jogos/scoop/1.webp';
import scoop2 from '../assets/jogos/scoop/2.webp';
import scoop3 from '../assets/jogos/scoop/3.webp';
import palavraOcultaIcon from '../assets/jogos/palavra-oculta/icone.png';
import palavraOcultaPreview from '../assets/jogos/palavra-oculta/preview.webp';
import palavraOculta1 from '../assets/jogos/palavra-oculta/1.webp';
import palavraOculta2 from '../assets/jogos/palavra-oculta/2.webp';
import palavraOculta3 from '../assets/jogos/palavra-oculta/3.webp';
import pedritoIcon from '../assets/jogos/pedrito/icone.png';
import pedritoPreview from '../assets/jogos/pedrito/preview.webp';
import pedrito1 from '../assets/jogos/pedrito/1.webp';
import pedrito2 from '../assets/jogos/pedrito/2.webp';
import pedrito3 from '../assets/jogos/pedrito/3.webp';
import pontinhosIcon from '../assets/jogos/pontinhos/icone.png';
import pontinhosPreview from '../assets/jogos/pontinhos/preview.webp';
import pontinhos1 from '../assets/jogos/pontinhos/1.webp';
import pontinhos2 from '../assets/jogos/pontinhos/2.webp';
import pontinhos3 from '../assets/jogos/pontinhos/3.webp';
import perguntaOcultaIcon from '../assets/jogos/pergunta-oculta/icone.png';
import perguntaOcultaPreview from '../assets/jogos/pergunta-oculta/preview.webp';
import perguntaOculta1 from '../assets/jogos/pergunta-oculta/1.webp';
import perguntaOculta2 from '../assets/jogos/pergunta-oculta/2.webp';
import perguntaOculta3 from '../assets/jogos/pergunta-oculta/3.webp';

interface Shot {
  src: ImageMetadata;
  alt: string;
}

export interface Game {
  /** Address of the detail page: /scoop/ */
  slug: string;
  name: string;
  /** Where the game itself lives. */
  url: string;
  tagline: string;
  description: string;
  players: string;
  /** Can be played over the internet, not only on the same screen. */
  online: boolean;
  screen: string;
  language: string;
  steps: { title: string; text: string }[];
  icon: ImageMetadata;
  /** Shown when someone shares the game's page. 1200 x 630, drawn by art/previews.mjs. */
  preview: ImageMetadata;
  /** The tilted screen on the home page and the pieces in front of it. */
  cover: Cover;
  /** 16:10. The first opens the detail page, the second goes beside "Como se joga". */
  shots: [Shot, Shot, Shot];
  /** The game's own typeface. `scale` evens out fonts that look bigger or smaller. */
  lettering: { font: string; weight: number; scale: number; caps?: boolean };
  /** The home page mixes `main` half and half with the page background. `band` replaces it on the detail page, for a `main` too vivid to fill it. */
  colors: { main: string; band?: string; ink: string; soft: string; button: string; buttonInk: string };
}

/** In the order shown on the home page. */
export const games: Game[] = [
  {
    slug: 'scoop',
    name: 'Scoop',
    url: 'https://scoop.ribeirolabs.games/',
    tagline: 'Treze cartas, três linhas e noventa segundos.',
    description: 'Pôquer chinês fechado para jogar online com até três amigos. Todo mundo arruma as cartas ao mesmo tempo. Dá para jogar sozinho, sem relógio.',
    players: '1 a 4 jogadores',
    online: true,
    screen: 'Celular ou computador',
    language: 'Inglês',
    steps: [
      { title: 'Receba as cartas', text: 'São 15 na mão, e 13 vão para a mesa.' },
      { title: 'Monte três linhas', text: 'Cada linha precisa ser pelo menos tão forte quanto a de cima.' },
      { title: 'Compare', text: 'Ganhar as três linhas de alguém é um scoop.' },
    ],
    icon: scoopIcon,
    preview: scoopPreview,
    cover: covers.scoop,
    shots: [
      { src: scoop1, alt: 'Três amigos em volta da mesa de cartas' },
      { src: scoop2, alt: 'A mesa com as três linhas sendo montadas' },
      { src: scoop3, alt: 'A tela que aparece quando alguém faz um scoop' },
    ],
    lettering: { font: "'Jacquard 24', 'Old English Text MT', serif", weight: 400, scale: 1.3 },
    colors: { main: '#6A1F3C', ink: '#FBEFD9', soft: '#EBCFD0', button: '#F5B83D', buttonInk: '#1B1020' },
  },
  {
    slug: 'pontinhos',
    name: 'Pontinhos',
    url: 'https://ribeirolabs.github.io/games-pontinhos/',
    tagline: 'O jogo do caderno, agora com dado.',
    description: 'Para dois, no mesmo aparelho ou online, cada um no seu. O dado diz quantas linhas você desenha, e quem fecha um quadrado fica com ele. Nunca dá empate.',
    players: '2 jogadores',
    online: true,
    screen: 'Celular ou tablet',
    language: 'Português',
    steps: [
      { title: 'Desenhe sua inicial', text: 'Ela aparece em cada quadrado que você fechar.' },
      { title: 'Jogue o dado', text: 'O número é a quantidade de linhas da sua vez.' },
      { title: 'Feche quadrados', text: 'Quem tiver mais quadrados no fim ganha.' },
    ],
    icon: pontinhosIcon,
    preview: pontinhosPreview,
    cover: covers.pontinhos,
    shots: [
      { src: pontinhos1, alt: 'Tabuleiro com linhas azuis e laranjas' },
      { src: pontinhos2, alt: 'Os dois jogadores desenham suas iniciais' },
      { src: pontinhos3, alt: 'Tela de início do Jogo dos Pontinhos' },
    ],
    lettering: { font: "'Lexend', 'Trebuchet MS', sans-serif", weight: 700, scale: 0.92 },
    colors: { main: '#22368F', ink: '#F2F4FF', soft: '#CDD6FF', button: '#FF9F57', buttonInk: '#2A1404' },
  },
  {
    slug: 'palavra-oculta',
    name: 'Palavra Oculta',
    url: 'https://ribeirolabs.github.io/games-palavra-oculta/',
    tagline: 'Jogo da forca com cartas de poder.',
    description: 'Peça letras, chute a palavra para ganhar mais pontos e use cartas para bloquear, roubar e se defender. Para jogar em volta da TV.',
    players: '2 a 8 jogadores',
    online: false,
    screen: 'Computador ou TV',
    language: 'Português',
    steps: [
      { title: 'Peça uma letra', text: 'Cada letra certa vale pontos e mantém a sua vez.' },
      { title: 'Use suas cartas', text: 'Bloqueie, roube cartas ou guarde uma defesa.' },
      { title: 'Chute a palavra', text: 'Quanto antes acertar, mais pontos ela vale.' },
    ],
    icon: palavraOcultaIcon,
    preview: palavraOcultaPreview,
    cover: covers['palavra-oculta'],
    shots: [
      { src: palavraOculta1, alt: 'A carta do jogo na frente de quatro cartas de poder' },
      { src: palavraOculta2, alt: 'Partida com cinco jogadores e a palavra meio aberta na mesa' },
      { src: palavraOculta3, alt: 'Seis cartas de poder: Maldição, Escudo, Raio-X, Bloqueio, Captura e Tudo ou nada' },
    ],
    lettering: { font: "'Frank Ruhl Libre', Georgia, serif", weight: 700, scale: 0.86, caps: true },
    colors: { main: '#1E3A33', ink: '#F5EBD3', soft: '#C9D3C4', button: '#DDBB69', buttonInk: '#1B1A14' },
  },
  {
    slug: 'pedrito',
    name: 'Pedrito',
    url: 'https://pedrito.ribeirolabs.games/',
    tagline: 'Jogo de cartas de memória e blefe zero: vence quem tem menos pontos.',
    description: 'Decore suas cartas, livre-se dos pontos e chame Pedrito na hora certa. Cada um joga no seu celular: crie uma sala e convide pelo link ou QR code.',
    players: '2 a 5 jogadores',
    online: true,
    screen: 'Celular ou tablet',
    language: 'Português',
    steps: [
      { title: 'Decore suas cartas', text: 'Você vê só duas das suas quatro cartas, e por poucos segundos.' },
      { title: 'Livre-se dos pontos', text: 'Troque as cartas altas e descarte rápido quando tiver uma igual à da mesa.' },
      { title: 'Chame Pedrito', text: 'Acha que tem a menor soma? Chame e acabe a rodada. Se errar, leva 10 pontos a mais.' },
    ],
    icon: pedritoIcon,
    preview: pedritoPreview,
    cover: covers.pedrito,
    shots: [
      { src: pedrito1, alt: 'O nome Pedrito em dourado, com cartas voando em volta' },
      { src: pedrito2, alt: 'Três celulares com a partida: a sua vez, o descarte rápido e as cartas abertas no fim' },
      { src: pedrito3, alt: 'As cartas especiais: 7, 8, 9 e a dama de espadas, com o que cada uma faz' },
    ],
    lettering: { font: "'Rubik Variable', 'Arial Black', sans-serif", weight: 900, scale: 0.92 },
    colors: { main: '#B0122E', band: '#7A1528', ink: '#FFFFFF', soft: '#FFD3D3', button: '#FFD466', buttonInk: '#3A020B' },
  },
  {
    slug: 'comidinha',
    name: 'Comidinha',
    url: 'https://ribeirolabs.github.io/games-comidinha/',
    tagline: 'Um restaurante em miniatura para crianças que ainda não leem.',
    description: 'A chef anota o pedido na mesa, prepara a comida e entrega o prato. O cliente responde com um certinho ou um X. Não tem nada para ler.',
    players: '1 jogador',
    online: false,
    screen: 'Tablet ou celular',
    language: 'Sem texto',
    steps: [
      { title: 'Anote o pedido', text: 'O cliente mostra o que quer comer com desenhos.' },
      { title: 'Cozinhe', text: 'Corte, frite e monte o prato com o dedo.' },
      { title: 'Entregue', text: 'Se o prato estiver certo, o cliente come tudo.' },
    ],
    icon: comidinhaIcon,
    preview: comidinhaPreview,
    cover: covers.comidinha,
    shots: [
      { src: comidinha1, alt: 'A chef na porta do restaurante' },
      { src: comidinha2, alt: 'Hambúrguer na chapa e batata na fritadeira' },
      { src: comidinha3, alt: 'A chef rindo com um coração' },
    ],
    lettering: { font: "'Baloo 2', 'Trebuchet MS', sans-serif", weight: 800, scale: 1 },
    colors: { main: '#7C2B12', ink: '#FFEFE0', soft: '#F6CFB8', button: '#FFC58F', buttonInk: '#4A1808' },
  },
  {
    slug: 'pergunta-oculta',
    name: 'Pergunta Oculta',
    url: 'https://ribeirolabs.github.io/games-pergunta-oculta/',
    tagline: 'Descubra a resposta antes de ver a pergunta.',
    description: 'A pergunta começa escondida e aparece uma palavra por vez. Quanto menos palavras abertas, mais pontos vale o palpite.',
    players: '2 a 8 jogadores',
    online: false,
    screen: 'Computador ou TV',
    language: 'Português',
    steps: [
      { title: 'Escolha um número', text: 'Cada número esconde uma palavra da pergunta.' },
      { title: 'Dê seu palpite', text: 'Responda em voz alta antes do tempo acabar.' },
      { title: 'Acertou? Pontos', text: 'Se errar, a vez passa e as palavras ficam abertas.' },
    ],
    icon: perguntaOcultaIcon,
    preview: perguntaOcultaPreview,
    cover: covers['pergunta-oculta'],
    shots: [
      { src: perguntaOculta1, alt: 'O nome do jogo com cartas numeradas e quatro bichinhos' },
      { src: perguntaOculta2, alt: 'Partida com cinco das quinze palavras abertas e o tempo correndo' },
      { src: perguntaOculta3, alt: 'O pódio no fim do jogo, com o ursinho em primeiro lugar' },
    ],
    lettering: { font: "'Lilita One', 'Arial Black', sans-serif", weight: 400, scale: 1 },
    colors: { main: '#3D1F8C', ink: '#FFFFFF', soft: '#D9CEF7', button: '#FFC93C', buttonInk: '#24105A' },
  },
];

/** CSS variables that dress a section in the game's colors and lettering. */
export function gameStyle({ colors, lettering }: Game) {
  return {
    '--main': colors.main,
    '--band': colors.band ?? colors.main,
    '--ink': colors.ink,
    '--soft': colors.soft,
    '--button': colors.button,
    '--button-ink': colors.buttonInk,
    '--font': lettering.font,
    '--weight': lettering.weight,
    '--scale': lettering.scale,
  };
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const homePath = `${base}/`;
export const gamePath = (game: Game) => `${base}/${game.slug}/`;
