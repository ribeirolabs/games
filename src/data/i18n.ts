/** Portuguese lives at the root of the site and English under /en/. */
export const langs = ['pt', 'en'] as const;
export type Lang = (typeof langs)[number];

export const otherLang = (lang: Lang): Lang => (lang === 'pt' ? 'en' : 'pt');

/** For the `[...lang]` pages: the Portuguese addresses have no language in them. */
export const langParam = (lang: Lang) => (lang === 'pt' ? undefined : lang);

/** Texts of the site itself. Each game's texts are in games.ts. */
export const ui = {
  pt: {
    code: 'pt-BR',
    name: 'Português',
    short: 'PT',
    siteDescription: 'Jogos para jogar no navegador, sozinho ou com a família e os amigos.',
    sitePreviewAlt: 'Os jogos da ribeirolabs.games',
    play: 'Jogar',
    playGame: (name: string) => `Jogar ${name}`,
    details: 'Detalhes',
    detailsOf: (name: string) => `Detalhes de ${name}`,
    allGames: 'Todos os jogos',
    allGamesShort: 'Jogos',
    showImage: (alt: string) => `Ver imagem: ${alt}`,
    whoPlays: 'Quem joga',
    screen: 'Tela',
    language: 'Idioma',
    howToPlay: 'Como se joga',
    otherGames: 'Outros jogos',
    notFound: 'Página não encontrada',
    notFoundText: 'O endereço pode ter mudado ou sido digitado errado.',
    seeAllGames: 'Ver todos os jogos',
  },
  en: {
    code: 'en',
    name: 'English',
    short: 'EN',
    siteDescription: 'Games to play in your browser, alone or with family and friends.',
    sitePreviewAlt: 'The games on ribeirolabs.games',
    play: 'Play',
    playGame: (name: string) => `Play ${name}`,
    details: 'Details',
    detailsOf: (name: string) => `Details about ${name}`,
    allGames: 'All games',
    allGamesShort: 'Games',
    showImage: (alt: string) => `Show image: ${alt}`,
    whoPlays: 'Who plays',
    screen: 'Screen',
    language: 'Language',
    howToPlay: 'How to play',
    otherGames: 'Other games',
    notFound: 'Page not found',
    notFoundText: 'The address may have changed or been mistyped.',
    seeAllGames: 'See all games',
  },
} as const;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Address of a page in a language. `page` is what comes after it: '' for the home page, 'scoop/' for a game. */
export const pagePath = (lang: Lang, page = '') => `${base}/${lang === 'pt' ? '' : `${lang}/`}${page}`;
