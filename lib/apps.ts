import type { Language } from "@/lib/content";

export type Visual =
  | "film"
  | "pulse"
  | "cycle"
  | "yarn"
  | "weave"
  | "line"
  | "bloom"
  | "ring"
  | "crescent";

export type Feature = { icon: string; title: string; text: string };

export type App = {
  slug: string;
  name: string;
  status: "live" | "web" | "review" | "soon";
  category: Record<Language, string>;
  tagline: Record<Language, string>;
  headline: string;
  lead: string;
  visual: Visual;
  /** bg, surface, accent, accent2 */
  theme: [string, string, string, string];
  features: Feature[];
  stats: [string, string][];
  email: string;
  appStore?: string;
  googlePlay?: string;
  web?: string;
  /** Path on esyapps.com, or an absolute URL that /<slug>/privacy redirects to. */
  privacy?: string;
};

export const apps: App[] = [
  {
    slug: "autonarrate",
    name: "AutoNarrate",
    status: "web",
    category: {
      en: "AI video studio",
      tr: "AI video stüdyosu",
      de: "KI-Videostudio",
      fr: "Studio vidéo IA",
      es: "Estudio de vídeo IA",
    },
    tagline: {
      en: "From one idea to a narrated video.",
      tr: "Tek bir fikirden anlatımlı videoya.",
      de: "Von einer Idee zum vertonten Video.",
      fr: "D'une idée à une vidéo narrée.",
      es: "De una idea a un vídeo narrado.",
    },
    headline: "Script. Scenes. Voice. Captions.",
    lead: "AutoNarrate turns a character or topic prompt into a finished, narrated and captioned video, vertical or horizontal.",
    visual: "film",
    theme: ["#0e0816", "#1a1026", "#c084fc", "#ff7a3d"],
    features: [
      {
        icon: "spark",
        title: "Story in seconds",
        text: "AI writes the narration around your characters.",
      },
      {
        icon: "image",
        title: "Consistent characters",
        text: "Scene art that keeps the same faces.",
      },
      {
        icon: "wave",
        title: "9 voices × 7 tones",
        text: "Natural narration with word-timed captions.",
      },
      {
        icon: "globe",
        title: "7 languages",
        text: "Publish the same story worldwide.",
      },
    ],
    stats: [
      ["7", "languages"],
      ["5", "visual styles"],
      ["6", "caption styles"],
    ],
    email: "info@esyapps.com",
    web: "https://autonarrate.esyapps.com",
    privacy: "https://autonarrate.esyapps.com/privacy",
  },
  {
    slug: "hyathlete",
    name: "HyAthlete",
    status: "live",
    category: {
      en: "Hybrid race coach",
      tr: "Hibrit yarış koçu",
      de: "Coach für Hybrid-Rennen",
      fr: "Coach course hybride",
      es: "Entrenador carrera híbrida",
    },
    tagline: {
      en: "Train for running and strength, together.",
      tr: "Koşu ve kuvveti birlikte çalış.",
      de: "Laufen und Kraft, gemeinsam trainiert.",
      fr: "Course et force, entraînées ensemble.",
      es: "Carrera y fuerza, entrenadas juntas.",
    },
    headline: "Built for hybrid race day.",
    lead: "A training and recovery coach for athletes who run and lift, with plans that adapt to how your body actually responds.",
    visual: "pulse",
    theme: ["#06110e", "#0d1d18", "#c6ff3d", "#22d3ee"],
    features: [
      {
        icon: "bolt",
        title: "Hybrid plans",
        text: "Running and station work in one week.",
      },
      {
        icon: "heart",
        title: "Health sync",
        text: "Apple Health and Health Connect import.",
      },
      {
        icon: "spark",
        title: "AI coach",
        text: "Ask why, adjust, and keep going.",
      },
      {
        icon: "moon",
        title: "Recovery",
        text: "Readiness that shapes the next session.",
      },
    ],
    stats: [
      ["iOS", "App Store"],
      ["Android", "Google Play"],
      ["5", "languages"],
    ],
    email: "hyathlete@esyapps.com",
    appStore: "https://apps.apple.com/app/id6818499433",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.esyapps.hyathlete",
    web: "https://hyathlete.esyapps.com",
    privacy: "https://hyathlete.esyapps.com/app-privacy",
  },
  {
    slug: "marpesia",
    name: "Marpesia",
    status: "review",
    category: {
      en: "Women's strength",
      tr: "Kadınlar için kuvvet",
      de: "Krafttraining für Frauen",
      fr: "Force au féminin",
      es: "Fuerza para mujeres",
    },
    tagline: {
      en: "Strong in every phase.",
      tr: "Her evrede güçlü.",
      de: "Stark in jeder Phase.",
      fr: "Forte à chaque phase.",
      es: "Fuerte en cada fase.",
    },
    headline: "Strong in every phase.",
    lead: "Strength training that follows your cycle, with clear movement videos and a coach that plans around how you feel.",
    visual: "cycle",
    theme: ["#170a0c", "#24120f", "#ff6a2b", "#ffb38a"],
    features: [
      {
        icon: "cycle",
        title: "Cycle aware",
        text: "Four phases, four ways to train.",
      },
      {
        icon: "play",
        title: "Form videos",
        text: "Every move shown, step by step.",
      },
      {
        icon: "spark",
        title: "AI coach",
        text: "A plan that bends, not breaks.",
      },
      {
        icon: "wind",
        title: "Breath & mobility",
        text: "Calm days count too.",
      },
    ],
    stats: [
      ["4", "phases"],
      ["5", "languages"],
      ["iOS + Android", "soon"],
    ],
    email: "marpesia@esyapps.com",
    web: "https://marpesia.esyapps.com",
    privacy: "https://marpesia.esyapps.com/app-privacy",
  },
  {
    slug: "yumika",
    name: "Yumika",
    status: "live",
    category: {
      en: "Crafts & brain games",
      tr: "El işi ve akıl oyunları",
      de: "Handarbeit & Denkspiele",
      fr: "Loisirs créatifs & jeux",
      es: "Manualidades y juegos",
    },
    tagline: {
      en: "Your crafts and brain games, in one place.",
      tr: "El işlerin ve akıl oyunların, tek yerde.",
      de: "Handarbeit und Denkspiele an einem Ort.",
      fr: "Vos créations et jeux, au même endroit.",
      es: "Tus manualidades y juegos, en un lugar.",
    },
    headline: "Make. Solve. Repeat.",
    lead: "Track knitting, crochet and puzzle projects, then unwind with daily brain games and a weekly league.",
    visual: "yarn",
    theme: ["#140d1c", "#211630", "#ffb347", "#7dd3fc"],
    features: [
      {
        icon: "yarn",
        title: "Project tracker",
        text: "Knitting, crochet and puzzles together.",
      },
      {
        icon: "grid",
        title: "Daily puzzles",
        text: "Sudoku, words, patterns and more.",
      },
      {
        icon: "key",
        title: "Escape rooms",
        text: "A new room to crack every day.",
      },
      {
        icon: "trophy",
        title: "Leagues",
        text: "Climb the weekly table with friends.",
      },
    ],
    stats: [
      ["iOS", "App Store"],
      ["Daily", "new puzzles"],
      ["5", "languages"],
    ],
    email: "yumika@esyapps.com",
    appStore: "https://apps.apple.com/app/id6831029996",
    web: "https://yumika.esyapps.com",
    privacy: "https://yumika.esyapps.com/privacy",
  },
  {
    slug: "winkway",
    name: "Winkway",
    status: "live",
    category: {
      en: "Route puzzle",
      tr: "Rota bulmacası",
      de: "Routen-Rätsel",
      fr: "Puzzle de routes",
      es: "Puzle de rutas",
    },
    tagline: {
      en: "Weave every route without a tangle.",
      tr: "Her rotayı düğümsüz ör.",
      de: "Jede Route knotenfrei verweben.",
      fr: "Tissez chaque route sans nœud.",
      es: "Teje cada ruta sin enredos.",
    },
    headline: "500 routes. Zero tangles.",
    lead: "A calm, clever puzzle about weaving paths through gates. Offline, no account, one more level every time.",
    visual: "weave",
    theme: ["#05161a", "#0b2328", "#2ee6c5", "#ff9f6e"],
    features: [
      {
        icon: "grid",
        title: "500 levels",
        text: "Hand-tuned difficulty curve.",
      },
      {
        icon: "swap",
        title: "Swap & weave",
        text: "One move changes every path.",
      },
      {
        icon: "offline",
        title: "Fully offline",
        text: "Plays anywhere, no sign-in.",
      },
      { icon: "hand", title: "Tap to play", text: "Built for one hand." },
    ],
    stats: [
      ["500", "levels"],
      ["0", "accounts"],
      ["iOS", "App Store"],
    ],
    email: "winkway@esyapps.com",
    appStore: "https://apps.apple.com/app/id6842216036",
    privacy: "https://winkway.vercel.app/privacy-en",
  },
  {
    slug: "qilto",
    name: "QILTO",
    status: "soon",
    category: {
      en: "Line puzzle",
      tr: "Çizgi bulmacası",
      de: "Linien-Rätsel",
      fr: "Puzzle de lignes",
      es: "Puzle de líneas",
    },
    tagline: {
      en: "Two taps. One line.",
      tr: "İki dokunuş. Tek çizgi.",
      de: "Zwei Tipps. Eine Linie.",
      fr: "Deux touches. Une ligne.",
      es: "Dos toques. Una línea.",
    },
    headline: "Two taps. One line.",
    lead: "Connect the board with a single line. Beat the clock, collect stars and climb the Game Center leaderboard.",
    visual: "line",
    theme: ["#070d24", "#0e1736", "#5b8cff", "#ffd166"],
    features: [
      { icon: "hand", title: "Two-tap controls", text: "Start, finish, done." },
      { icon: "star", title: "Stars & times", text: "Chase your best run." },
      { icon: "trophy", title: "Game Center", text: "Global leaderboard." },
      {
        icon: "offline",
        title: "No account",
        text: "Progress stays on device.",
      },
    ],
    stats: [
      ["2", "taps"],
      ["1", "line"],
      ["iPhone + iPad", "soon"],
    ],
    email: "qilto@esyapps.com",
    privacy: "/qilto/privacy/",
  },
  {
    slug: "signalseed",
    name: "Signal Seed",
    status: "soon",
    category: {
      en: "Rhythm puzzle",
      tr: "Ritim bulmacası",
      de: "Rhythmus-Rätsel",
      fr: "Puzzle rythmique",
      es: "Puzle de ritmo",
    },
    tagline: {
      en: "Route a garden in time.",
      tr: "Bahçeye zamanında yol çiz.",
      de: "Lenke einen Garten im Takt.",
      fr: "Guidez un jardin en rythme.",
      es: "Guía un jardín a tiempo.",
    },
    headline: "Every flower has a beat.",
    lead: "Steer a pulse of light through the garden so each flower blooms exactly on its own beat. Ad-free.",
    visual: "bloom",
    theme: ["#06120c", "#0c1d14", "#7cf29c", "#ffd84d"],
    features: [
      {
        icon: "bolt",
        title: "Light pulse",
        text: "Bend it, time it, bloom it.",
      },
      {
        icon: "grid",
        title: "Generated levels",
        text: "Every board is solvable.",
      },
      { icon: "shield", title: "Ad-free", text: "No ads, no tracking." },
      { icon: "globe", title: "5 languages", text: "Ready worldwide." },
    ],
    stats: [
      ["0", "ads"],
      ["5", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
  },
  {
    slug: "annura",
    name: "Annura",
    status: "soon",
    category: {
      en: "Goals & habits",
      tr: "Hedef ve alışkanlık",
      de: "Ziele & Gewohnheiten",
      fr: "Objectifs & habitudes",
      es: "Metas y hábitos",
    },
    tagline: {
      en: "One year. Ring by ring.",
      tr: "Bir yıl. Halka halka.",
      de: "Ein Jahr. Ring für Ring.",
      fr: "Une année, anneau par anneau.",
      es: "Un año, anillo a anillo.",
    },
    headline: "Your year, ring by ring.",
    lead: "Set a few goals for the new year and grow them into daily habits. Private and offline.",
    visual: "ring",
    theme: ["#130d05", "#21170a", "#ffc24b", "#ff7a3d"],
    features: [
      {
        icon: "target",
        title: "Yearly goals",
        text: "Big goals, small steps.",
      },
      {
        icon: "check",
        title: "Daily habits",
        text: "One tap to keep the streak.",
      },
      { icon: "ring", title: "Year ring", text: "See the whole year grow." },
      { icon: "offline", title: "Private", text: "Stays on your phone." },
    ],
    stats: [
      ["365", "days"],
      ["1", "tap a day"],
      ["2027", "starts now"],
    ],
    email: "info@esyapps.com",
  },
  {
    slug: "hilalia",
    name: "Hilalia",
    status: "soon",
    category: {
      en: "Ramadan & prayer",
      tr: "Ramazan ve namaz",
      de: "Ramadan & Gebet",
      fr: "Ramadan & prière",
      es: "Ramadán y oración",
    },
    tagline: {
      en: "A quiet companion for Ramadan.",
      tr: "Ramazan için sakin bir yol arkadaşı.",
      de: "Ein ruhiger Begleiter im Ramadan.",
      fr: "Un compagnon serein pour le Ramadan.",
      es: "Un compañero sereno para Ramadán.",
    },
    headline: "A quiet companion for Ramadan.",
    lead: "Prayer times, suhoor and iftar countdowns in many languages, working fully offline.",
    visual: "crescent",
    theme: ["#04141a", "#082128", "#e9c46a", "#2a9d8f"],
    features: [
      { icon: "moon", title: "Prayer times", text: "Calculated on device." },
      {
        icon: "clock",
        title: "Iftar countdown",
        text: "Suhoor and iftar at a glance.",
      },
      {
        icon: "globe",
        title: "Many languages",
        text: "For Muslims everywhere.",
      },
      { icon: "offline", title: "Offline", text: "No account, no tracking." },
    ],
    stats: [
      ["Offline", "first"],
      ["Many", "languages"],
      ["2027", "Ramadan"],
    ],
    email: "info@esyapps.com",
  },
];

export const appSlugs = apps.map((a) => a.slug);
export const appBySlug = (slug: string) => apps.find((a) => a.slug === slug);
/** Where the site links for an app's privacy policy; external policies go through a /<slug>/privacy redirect (vercel.json). */
export const privacyHref = (app: App) =>
  !app.privacy
    ? null
    : app.privacy.startsWith("/")
      ? app.privacy
      : `/${app.slug}/privacy`;
export const themeVars = (app: App) =>
  ({
    "--bg": app.theme[0],
    "--surface": app.theme[1],
    "--a": app.theme[2],
    "--a2": app.theme[3],
  }) as Record<string, string>;
