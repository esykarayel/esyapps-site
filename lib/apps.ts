import type { Language } from "@/lib/content";

export type Feature = { icon: string; title: string; text: string };

export type App = {
  slug: string;
  name: string;
  status: "live" | "web" | "review" | "soon";
  category: Record<Language, string>;
  tagline: Record<Language, string>;
  headline: string;
  lead: string;
  /** bg, surface, accent, accent2 */
  theme: [string, string, string, string];
  features: Feature[];
  stats: [string, string][];
  email: string;
  appStore?: string;
  googlePlay?: string;
  web?: string;
  /** Languages the app page can switch to besides English; texts in public/apps/<slug>/l10n/<lang>.json. */
  languages?: ("tr" | "de" | "fr" | "es")[];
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
    lead: "AutoNarrate turns a character or topic prompt into a finished, narrated and captioned video. You approve the script and the scenes before anything is rendered.",
    theme: ["#0b0c0f", "#17191e", "#c5ccd8", "#f2f5fa"],
    features: [
      {
        icon: "spark",
        title: "Script from a prompt",
        text: "AI writes the narration around the characters you pass in, in the tone you choose. Or paste your own text and have it narrated word for word.",
      },
      {
        icon: "image",
        title: "Consistent characters",
        text: "Upload a reference image for a character and every scene illustration is grounded on that look.",
      },
      {
        icon: "check",
        title: "Approve before render",
        text: "Review the script and the scenes first. Any single scene can be regenerated with its own Update button.",
      },
      {
        icon: "wave",
        title: "9 voices × 7 tones",
        text: "Nine narrator voices and seven tones, from Calm to Storytelling. Tap play to preview a voice.",
      },
      {
        icon: "grid",
        title: "Timed captions",
        text: "Words are grouped into short caption chunks with start and end times, in Classic, Bold, Minimal, TikTok Viral or Documentary style.",
      },
      {
        icon: "play",
        title: "Three formats",
        text: "Choose landscape, portrait or square video. Guest videos are one minute long. Signed-in creators can set a duration from 1 to 15 minutes.",
      },
      {
        icon: "ring",
        title: "Series & brand brief",
        text: "Group videos into a series with its own characters and a brand brief that is applied to every script.",
      },
      {
        icon: "globe",
        title: "7 languages",
        text: "Choose English, Turkish, German, French, Spanish, Italian or Portuguese for the script, narration and captions.",
      },
    ],
    stats: [
      ["9", "narrator voices"],
      ["5", "visual styles"],
      ["3", "formats"],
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
    lead: "A plan built around your week and your race date, a coach that knows your data, and your watch recording every run and every station.",
    theme: ["#080907", "#14160e", "#d6f31f", "#d9dde0"],
    features: [
      {
        icon: "wave",
        title: "Swim log",
        text: "Log a pool or open-water swim with its distance, time and pace.",
      },
      {
        icon: "bolt",
        title: "Stations & strength",
        text: "Log sled, row, carries, wall balls and lifts properly, not as “other workout”.",
      },
      {
        icon: "play",
        title: "Movement library",
        text: "114 movements, each with its video, form cue, the muscles it works and the common mistakes. Open it with “How to do it” wherever a movement is named.",
      },
      {
        icon: "grid",
        title: "Recipe library & meal plan",
        text: "331 recipes from eleven regions. A one or two week meal plan matched to your daily target, with swaps and a shopping list.",
      },
      {
        icon: "check",
        title: "A weekly review",
        text: "At the end of each week: sessions done and missed against your plan, training load against the week before, sleep and recovery. (Ultra)",
      },
      {
        icon: "moon",
        title: "Missed-session reminder",
        text: "If a planned session isn't logged, a notification at 08:00 the next morning offers to rearrange your week with the coach. Switch it off in Profile.",
      },
      {
        icon: "heart",
        title: "Health sync",
        text: "Apple Health and Health Connect: your workouts, sleep and resting heart rate come in automatically, with your permission.",
      },
      {
        icon: "clock",
        title: "Timer on your lock screen",
        text: "Your run or race timer stays on the lock screen: pause, resume or move to the next station without unlocking, or ask Siri for the next station.",
      },
      {
        icon: "image",
        title: "Bring your own plan",
        text: "Already have a plan from a coach? Import it from a PDF or a photo and the app turns it into sessions.",
      },
    ],
    stats: [
      ["iOS", "App Store"],
      ["Android", "Google Play"],
      ["5", "languages"],
    ],
    languages: ["tr", "de", "fr", "es"],
    email: "hyathlete@esyapps.com",
    appStore: "https://apps.apple.com/app/id6818499433",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.esyapps.hyathlete",
    privacy: "https://hyathlete.esyapps.com/app-privacy",
  },
  {
    slug: "marpesia",
    name: "Marpesia",
    status: "live",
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
    lead: "A cycle calendar with a movement library beside it: ready sessions, multi-week programs, meditations, a weekly meal plan and health guides, in five languages.",
    theme: ["#170a0c", "#24120f", "#f26a21", "#ffcfae"],
    features: [
      {
        icon: "cycle",
        title: "Cycle calendar",
        text: "Log your period days, see your cycle day and the next expected period, and optionally an estimated fertile window.",
      },
      {
        icon: "grid",
        title: "Understand my cycles",
        text: "Once you have logged at least two cycles, the symptoms you record are summarised into patterns across your cycle.",
      },
      {
        icon: "play",
        title: "Movement",
        text: "Ready sessions, programs you schedule yourself and a library of moves, each shown with the muscles it works.",
      },
      {
        icon: "wind",
        title: "Breath & meditation",
        text: "Meditations and a breathing circle sit next to the workouts, for the calm days.",
      },
      {
        icon: "heart",
        title: "Health sync",
        text: "Period days sync with Apple Health or Health Connect; workouts, sleep and steps are only read on your phone.",
      },
      {
        icon: "check",
        title: "Meal plan",
        text: "A weekly meal plan with a shopping list, and swaps when you would rather cook something else.",
      },
      {
        icon: "clock",
        title: "Medicines & reminders",
        text: "Medicine reminders with stock, your own reminders, and a monthly breast check guide.",
      },
      {
        icon: "shield",
        title: "Summary for your doctor",
        text: "Share a summary of your records for the last months. Records are entered by you; it is not a medical assessment.",
      },
    ],
    stats: [
      ["86", "moves"],
      ["5", "languages"],
      ["iOS", "App Store"],
    ],
    languages: ["tr", "de", "fr", "es"],
    email: "marpesia@esyapps.com",
    appStore: "https://apps.apple.com/app/id6830210664",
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
    lead: "Yumika keeps track of the time you give to your hobbies, and has brain games ready for the moments in between.",
    theme: ["#0c1428", "#17223d", "#f8705f", "#35c4b3"],
    features: [
      {
        icon: "grid",
        title: "Hobby calendar",
        text: "See planned and logged sessions by day, and find your hobby reminders in one list.",
      },
      {
        icon: "yarn",
        title: "Hobby tracker",
        text: "12 hobby types, from crochet and knitting to reading and gardening, each with its own measure: rows, pages, pieces or a unit you name.",
      },
      {
        icon: "clock",
        title: "Timer & row counter",
        text: "Follow a running hobby timer on your iPhone Lock Screen. The row counter tracks rows and repeats, with undo and notes.",
      },
      {
        icon: "heart",
        title: "Together",
        text: "Share a hobby with up to 5 people using a 6-character code, and see who did how much.",
      },
      {
        icon: "grid",
        title: "Five brain games",
        text: "Sudoku, Words, Spot the Stray, Pattern Fill and Hidden Rule, in four tiers with more than 8,000 levels.",
      },
      {
        icon: "target",
        title: "Challenges",
        text: "Set a goal like 7 hours in 7 days, go alone or invite up to 20 people, and race or reach it together.",
      },
      {
        icon: "trophy",
        title: "Weekly league",
        text: "Your 30 highest-scoring levels of the week count; the league restarts every Monday and the top three earn a badge.",
      },
      {
        icon: "moon",
        title: "Light or dark",
        text: "Colourful in both themes: choose in Settings or follow your phone.",
      },
    ],
    stats: [
      ["8,000+", "levels"],
      ["12", "hobby types"],
      ["5", "brain games"],
    ],
    languages: ["tr", "de", "fr", "es"],
    email: "yumika@esyapps.com",
    appStore: "https://apps.apple.com/app/id6831029996",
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
    headline: "500 routes. One swap at a time.",
    lead: "A calm puzzle about bringing little lights home. Swap one pair of upcoming arrows per turn, move everyone together, and land every light on its own doorstep.",
    theme: ["#071221", "#0f1f38", "#a3bcff", "#ffb08a"],
    features: [
      {
        icon: "swap",
        title: "Echo Bridge",
        text: "Guide the blue light across two stars, then follow its trail home with the orange light.",
      },
      {
        icon: "grid",
        title: "500 levels",
        text: "Light Routes runs across ten planets, from Moon Shore to Dawn.",
      },
      {
        icon: "swap",
        title: "One swap per turn",
        text: "Exchange the upcoming arrows of one pair of lights, then move everyone together.",
      },
      {
        icon: "star",
        title: "Mastery targets",
        text: "Every level has a swap budget; finish on the mastery target for three stars.",
      },
      {
        icon: "offline",
        title: "No account",
        text: "Level progress is saved on your device. On iOS, Game Center handles the leaderboard.",
      },
      {
        icon: "hand",
        title: "Undo, restart, hint",
        text: "Rehearse freely: every move can be taken back and a hint is one tap away.",
      },
      {
        icon: "globe",
        title: "5 languages",
        text: "English, Turkish, German, Spanish and French.",
      },
    ],
    stats: [
      ["500", "levels"],
      ["10", "planets"],
      ["iOS", "App Store"],
    ],
    email: "winkway@esyapps.com",
    appStore: "https://apps.apple.com/app/id6842216036",
    privacy: "https://winkway.vercel.app/privacy-en",
  },
  {
    slug: "qilto",
    name: "QILTO",
    status: "live",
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
    lead: "Pin a point on the ring, then cast one line through the target. Beat the clock, collect stars and climb the Game Center leaderboard.",
    theme: ["#0a1128", "#111c3c", "#8fc0f5", "#dbe9ff"],
    features: [
      {
        icon: "hand",
        title: "Two-tap controls",
        text: "The first tap pins a point, the second casts the line.",
      },
      {
        icon: "grid",
        title: "500 levels",
        text: "Ten worlds of 50 levels, from First Contact to Final Orbit.",
      },
      {
        icon: "star",
        title: "Stars & times",
        text: "Up to three stars per level, plus your best time.",
      },
      {
        icon: "trophy",
        title: "Game Center",
        text: "Your score counts toward the leaderboard.",
      },
      {
        icon: "target",
        title: "Moving obstacles",
        text: "Obstacles drift, targets pulse and swing, and later levels mirror a second target.",
      },
      {
        icon: "ring",
        title: "Line styles",
        text: "Spend stars on Solid, Dashed or Dotted lines. No real-money purchases.",
      },
      {
        icon: "globe",
        title: "5 languages",
        text: "English, Turkish, German, Spanish and French.",
      },
    ],
    stats: [
      ["2", "taps"],
      ["500", "levels"],
      ["iPhone + iPad", "App Store"],
    ],
    email: "qilto@esyapps.com",
    appStore: "https://apps.apple.com/app/id6842522823",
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
    lead: "Steer a pulse of light through a night garden so each flower blooms exactly on its own beat.",
    theme: ["#0b1610", "#15251b", "#a8f58a", "#d2ffb8"],
    features: [
      {
        icon: "bolt",
        title: "Light pulse",
        text: "Light advances one tile each beat. Bend it with direction seeds.",
      },
      {
        icon: "clock",
        title: "Numbered beats",
        text: "Each flower shows the beat on which the light must arrive.",
      },
      {
        icon: "check",
        title: "Free rehearsal",
        text: "Rehearse as often as you like, with Undo and Replay.",
      },
      {
        icon: "target",
        title: "Timing Garden",
        text: "Use gates to hold the light for a beat.",
      },
      {
        icon: "heart",
        title: "Share a puzzle",
        text: "Send a numbered puzzle to a friend.",
      },
      {
        icon: "offline",
        title: "Offline play",
        text: "Play without an account or an internet connection.",
      },
      {
        icon: "globe",
        title: "19 languages",
        text: "Languages include Turkish, Japanese, Arabic and Brazilian Portuguese.",
      },
    ],
    stats: [
      ["1", "tile per beat"],
      ["19", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
    privacy: "/signalseed/privacy/",
  },
  {
    slug: "foldbloom",
    name: "Fold Bloom",
    status: "soon",
    category: {
      en: "Folding puzzle",
      tr: "Katlama bulmacası",
      de: "Falt-Rätsel",
      fr: "Puzzle de pliage",
      es: "Puzle de plegado",
    },
    tagline: {
      en: "Fold the paper into flower.",
      tr: "Kâğıdı katla, çiçeği aç.",
      de: "Falte das Papier zur Blüte.",
      fr: "Pliez le papier en fleur.",
      es: "Dobla el papel hasta la flor.",
    },
    headline: "Fold. Cancel. Bloom.",
    lead: "Fold the paper in four directions until it matches the sample. Petals that land on each other cancel, so every fold changes the pattern.",
    theme: ["#1c0f18", "#2c1826", "#f6a15f", "#ffb3d6"],
    features: [
      {
        icon: "grid",
        title: "Classic patterns",
        text: "Learn how petals mirror and cancel. Each puzzle has a checked minimum fold count.",
      },
      {
        icon: "swap",
        title: "Choose the crease",
        text: "In the workshop you pick the fold line as well as the direction.",
      },
      {
        icon: "star",
        title: "Fewest folds",
        text: "Every pattern records your best fold count.",
      },
      {
        icon: "hand",
        title: "Undo freely",
        text: "Take back any fold and try another order.",
      },
      {
        icon: "offline",
        title: "Offline",
        text: "No account required. Playable offline. Ads and content updates use an internet connection.",
      },
      {
        icon: "globe",
        title: "19 languages",
        text: "Languages include Turkish, Japanese, Arabic and Brazilian Portuguese.",
      },
    ],
    stats: [
      ["4", "fold directions"],
      ["19", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
    privacy: "/foldbloom/privacy/",
  },
  {
    slug: "hushloop",
    name: "Hush Loop",
    status: "soon",
    category: {
      en: "Rhythm memory",
      tr: "Ritim hafızası",
      de: "Rhythmus-Gedächtnis",
      fr: "Mémoire du rythme",
      es: "Memoria del ritmo",
    },
    tagline: {
      en: "Catch the silent beat.",
      tr: "Sessiz ritmi yakala.",
      de: "Fang den stillen Takt.",
      fr: "Attrapez le temps silencieux.",
      es: "Atrapa el pulso silencioso.",
    },
    headline: "Watch it. Remember it. Play it back.",
    lead: "A row of slots lights up in rhythm. When the cursor comes round again, tap the same beats from memory, then shift the loop or play it backwards.",
    theme: ["#140e1f", "#211832", "#c4a9ff", "#e2d6ff"],
    features: [
      {
        icon: "play",
        title: "Rhythm loops",
        text: "Start with eight hand-scored loops, then replay patterns up to twelve slots long.",
      },
      {
        icon: "clock",
        title: "Timing score",
        text: "Hits close to the beat score higher.",
      },
      {
        icon: "swap",
        title: "Shift and reverse",
        text: "Later loops ask you to move the rhythm one slot or play it backwards.",
      },
      {
        icon: "hand",
        title: "Slow practice",
        text: "Replay a tough loop at a gentler speed without losing score.",
      },
      {
        icon: "offline",
        title: "Silent or with tones",
        text: "Play without sound or switch on soft synthesized tones.",
      },
      {
        icon: "offline",
        title: "Offline play",
        text: "Play without an account or an internet connection.",
      },
      {
        icon: "globe",
        title: "19 languages",
        text: "Languages include Turkish, Japanese, Arabic and Brazilian Portuguese.",
      },
    ],
    stats: [
      ["12", "slots at most"],
      ["19", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
    privacy: "/hushloop/privacy/",
  },
  {
    slug: "inkrelay",
    name: "Ink Relay",
    status: "soon",
    category: {
      en: "Path puzzle",
      tr: "Yol bulmacası",
      de: "Wege-Rätsel",
      fr: "Puzzle de chemin",
      es: "Puzle de caminos",
    },
    tagline: {
      en: "One pen. No crossed lines.",
      tr: "Tek kalem, kesişmeyen çizgi.",
      de: "Ein Stift. Keine Kreuzungen.",
      fr: "Une plume. Aucun croisement.",
      es: "Una pluma. Sin cruces.",
    },
    headline: "Collect every stamp. Seal the letter.",
    lead: "Draw one unbroken ink trail across the desk: pick up every stamp, switch nib colour at ink wells, pass only through matching gates and finish at the envelope.",
    theme: ["#1b0f19", "#2a1a28", "#ffc0d2", "#ffe0e8"],
    features: [
      {
        icon: "grid",
        title: "Practice desks",
        text: "From 3x3 practice desks up to 7x7, every board proven solvable.",
      },
      {
        icon: "key",
        title: "Coloured gates",
        text: "Coral and black gates open only for the matching nib.",
      },
      {
        icon: "hand",
        title: "Back to the fork",
        text: "Hit a dead end? Jump back to your last real choice.",
      },
      {
        icon: "star",
        title: "Clean delivery",
        text: "Fewer steps and undos earn more points.",
      },
      {
        icon: "offline",
        title: "Offline",
        text: "No account required. Playable offline. Ads and content updates use an internet connection.",
      },
      {
        icon: "globe",
        title: "19 languages",
        text: "Languages include Turkish, Japanese, Arabic and Brazilian Portuguese.",
      },
    ],
    stats: [
      ["7×7", "largest desk"],
      ["19", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
    privacy: "/inkrelay/privacy/",
  },
  {
    slug: "nestledger",
    name: "Nest Ledger",
    status: "soon",
    category: {
      en: "Balance puzzle",
      tr: "Denge bulmacası",
      de: "Gleichgewichts-Rätsel",
      fr: "Puzzle d'équilibre",
      es: "Puzle de equilibrio",
    },
    tagline: {
      en: "Balance the flock.",
      tr: "Sürüyü dengele.",
      de: "Bring den Schwarm ins Gleichgewicht.",
      fr: "Équilibrez la volée.",
      es: "Equilibra la bandada.",
    },
    headline: "Every bird needs a seat.",
    lead: "Seat each bird in a nest with a matching feather mark and land both branches exactly on their target weights.",
    theme: ["#15130c", "#231f14", "#eccb78", "#fbe6ad"],
    features: [
      {
        icon: "target",
        title: "Exact weights",
        text: "Both branches must hit their target, not just come close.",
      },
      {
        icon: "check",
        title: "Feather marks",
        text: "Nests take only matching birds; diamond nests take any.",
      },
      {
        icon: "cycle",
        title: "Endless levels",
        text: "Seeded levels grow from four to six birds with heavier flocks.",
      },
      {
        icon: "hand",
        title: "Undo freely",
        text: "Tap a seated bird to lift it off again.",
      },
      {
        icon: "offline",
        title: "Offline",
        text: "No account required. Playable offline. Ads and content updates use an internet connection.",
      },
      {
        icon: "globe",
        title: "19 languages",
        text: "Languages include Turkish, Japanese, Arabic and Brazilian Portuguese.",
      },
    ],
    stats: [
      ["∞", "levels"],
      ["19", "languages"],
      ["iOS", "soon"],
    ],
    email: "info@esyapps.com",
    privacy: "/nestledger/privacy/",
  },
  {
    slug: "annura",
    name: "Annura",
    status: "live",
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
    lead: "Track weekly habits and yearly goals offline, without an account. Set a target, log your progress and watch the ring for each goal fill.",
    theme: ["#130d05", "#21170a", "#ffc24b", "#ff7a3d"],
    features: [
      {
        icon: "check",
        title: "Habits",
        text: "Done or not, on the weekdays you schedule, with current and best streaks.",
      },
      {
        icon: "target",
        title: "Yearly counts",
        text: "A number to reach by December, such as 24 books or 500 km. Each entry adds to the total.",
      },
      {
        icon: "grid",
        title: "Milestones",
        text: "Break an annual goal into 12 monthly milestones.",
      },
      {
        icon: "ring",
        title: "Year ring",
        text: "See the whole year fill in, and whether each goal is ahead, on track or behind.",
      },
      {
        icon: "moon",
        title: "Monthly review",
        text: "Close each month with a mood and a short note.",
      },
      {
        icon: "key",
        title: "Letter to your future self",
        text: "Write a letter now and open it at year end.",
      },
      {
        icon: "grid",
        title: "40 goal templates",
        text: "Choose a template for a weekly habit or a goal you can count.",
      },
      {
        icon: "image",
        title: "Vision boards",
        text: "Arrange your photos as a lock screen wallpaper. You can save one board with an Annura mark for free. Pro adds unlimited boards and print-quality exports without the mark.",
      },
      {
        icon: "globe",
        title: "5 languages",
        text: "English, Turkish, German, French and Spanish.",
      },
    ],
    stats: [
      ["365", "days"],
      ["3", "kinds of goal"],
      ["5", "languages"],
    ],
    email: "info@esyapps.com",
    appStore: "https://apps.apple.com/app/id6844064171",
    privacy: "/annura/privacy/",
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
    lead: "See prayer times for your location, follow the Hijri calendar and read the Quran offline throughout the year.",
    theme: ["#04141a", "#082128", "#e9c46a", "#2a9d8f"],
    features: [
      {
        icon: "moon",
        title: "Prayer times",
        text: "Prayer times are calculated on your phone. Set reminders for prayers, suhoor and iftar.",
      },
      {
        icon: "clock",
        title: "Ramadan",
        text: "Follow the suhoor and iftar countdowns and record your fasting days.",
      },
      {
        icon: "globe",
        title: "Quran reader",
        text: "Read the Arabic text with translations of its meanings in nine languages. The Malay interface uses the Indonesian translation.",
      },
      {
        icon: "grid",
        title: "Widgets",
        text: "On iOS, see the next prayer and its countdown on the Home or Lock Screen. The Android home screen widget shows today’s prayer times for your city.",
      },
      {
        icon: "target",
        title: "Qibla compass",
        text: "Find the direction of the Qibla from your location.",
      },
      {
        icon: "check",
        title: "Qada tracker",
        text: "Estimate missed prayers and fasts, then record them as you make them up.",
      },
      {
        icon: "ring",
        title: "Tasbih counter",
        text: "Count in rounds of 33, 99 or 100.",
      },
    ],
    stats: [
      ["11", "interface languages"],
      ["9", "Quran translation languages"],
      ["30", "days in the reading plan"],
    ],
    email: "info@esyapps.com",
    privacy: "/hilalia/privacy/",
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
/** The app's own icon (or a placeholder until it has one), 384px square. */
export const iconFor = (app: App) => `/apps/${app.slug}/icon.webp`;
export const themeVars = (app: App) =>
  ({
    "--bg": app.theme[0],
    "--surface": app.theme[1],
    "--a": app.theme[2],
    "--a2": app.theme[3],
  }) as Record<string, string>;
