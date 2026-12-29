import type { ImageMetadata } from 'astro';
import { covers, type Cover } from './covers';
import { pagePath, type Lang } from './i18n';
import comidinhaIcon from '../assets/jogos/comidinha/icone.png';
import comidinhaPreview from '../assets/jogos/comidinha/preview.webp';
import comidinhaPreviewEn from '../assets/jogos/comidinha/preview-en.webp';
import comidinha1 from '../assets/jogos/comidinha/1.webp';
import comidinha2 from '../assets/jogos/comidinha/2.webp';
import comidinha3 from '../assets/jogos/comidinha/3.webp';
import scoopIcon from '../assets/jogos/scoop/icone.png';
import scoopPreview from '../assets/jogos/scoop/preview.webp';
import scoopPreviewEn from '../assets/jogos/scoop/preview-en.webp';
import scoop1 from '../assets/jogos/scoop/1.webp';
import scoop2 from '../assets/jogos/scoop/2.webp';
import scoop3 from '../assets/jogos/scoop/3.webp';
import palavraOcultaIcon from '../assets/jogos/palavra-oculta/icone.png';
import palavraOcultaPreview from '../assets/jogos/palavra-oculta/preview.webp';
import palavraOcultaPreviewEn from '../assets/jogos/palavra-oculta/preview-en.webp';
import palavraOculta1 from '../assets/jogos/palavra-oculta/1.webp';
import palavraOculta2 from '../assets/jogos/palavra-oculta/2.webp';
import palavraOculta3 from '../assets/jogos/palavra-oculta/3.webp';
import pedritoIcon from '../assets/jogos/pedrito/icone.png';
import pedritoPreview from '../assets/jogos/pedrito/preview.webp';
import pedritoPreviewEn from '../assets/jogos/pedrito/preview-en.webp';
import pedrito1 from '../assets/jogos/pedrito/1.webp';
import pedrito2 from '../assets/jogos/pedrito/2.webp';
import pedrito3 from '../assets/jogos/pedrito/3.webp';
import pontinhosIcon from '../assets/jogos/pontinhos/icone.png';
import pontinhosPreview from '../assets/jogos/pontinhos/preview.webp';
import pontinhosPreviewEn from '../assets/jogos/pontinhos/preview-en.webp';
import pontinhos1 from '../assets/jogos/pontinhos/1.webp';
import pontinhos2 from '../assets/jogos/pontinhos/2.webp';
import pontinhos3 from '../assets/jogos/pontinhos/3.webp';
import perguntaOcultaIcon from '../assets/jogos/pergunta-oculta/icone.png';
import perguntaOcultaPreview from '../assets/jogos/pergunta-oculta/preview.webp';
import perguntaOcultaPreviewEn from '../assets/jogos/pergunta-oculta/preview-en.webp';
import perguntaOculta1 from '../assets/jogos/pergunta-oculta/1.webp';
import perguntaOculta2 from '../assets/jogos/pergunta-oculta/2.webp';
import perguntaOculta3 from '../assets/jogos/pergunta-oculta/3.webp';
import memoriaIcon from '../assets/jogos/memoria/icone.png';
import memoriaPreview from '../assets/jogos/memoria/preview.webp';
import memoryPreview from '../assets/jogos/memoria/preview-en.webp';
import memoria1 from '../assets/jogos/memoria/1.webp';
import memoria2 from '../assets/jogos/memoria/2.webp';
import memoria3 from '../assets/jogos/memoria/3.webp';
import memory1 from '../assets/jogos/memoria/1-en.webp';
import memory2 from '../assets/jogos/memoria/2-en.webp';
import memory3 from '../assets/jogos/memoria/3-en.webp';

/** What changes with the language of the site. */
interface GameText {
  tagline: string;
  description: string;
  players: string;
  screen: string;
  /** The language of the game itself. */
  language: string;
  steps: { title: string; text: string }[];
  /** What each of the `shots` shows. */
  alts: [string, string, string];
  /** Shown when someone shares the game's page. 1200 x 630, drawn by art/previews.mjs. */
  preview: ImageMetadata;
  /** Only for a game with another name or its own pictures in this language. */
  name?: string;
  cover?: Cover;
  shots?: GameBase['shots'];
}

interface GameBase {
  /** Address of the detail page: /scoop/ and /en/scoop/ */
  slug: string;
  name: string;
  /** Where the game itself lives. */
  url: string;
  /** Can be played over the internet, not only on the same screen. */
  online: boolean;
  icon: ImageMetadata;
  /** The tilted screen on the home page and the pieces in front of it. */
  cover: Cover;
  /** 16:10. The first opens the detail page, the second goes beside "Como se joga". */
  shots: [ImageMetadata, ImageMetadata, ImageMetadata];
  /** The game's own typeface. `scale` evens out fonts that look bigger or smaller. */
  lettering: { font: string; weight: number; scale: number; caps?: boolean };
  /** The home page mixes `main` half and half with the page background. `band` replaces it on the detail page, for a `main` too vivid to fill it. */
  colors: { main: string; band?: string; ink: string; soft: string; button: string; buttonInk: string };
}

/** A game with its texts in one language. */
export type Game = GameText & GameBase & { lang: Lang };

/** In the order shown on the home page. */
const games: (GameBase & Record<Lang, GameText>)[] = [
  {
    slug: 'scoop',
    name: 'Scoop',
    url: 'https://scoop.ribeirolabs.games/',
    online: true,
    icon: scoopIcon,
    cover: covers.scoop,
    shots: [scoop1, scoop2, scoop3],
    lettering: { font: "'Jacquard 24', 'Old English Text MT', serif", weight: 400, scale: 1.3 },
    colors: { main: '#6A1F3C', ink: '#FBEFD9', soft: '#EBCFD0', button: '#F5B83D', buttonInk: '#1B1020' },
    pt: {
      tagline: 'Treze cartas, três linhas e noventa segundos.',
      description: 'Pôquer chinês fechado para jogar online com até três amigos. Todo mundo arruma as cartas ao mesmo tempo. Dá para jogar sozinho, sem relógio.',
      players: '1 a 4 jogadores',
      screen: 'Celular ou computador',
      language: 'Inglês',
      steps: [
        { title: 'Receba as cartas', text: 'São 15 na mão, e 13 vão para a mesa.' },
        { title: 'Monte três linhas', text: 'Cada linha precisa ser pelo menos tão forte quanto a de cima.' },
        { title: 'Compare', text: 'Ganhar as três linhas de alguém é um scoop.' },
      ],
      alts: [
        'Três amigos em volta da mesa de cartas',
        'A mesa com as três linhas sendo montadas',
        'A tela que aparece quando alguém faz um scoop',
      ],
      preview: scoopPreview,
    },
    en: {
      tagline: 'Thirteen cards, three rows, ninety seconds.',
      description: 'Classic Chinese poker to play online with up to three friends. Everyone arranges their cards at the same time. You can also play alone, with no clock.',
      players: '1 to 4 players',
      screen: 'Phone or computer',
      language: 'English',
      steps: [
        { title: 'Get your cards', text: 'You are dealt 15, and 13 go on the table.' },
        { title: 'Build three rows', text: 'Each row has to be at least as strong as the one above it.' },
        { title: 'Compare', text: 'Beating all three of someone’s rows is a scoop.' },
      ],
      alts: [
        'Three friends around the card table',
        'The table with the three rows being built',
        'The screen that appears when someone scoops',
      ],
      preview: scoopPreviewEn,
    },
  },
  {
    slug: 'pontinhos',
    name: 'Pontinhos',
    url: 'https://ribeirolabs.github.io/games-pontinhos/',
    online: true,
    icon: pontinhosIcon,
    cover: covers.pontinhos,
    shots: [pontinhos1, pontinhos2, pontinhos3],
    lettering: { font: "'Lexend', 'Trebuchet MS', sans-serif", weight: 700, scale: 0.92 },
    colors: { main: '#22368F', ink: '#F2F4FF', soft: '#CDD6FF', button: '#FF9F57', buttonInk: '#2A1404' },
    pt: {
      tagline: 'O jogo do caderno, agora com dado.',
      description: 'Para dois, no mesmo aparelho ou online, cada um no seu. O dado diz quantas linhas você desenha, e quem fecha um quadrado fica com ele. Nunca dá empate.',
      players: '2 jogadores',
      screen: 'Celular ou tablet',
      language: 'Português',
      steps: [
        { title: 'Desenhe sua inicial', text: 'Ela aparece em cada quadrado que você fechar.' },
        { title: 'Jogue o dado', text: 'O número é a quantidade de linhas da sua vez.' },
        { title: 'Feche quadrados', text: 'Quem tiver mais quadrados no fim ganha.' },
      ],
      alts: [
        'Tabuleiro com linhas azuis e laranjas',
        'Os dois jogadores desenham suas iniciais',
        'Tela de início do Jogo dos Pontinhos',
      ],
      preview: pontinhosPreview,
    },
    en: {
      tagline: 'Dots and boxes, now with a die.',
      description: 'For two people, sharing one device or online on their own. The die says how many lines you draw, and whoever closes a box keeps it. It never ends in a tie.',
      players: '2 players',
      screen: 'Phone or tablet',
      language: 'Portuguese',
      steps: [
        { title: 'Draw your initial', text: 'It shows up in every box you close.' },
        { title: 'Roll the die', text: 'The number is how many lines you draw this turn.' },
        { title: 'Close boxes', text: 'Whoever has the most boxes at the end wins.' },
      ],
      alts: [
        'Board with blue and orange lines',
        'The two players draw their initials',
        'Start screen of the game',
      ],
      preview: pontinhosPreviewEn,
    },
  },
  {
    slug: 'palavra-oculta',
    name: 'Palavra Oculta',
    url: 'https://ribeirolabs.github.io/games-palavra-oculta/',
    online: false,
    icon: palavraOcultaIcon,
    cover: covers['palavra-oculta'],
    shots: [palavraOculta1, palavraOculta2, palavraOculta3],
    lettering: { font: "'Frank Ruhl Libre', Georgia, serif", weight: 700, scale: 0.86, caps: true },
    colors: { main: '#1E3A33', ink: '#F5EBD3', soft: '#C9D3C4', button: '#DDBB69', buttonInk: '#1B1A14' },
    pt: {
      tagline: 'Jogo da forca com cartas de poder.',
      description: 'Peça letras, chute a palavra para ganhar mais pontos e use cartas para bloquear, roubar e se defender. Para jogar em volta da TV.',
      players: '2 a 8 jogadores',
      screen: 'Computador ou TV',
      language: 'Português',
      steps: [
        { title: 'Peça uma letra', text: 'Cada letra certa vale pontos e mantém a sua vez.' },
        { title: 'Use suas cartas', text: 'Bloqueie, roube cartas ou guarde uma defesa.' },
        { title: 'Chute a palavra', text: 'Quanto antes acertar, mais pontos ela vale.' },
      ],
      alts: [
        'A carta do jogo na frente de quatro cartas de poder',
        'Partida com cinco jogadores e a palavra meio aberta na mesa',
        'Seis cartas de poder: Maldição, Escudo, Raio-X, Bloqueio, Captura e Tudo ou nada',
      ],
      preview: palavraOcultaPreview,
    },
    en: {
      tagline: 'Hangman with power cards.',
      description: 'Ask for letters, guess the word early for more points, and use cards to block, steal and defend yourself. Made to play around the TV.',
      players: '2 to 8 players',
      screen: 'Computer or TV',
      language: 'Portuguese',
      steps: [
        { title: 'Ask for a letter', text: 'Every right letter scores points and keeps your turn going.' },
        { title: 'Use your cards', text: 'Block someone, steal cards or save a defense for later.' },
        { title: 'Guess the word', text: 'The sooner you get it, the more points it’s worth.' },
      ],
      alts: [
        'The game’s card in front of four power cards',
        'A game with five players and the word half revealed on the table',
        'Six power cards: Curse, Shield, X-ray, Block, Capture and All or nothing',
      ],
      preview: palavraOcultaPreviewEn,
    },
  },
  {
    slug: 'pedrito',
    name: 'Pedrito',
    url: 'https://pedrito.ribeirolabs.games/',
    online: true,
    icon: pedritoIcon,
    cover: covers.pedrito,
    shots: [pedrito1, pedrito2, pedrito3],
    lettering: { font: "'Rubik Variable', 'Arial Black', sans-serif", weight: 900, scale: 0.92 },
    colors: { main: '#B0122E', band: '#7A1528', ink: '#FFFFFF', soft: '#FFD3D3', button: '#FFD466', buttonInk: '#3A020B' },
    pt: {
      tagline: 'Jogo de cartas de memória e blefe zero: vence quem tem menos pontos.',
      description: 'Decore suas cartas, livre-se dos pontos e chame Pedrito na hora certa. Cada um joga no seu celular: crie uma sala e convide pelo link ou QR code.',
      players: '2 a 5 jogadores',
      screen: 'Celular ou tablet',
      language: 'Português',
      steps: [
        { title: 'Decore suas cartas', text: 'Você vê só duas das suas quatro cartas, e por poucos segundos.' },
        { title: 'Livre-se dos pontos', text: 'Troque as cartas altas e descarte rápido quando tiver uma igual à da mesa.' },
        { title: 'Chame Pedrito', text: 'Acha que tem a menor soma? Chame e acabe a rodada. Se errar, leva 10 pontos a mais.' },
      ],
      alts: [
        'O nome Pedrito em dourado, com cartas voando em volta',
        'Três celulares com a partida: a sua vez, o descarte rápido e as cartas abertas no fim',
        'As cartas especiais: 7, 8, 9 e a dama de espadas, com o que cada uma faz',
      ],
      preview: pedritoPreview,
    },
    en: {
      tagline: 'A card game of memory and zero bluffing: the lowest score wins.',
      description: 'Memorize your cards, get rid of your points and call Pedrito at the right time. Everyone plays on their own phone: create a room and invite friends with a link or QR code.',
      players: '2 to 5 players',
      screen: 'Phone or tablet',
      language: 'Portuguese',
      steps: [
        { title: 'Memorize your cards', text: 'You see only two of your four cards, and just for a few seconds.' },
        { title: 'Get rid of points', text: 'Swap out high cards, and discard fast when you have a match for the one on the table.' },
        { title: 'Call Pedrito', text: 'Think you have the lowest total? Call it and end the round. If you’re wrong, you take 10 extra points.' },
      ],
      alts: [
        'The name Pedrito in gold, with cards flying around it',
        'Three phones showing the game: your turn, the quick discard and the cards revealed at the end',
        'The special cards: 7, 8, 9 and the queen of spades, with what each one does',
      ],
      preview: pedritoPreviewEn,
    },
  },
  {
    slug: 'memoria',
    name: 'Memória',
    url: 'https://memory.ribeirolabs.games/',
    online: true,
    icon: memoriaIcon,
    cover: covers.memoria,
    shots: [memoria1, memoria2, memoria3],
    lettering: { font: "'Inter', 'Arial Black', sans-serif", weight: 900, scale: 0.84 },
    colors: { main: '#128A43', band: '#0F6B35', ink: '#FFFFFF', soft: '#D3F8E0', button: '#FACC15', buttonInk: '#111111' },
    pt: {
      tagline: 'Ache os pares antes de todo mundo.',
      description: 'Vire duas cartas por vez e lembre onde cada uma está. Jogue sozinho, passando o aparelho ou online com até três amigos, por pontos ou contra o relógio.',
      players: '1 a 4 jogadores',
      screen: 'Celular, tablet ou computador',
      language: 'Português e inglês',
      steps: [
        { title: 'Escolha o tema', text: 'Ele decide as figuras e quantos pares há na mesa.' },
        { title: 'Vire duas cartas', text: 'Se forem iguais, o par é seu e você joga de novo.' },
        { title: 'Guarde na memória', text: 'Se forem diferentes, elas viram de volta e a vez passa.' },
      ],
      alts: [
        'O nome do jogo com cartas de bichos em volta',
        'Partida com três jogadores e seis pares achados',
        'Três celulares: a escolha do tema, a partida e o resultado',
      ],
      preview: memoriaPreview,
    },
    en: {
      name: 'Memory',
      cover: covers.memory,
      shots: [memory1, memory2, memory3],
      tagline: 'Find the pairs before everyone else.',
      description: 'Turn two cards at a time and remember where each one is. Play alone, passing the device around or online with up to three friends, for points or against the clock.',
      players: '1 to 4 players',
      screen: 'Phone, tablet or computer',
      language: 'Portuguese and English',
      steps: [
        { title: 'Pick a theme', text: 'It decides the pictures and how many pairs are on the table.' },
        { title: 'Turn two cards', text: 'If they match, the pair is yours and you go again.' },
        { title: 'Remember them', text: 'If they don’t, they turn back and the turn passes.' },
      ],
      alts: [
        'The game’s name with animal cards around it',
        'A game with three players and six pairs found',
        'Three phones: choosing a theme, the game and the result',
      ],
      preview: memoryPreview,
    },
  },
  {
    slug: 'comidinha',
    name: 'Comidinha',
    url: 'https://ribeirolabs.github.io/games-comidinha/',
    online: false,
    icon: comidinhaIcon,
    cover: covers.comidinha,
    shots: [comidinha1, comidinha2, comidinha3],
    lettering: { font: "'Baloo 2', 'Trebuchet MS', sans-serif", weight: 800, scale: 1 },
    colors: { main: '#7C2B12', ink: '#FFEFE0', soft: '#F6CFB8', button: '#FFC58F', buttonInk: '#4A1808' },
    pt: {
      tagline: 'Um restaurante em miniatura para crianças que ainda não leem.',
      description: 'A chef anota o pedido na mesa, prepara a comida e entrega o prato. O cliente responde com um certinho ou um X. Não tem nada para ler.',
      players: '1 jogador',
      screen: 'Tablet ou celular',
      language: 'Sem texto',
      steps: [
        { title: 'Anote o pedido', text: 'O cliente mostra o que quer comer com desenhos.' },
        { title: 'Cozinhe', text: 'Corte, frite e monte o prato com o dedo.' },
        { title: 'Entregue', text: 'Se o prato estiver certo, o cliente come tudo.' },
      ],
      alts: [
        'A chef na porta do restaurante',
        'Hambúrguer na chapa e batata na fritadeira',
        'A chef rindo com um coração',
      ],
      preview: comidinhaPreview,
    },
    en: {
      tagline: 'A tiny restaurant for kids who can’t read yet.',
      description: 'The chef takes the order at the table, makes the food and serves the plate. The customer answers with a check mark or an X. There is nothing to read.',
      players: '1 player',
      screen: 'Tablet or phone',
      language: 'No text',
      steps: [
        { title: 'Take the order', text: 'The customer uses pictures to show what they want to eat.' },
        { title: 'Cook', text: 'Chop, fry and put the plate together with your finger.' },
        { title: 'Serve', text: 'If the plate is right, the customer eats it all up.' },
      ],
      alts: [
        'The chef at the restaurant door',
        'A burger on the grill and fries in the fryer',
        'The chef laughing, with a heart',
      ],
      preview: comidinhaPreviewEn,
    },
  },
  {
    slug: 'pergunta-oculta',
    name: 'Pergunta Oculta',
    url: 'https://ribeirolabs.github.io/games-pergunta-oculta/',
    online: false,
    icon: perguntaOcultaIcon,
    cover: covers['pergunta-oculta'],
    shots: [perguntaOculta1, perguntaOculta2, perguntaOculta3],
    lettering: { font: "'Lilita One', 'Arial Black', sans-serif", weight: 400, scale: 1 },
    colors: { main: '#3D1F8C', ink: '#FFFFFF', soft: '#D9CEF7', button: '#FFC93C', buttonInk: '#24105A' },
    pt: {
      tagline: 'Descubra a resposta antes de ver a pergunta.',
      description: 'A pergunta começa escondida e aparece uma palavra por vez. Quanto menos palavras abertas, mais pontos vale o palpite.',
      players: '2 a 8 jogadores',
      screen: 'Computador ou TV',
      language: 'Português',
      steps: [
        { title: 'Escolha um número', text: 'Cada número esconde uma palavra da pergunta.' },
        { title: 'Dê seu palpite', text: 'Responda em voz alta antes do tempo acabar.' },
        { title: 'Acertou? Pontos', text: 'Se errar, a vez passa e as palavras ficam abertas.' },
      ],
      alts: [
        'O nome do jogo com cartas numeradas e quatro bichinhos',
        'Partida com cinco das quinze palavras abertas e o tempo correndo',
        'O pódio no fim do jogo, com o ursinho em primeiro lugar',
      ],
      preview: perguntaOcultaPreview,
    },
    en: {
      tagline: 'Work out the answer before you see the question.',
      description: 'The question starts hidden and appears one word at a time. The fewer words showing, the more points a guess is worth.',
      players: '2 to 8 players',
      screen: 'Computer or TV',
      language: 'Portuguese',
      steps: [
        { title: 'Pick a number', text: 'Each number hides a word of the question.' },
        { title: 'Make your guess', text: 'Answer out loud before time runs out.' },
        { title: 'Got it? Points', text: 'If you miss, the turn passes and the words stay open.' },
      ],
      alts: [
        'The game’s name with numbered cards and four little animals',
        'A game with five of the fifteen words open and the clock running',
        'The podium at the end of the game, with the bear in first place',
      ],
      preview: perguntaOcultaPreviewEn,
    },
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

export const gamesIn = (lang: Lang): Game[] => games.map(({ pt, en, ...game }) => ({ ...game, ...{ pt, en }[lang], lang }));

export const gamePath = (game: Game) => pagePath(game.lang, `${game.slug}/`);
