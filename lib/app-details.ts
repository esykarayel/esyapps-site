// Long-form content for the app pages: real screenshots plus the copy that
// explains them. Screenshots are captured from the apps themselves (store
// builds or their web builds); nothing in them is drawn for this site.

export type Shot = {
  src: string;
  w: number;
  h: number;
  alt: string;
  /** phone bezel (default), watch bezel, or a plain rounded card */
  frame?: "phone" | "watch" | "card";
  caption?: string;
  /** a short muted loop of the same picture, played while it is on screen */
  clip?: string;
};
export type Story = {
  kicker: string;
  title: string;
  text: string;
  bullets?: string[];
  note?: string;
  shots: Shot[];
  /** Facts set large beside the copy, for a feature with no screenshot yet. */
  figures?: [string, string][];
  tags?: string[];
};
export type Detail = {
  /** Screenshot shown in the hero phone. Apps without one keep the concept mockup. */
  hero?: Shot;
  banner?: Shot;
  /** Where the screenshots come from, shown under the tour. */
  credit?: string;
  stories: Story[];
  gallery?: Shot[];
  /** Ordered steps (AutoNarrate's pipeline). */
  pipeline?: { title: string; text: string }[];
  /** Real option lists from the product's own settings. */
  options?: { label: string; items: string[] }[];
  platforms?: [string, string][];
  faq?: [string, string][];
};

const s = (
  slug: string,
  name: string,
  w: number,
  h: number,
  alt: string,
  extra: Partial<Shot> = {},
): Shot => ({ src: `/apps/${slug}/${name}.webp`, w, h, alt, ...extra });

const hy = (name: string, alt: string, caption?: string) =>
  s("hyathlete", name, 660, 1434, alt, { caption });
const hyWatch = (name: string, alt: string, caption?: string) =>
  s("hyathlete", name, 410, 502, alt, { frame: "watch", caption });
const yu = (name: string, alt: string, caption?: string) =>
  s("yumika", name, 400, 867, alt, { caption });
const wk = (name: string, h: number, alt: string, caption?: string) =>
  s("winkway", name, 780, h, alt, { caption });
const qi = (name: string, alt: string, caption?: string) =>
  s("qilto", name, 780, 1300, alt, { caption });
const sg = (name: string, alt: string, caption?: string) =>
  s("signalseed", name, 780, 1760, alt, { caption });
const mv = (name: string, alt: string) =>
  s("marpesia", name, 720, 720, alt, { frame: "card", caption: alt });

/** A frame of the app's own movement video, with the clip that plays over it. */
const hyMove = (name: string, alt: string, caption: string) =>
  s("hyathlete", name, 540, 960, alt, {
    frame: "card",
    caption,
    clip: `/apps/hyathlete/${name}.mp4`,
  });

const hyShots = {
  today: hy(
    "today",
    "HyAthlete Today screen: the week strip, start a session, recovery score and race tools",
    "Today",
  ),
  week: hy(
    "haftam",
    "Plan: this week's sessions day by day, under the active 12-week plan",
    "My week",
  ),
  calendar: hy(
    "plan",
    "The calendar: the month's sessions and races, day by day",
    "Calendar",
  ),
  coach: hy(
    "coach",
    "Coach offering plan options: sessions a week, one recommended",
    "Coach",
  ),
  run: hy(
    "run",
    "Run detail with the GPS route, total time and heart rate",
    "Run detail",
  ),
  share: hy(
    "share",
    "Share card with the route, distance, time and pace",
    "Share card",
  ),
  nutrition: hy(
    "nutrition",
    "Nutrition today: calories, protein, carbs, fat and water",
    "Nutrition",
  ),
  strategy: hy(
    "strategy",
    "Race strategy with a target for each station and run",
    "Race strategy",
  ),
  recovery: hy(
    "recovery",
    "Recovery analysis: HRV, resting heart rate and sleep over 7 and 28 days",
    "Recovery analysis",
  ),
  watchReady: hyWatch(
    "watch-ready",
    "Apple Watch ready to start: run or walk, hybrid test, race timer, cycling",
    "Apple Watch",
  ),
  watchStation: hyWatch(
    "watch-station",
    "Apple Watch during a race simulation, with the live station split",
    "Live split",
  ),
};

const yuShots = {
  hob: yu(
    "hob",
    "Yumika Hobbies: this week's time, a 7-day streak and running projects",
    "Hobbies",
  ),
  su: yu("su", "Sudoku level with notes and a hint button", "Sudoku"),
  word: yu("word", "Words: find the hidden words in the grid", "Words"),
  pattern: yu(
    "pattern",
    "Pattern Fill: place knitted pieces to build the target pattern",
    "Pattern Fill",
  ),
  rule: yu(
    "rule",
    "Hidden Rule: green cards fit the rule, red cards do not",
    "Hidden Rule",
  ),
  league: yu(
    "league",
    "Weekly leaderboard with nicknames, points and tiers",
    "Weekly league",
  ),
  ch: yu(
    "ch",
    "A challenge: 7 hours in 7 days, with each participant's progress",
    "Challenges",
  ),
  dark: yu("dark", "Games screen in the dark theme", "Dark theme"),
};

const wkShots = {
  home: wk(
    "home",
    1280,
    "Winkway home screen: Bring your light home, with Levels, Leaderboard and My lights",
    "Home",
  ),
  swap: wk(
    "swap",
    1462,
    "Level 21, Little Universe: a swap chosen between two lights' upcoming arrows",
    "Choose a swap",
  ),
  mid: wk(
    "mid",
    1462,
    "Level 21 on turn 5 of 7, with two lights already in their homes",
    "Mid-level",
  ),
  l39: wk(
    "l39",
    1392,
    "Level 39 with two lights, walls and a four-turn route",
    "Level 39",
  ),
  win: wk(
    "win",
    1280,
    "Level complete: The lights are home, three stars and the next level",
    "Level complete",
  ),
  levels: wk(
    "levels",
    1280,
    "Planet trail: ten planets from Moon Shore to Dawn",
    "Planet trail",
  ),
};

const qiShots = {
  menu: qi(
    "menu",
    "QILTO level 37 ready to start: ring, target, two obstacles and an 18 second clock",
    "Ready",
  ),
  aim: qi(
    "aim",
    "QILTO in play: the first point is pinned and the line follows the moving dot",
    "Cast the line",
  ),
  won: qi(
    "won",
    "Level complete with three stars, time and points",
    "Level complete",
  ),
  map: qi(
    "map",
    "Choose a level: any unlocked level can be replayed",
    "Level map",
  ),
};

const sgShots = {
  start: sg(
    "start",
    "Signal Seed level 1: a light source, two flowers numbered 2 and 4, and one seed to place",
    "Level 1",
  ),
  route: sg(
    "route",
    "A direction seed placed so the light turns down toward the second flower",
    "Route ready",
  ),
  bloom: sg("bloom", "Both flowers bloomed on their beats", "Bloomed in time"),
  level2: sg(
    "level2",
    "Level 2 with two seeds, walls and flowers on beats 4 and 7",
    "Level 2",
  ),
  garden: sg(
    "garden",
    "Timing Garden: an advanced puzzle with three gates that hold the light",
    "Timing Garden",
  ),
};

export const details: Record<string, Detail> = {
  hyathlete: {
    hero: hyShots.today,
    banner: s(
      "hyathlete",
      "film",
      1280,
      720,
      "HyAthlete: Start a session screen with today's planned session and the free session types",
      { frame: "card" },
    ),
    credit: "Screens from the app, with example data.",
    stories: [
      {
        kicker: "Plan",
        title: "Your plan, built around your week.",
        text: "In My week you choose the days you train; two hard sessions never land back to back. The plan runs up to your race date and every session sits on a calendar you can rearrange.",
        bullets: [
          "A 4–16 week plan up to your race date",
          "A and B races: your goal race and the ones on the way",
          "Add your sessions to the phone calendar, and remove them again",
        ],
        shots: [hyShots.week, hyShots.calendar],
      },
      {
        kicker: "Coach",
        title: "A coach that knows your data.",
        text: "It knows today's plan, your logs and your race date, so its answers are about you. When it suggests a change to your plan, you decide.",
        bullets: [
          "The coach offers 2–3 plan options and you pick",
          "Changes come as a card: Apply or Cancel",
          "Changed your mind after applying? Undo",
        ],
        note: "The coach is an AI and can make mistakes. Training guidance, not medical advice.",
        shots: [hyShots.coach],
      },
      {
        kicker: "Movement library",
        title: "Every movement, shown properly.",
        text: "One library of 114 movements, from sled push and wall balls to lifts, drills and stretches. Tap “How to do it” in a plan step, the strength log, a workout or a guided session and the same movement opens: its video, the form cue, the muscles it works and the mistakes to avoid.",
        bullets: [
          "A looping video for each movement, with the working muscles lit",
          "A voice guide in five languages, played when you tap it",
          "Muscles worked, front and back, primary and secondary",
          "Common mistakes, each with what to do instead",
        ],
        note: "These are the app's own movement videos. Videos and voice guides are being added movement by movement; until one is there the app shows a figure instead.",
        shots: [
          hyMove(
            "move-sled-push",
            "Movement video: sled push, with glutes, quads and calves lit",
            "Sled push",
          ),
          hyMove(
            "move-wall-ball",
            "Movement video: wall ball, with quads, glutes and shoulders lit",
            "Wall ball",
          ),
          hyMove(
            "move-row-erg",
            "Movement video: rowing machine, with legs, glutes and shoulders lit",
            "Row",
          ),
        ],
      },
      {
        kicker: "Recipe library",
        title: "A week of meals from our own recipes.",
        text: "The meal plan draws on a library of 331 recipes from eleven regions of the world, each with ingredients, steps and nutrition values. Answer a few questions and it plans one or two weeks to your daily target, different on training days, rest days and in race week.",
        bullets: [
          "Choose meals, diet, cuisines and foods you don't eat; nine common allergens are never suggested once you mark them",
          "Swap any meal for another recipe that keeps the day on target",
          "Skip a meal, write your own or add one, and log it with “Eaten”",
          "A shopping list by aisle that you can share as text",
        ],
        note: "Nutrition data: USDA FoodData Central. Recipe pictures in the app show the suggested table and are made with AI. Free includes one meal plan; paid plans include more every month.",
        shots: [],
        figures: [
          ["331", "recipes"],
          ["11", "regions"],
          ["5", "languages"],
        ],
        tags: [
          "Turkish",
          "Mediterranean",
          "Middle East and North Africa",
          "Europe",
          "East Asia",
          "India and South Asia",
          "Southeast Asia",
          "Latin America",
          "North America",
          "Africa",
          "International",
        ],
      },
      {
        kicker: "Watch",
        title: "Record from your wrist.",
        text: "Run, walk or a hybrid race simulation: start it on Apple Watch, move through the stations with one tap and see your splits live.",
        bullets: [
          "Apple Watch app: route, heart rate and station times land on your phone",
          "A HyAthlete app for Garmin watches",
          "On Android, watch data comes in through Health Connect",
        ],
        shots: [hyShots.watchReady, hyShots.watchStation],
      },
      {
        kicker: "Runs",
        title: "Every run, with its route.",
        text: "The GPS route on the map, km splits and heart rate on one screen, from your watch or your phone. When you are done, pick Card, Sticker or Collage and add it to your Instagram Story with one tap.",
        shots: [hyShots.run, hyShots.share],
      },
      {
        kicker: "Nutrition",
        title: "Fuel that follows your training.",
        text: "Take a photo of your meal and get an estimate of calories and macros, then fix it and save it. Water, protein, carbs and fat sit next to the day's training.",
        bullets: [
          "Daily targets that differ on training and rest days",
          "A 7-day view",
        ],
        note: "Estimates, not prescriptions.",
        shots: [hyShots.nutrition],
      },
      {
        kicker: "Race analysis",
        title: "See your weak and strong stations.",
        text: "Your races and simulations are compared station by station, so you see where you lose time and where you are strong.",
        bullets: [
          "Race strategy: a target for every station and every 1 km run, from your own sessions (Ultra)",
          "Recovery analysis: HRV, resting heart rate and sleep against your own last 7 and 28 days (Ultra)",
        ],
        shots: [hyShots.strategy, hyShots.recovery],
      },
    ],
    gallery: [
      hyShots.today,
      hyShots.week,
      hyShots.calendar,
      hyShots.coach,
      hyShots.run,
      hyShots.share,
      hyShots.nutrition,
      hyShots.strategy,
      hyShots.recovery,
    ],
    platforms: [
      ["iPhone + Apple Watch", "Now on the App Store."],
      ["Android", "Now on Google Play."],
      ["Garmin", "The HyAthlete watch app for Garmin is ready."],
      [
        "COROS, Polar and other watches",
        "Workouts your watch app syncs to Apple Health or Health Connect come in as a summary. You can also import a FIT or TCX file exported from your watch.",
      ],
    ],
    faq: [
      [
        "What does it cost?",
        "The Free plan stays free. Plus, Pro and Ultra are subscriptions bought in the app through the App Store or Google Play. Plus starts with a 1-month free trial, Pro and Ultra with 7 days. Prices are shown in the app and on the stores, in your own country's currency.",
      ],
      [
        "What is in the Free plan?",
        "7 workouts a month (watch and Health imports count), nutrition logging on 7 days a month, 3 share cards a month, 5 coach messages a month and one plan written by the coach.",
      ],
      [
        "Which devices does it work on?",
        "iPhone and Apple Watch from the App Store, Android from Google Play, and a HyAthlete app for Garmin watches. Workouts from other watches come in through Apple Health, Health Connect or a FIT/TCX file.",
      ],
      [
        "Is this an official app of any race series?",
        "No. HyAthlete is an independent training app for hybrid fitness races. It is not affiliated with or endorsed by any race organiser.",
      ],
    ],
  },

  yumika: {
    hero: yuShots.hob,
    banner: s(
      "yumika",
      "hero",
      1280,
      720,
      "Yumika: hobby tracker and brain games, shown on three phones",
      { frame: "card" },
    ),
    credit: "Screens from the app, with example data.",
    stories: [
      {
        kicker: "Hobbies",
        title: "All your hobbies in one place.",
        text: "Yumika keeps track of the time you give to your hobbies. Run a timer, or add the time afterwards with one tap, and watch the week fill up.",
        bullets: [
          "12 hobby types: crochet, knitting, embroidery, sewing, jigsaw puzzles, painting, drawing, reading, music, gardening, baking and Other",
          "Each hobby has its own measure: rows, pages, pieces, finished works, or a unit you name yourself",
          "A weekly goal, streaks, milestones and statistics: time by weekday, a heatmap, each hobby's share",
          "A row counter with one big plus button, undo and a note field; rows and repeats are counted separately",
          "Save a jigsaw with its piece count, brand and a photo of the box; the photo stays on your phone",
          "Reminders at the times and days you pick, in your phone's calendar too if you like",
        ],
        shots: [yuShots.hob],
      },
      {
        kicker: "Together",
        title: "Share a hobby, or race to a goal.",
        text: "Share a hobby with family or friends: send the 6-character code and up to 5 people can join. Everyone logs their own time, and you all see who did how much.",
        bullets: [
          "Challenges like 7 hours in 7 days or 300 pages this month, or your own for 1 to 90 days",
          "Go alone or invite up to 20 people with a link or a code; race to the goal or reach one shared goal together",
          "The board shows nicknames only; hobby names, notes and photos stay private",
        ],
        shots: [yuShots.ch],
      },
      {
        kicker: "Five brain games",
        title: "A puzzle for the moments in between.",
        text: "Sudoku, Words, Spot the Stray, Pattern Fill and Hidden Rule, each in four tiers: Easy, Medium, Hard and Ultra. More than 8,000 levels, with up to three stars on each.",
        bullets: [
          "Sudoku: classic 9×9, with notes. A wrong digit is not written; you are told why",
          "Words: swipe across the grid to find the hidden words, in the language of your app",
          "Spot the Stray: pick out the pieces that are not in the target pattern",
        ],
        shots: [yuShots.su, yuShots.word],
      },
      {
        kicker: "Calm by design",
        title: "No countdown. Just the puzzle.",
        text: "The clock only counts up, your time only matters for league points, and you can hide it in Settings. You get three mistakes per level; Relaxed mode gives unlimited mistakes, with no clock and no league points.",
        bullets: [
          "Pattern Fill: place knitted pieces into the outline to build the target pattern",
          "Hidden Rule: green cards follow a rule, red ones do not. Find the rule, then pass the exam",
        ],
        shots: [yuShots.pattern, yuShots.rule],
      },
      {
        kicker: "Weekly league",
        title: "A fresh table every Monday.",
        text: "Each finished level scores by its tier, your stars and your time against the level's target time. Your 30 highest-scoring levels of the week count.",
        bullets: [
          "Only your nickname is shown, never your real name or e-mail; you can also hide yourself from the list",
          "Finish a week in the top three and you earn a badge",
        ],
        shots: [yuShots.league],
      },
    ],
    gallery: [
      yuShots.hob,
      yuShots.ch,
      yuShots.su,
      yuShots.word,
      yuShots.pattern,
      yuShots.rule,
      yuShots.league,
      yuShots.dark,
    ],
    faq: [
      [
        "Is Yumika free?",
        "Yumika shows ads and can be used at no charge: every Easy and Medium level, the first 5 levels of Hard and Ultra, 3 hobbies, 1 reminder, statistics for the last 4 weeks and 1 running challenge of your own at a time. Joining challenges is unlimited.",
      ],
      [
        "What does Yumika Pro add?",
        "No ads, every Hard and Ultra level, unlimited hints, hobbies, reminders and challenges, statistics for your whole history, and CSV export. There is also an Ad-free option that only removes the ads, a Week pass for 7 days, and hint packs.",
      ],
      [
        "Do I need an account?",
        "Yes. You can delete it at any time in your Profile. Yumika is for ages 13 and up.",
      ],
      [
        "Light or dark?",
        "Colourful, in light or dark: choose in Settings or follow your phone.",
      ],
    ],
  },

  winkway: {
    hero: wkShots.swap,
    credit: "Captured from the game itself, playing level 21.",
    stories: [
      {
        kicker: "The idea",
        title: "Bring every light home.",
        text: "Each light has its own row of upcoming arrows and its own home. Press Move together and every light takes its next step at once. On the last turn, every light must be in its matching home.",
        bullets: [
          "Outlines on the board show where each light will land next",
          "A dot in the row means that light waits a turn",
          "Walls, and later gates, shape the board",
        ],
        shots: [wkShots.mid],
      },
      {
        kicker: "One swap per turn",
        title: "One step, many possibilities.",
        text: "Before each move you may swap the upcoming arrows of one pair of lights. That single exchange redirects both of them, so the puzzle is choosing the right swap at the right turn.",
        bullets: [
          "Every level has a swap budget and a mastery target",
          "Finish on the mastery target for three stars",
          "Undo, Restart and Hint are always one tap away",
        ],
        shots: [wkShots.swap, wkShots.win],
      },
      {
        kicker: "Light Routes",
        title: "500 levels across ten planets.",
        text: "The journey starts on Moon Shore and travels through Silent Reef, Night Garden, Moon Gates, Shifting Light, Thresholds, Shared Keys, Between Two Gates and Distant Lights to Dawn.",
        bullets: [
          "A short tutorial starts with one light and one arrow",
          "Jump to any unlocked level from the level list",
          "Name and recolour your lights in My lights",
        ],
        shots: [wkShots.levels, wkShots.l39],
      },
      {
        kicker: "Yours alone",
        title: "No account. Progress stays on your device.",
        text: "Winkway requires no account. Your progress and settings stay on your device, and the game speaks English, Turkish, German, Spanish and French.",
        note: "Optional ads are provided by Google AdMob.",
        shots: [wkShots.home],
      },
    ],
    gallery: [
      wkShots.home,
      wkShots.swap,
      wkShots.mid,
      wkShots.l39,
      wkShots.win,
      wkShots.levels,
    ],
  },

  qilto: {
    hero: qiShots.aim,
    credit: "Captured from the game itself, playing level 37.",
    stories: [
      {
        kicker: "How it plays",
        title: "Two taps. One line.",
        text: "A dot travels around the ring. The first tap pins the point where it is; the second casts a line from that point to wherever the dot has moved. The line has to pass through the target.",
        bullets: [
          "Three tries per attempt; a miss costs one",
          "Not happy with your first point? Change it, up to three times",
          "From level 2 on there is a clock, and seconds left become points",
        ],
        shots: [qiShots.aim, qiShots.menu],
      },
      {
        kicker: "500 levels",
        title: "A ring that keeps changing.",
        text: "Obstacles appear, then start to move. Inner rings shorten the line, the target shrinks, pulses and swings, and later levels add a mirrored second target. Ten worlds, from First Contact to Final Orbit.",
        bullets: [
          "Up to three stars per level, plus your best time",
          "Replay any unlocked level from the level map",
          "Spend stars on line styles: Solid, Dashed, Dotted. No real-money purchases",
        ],
        shots: [qiShots.won, qiShots.map],
      },
    ],
  },

  signalseed: {
    hero: sgShots.route,
    credit: "Captured from the game itself.",
    stories: [
      {
        kicker: "How it plays",
        title: "Every flower has a beat.",
        text: "Light advances one tile each beat. Each flower carries a number: the beat on which the light has to arrive. Plant a limited number of direction seeds so the pulse reaches both flowers exactly on time.",
        bullets: [
          "Tap ringed soil to cycle a seed: up, right, down, left or empty",
          "A ringed bud can steer the light too",
          "Rehearse as often as you like, with Undo and Replay",
        ],
        shots: [sgShots.start, sgShots.route],
      },
      {
        kicker: "In time",
        title: "Send the pulse and watch it bloom.",
        text: "When the route is ready, send the pulse. The light traces your path beat by beat, and the garden blooms if both flowers are reached on their numbers. Then the next garden opens, with more seeds, walls and longer counts.",
        bullets: [
          "Your best level is kept on the device and the game resumes there",
          "Share a numbered puzzle with a friend",
        ],
        shots: [sgShots.bloom, sgShots.level2],
      },
      {
        kicker: "Timing Garden",
        title: "Three advanced puzzles with gates.",
        text: "In the Timing Garden, lettered gates can hold the light for a beat. Decide which gates to activate and where to turn, and the same route lands on a different count.",
        note: "English and Turkish. No accounts and no analytics in the current build.",
        shots: [sgShots.garden],
      },
    ],
    gallery: [
      sgShots.start,
      sgShots.route,
      sgShots.bloom,
      sgShots.level2,
      sgShots.garden,
    ],
  },

  marpesia: {
    credit:
      "Illustrations from Marpesia's own move library. App screenshots will follow at launch.",
    stories: [
      {
        kicker: "Movement",
        title: "Sessions, programs and a library of moves.",
        text: "Pick a ready workout and how long it lasts, or start a program and choose the weeks, days and time yourself. Every move in the library is shown with its muscles.",
        bullets: [
          "Ready sessions such as Start your day, Desk break, Period day relief and Back relief",
          "Programs such as Full body for beginners, Core and back health, Legs and glutes strength and Pilates (mat and ball)",
          "Build your own sessions, add program days to your calendar and get a reminder at session time",
          "With the pregnancy calendar on, moves lying on your back or front and sit-ups are left out of every session",
        ],
        shots: [
          mv("squat", "Squat"),
          mv("bridge", "Glute bridge"),
          mv("plank", "Plank"),
          mv("catcow", "Cat-cow"),
        ],
      },
      {
        kicker: "Move library",
        title: "Every move, with its muscles.",
        text: "Each move comes with a looping demonstration and a muscle map that marks the primary and secondary muscles, with no equipment, a band or a ball.",
        bullets: [
          "Meditations and a breathing circle for calm days",
          "Finished sessions can be saved to Apple Health or Health Connect",
        ],
        shots: [
          s(
            "marpesia",
            "muscles",
            470,
            440,
            "Muscle map: front and back of the body with the working muscles highlighted",
            { frame: "card", caption: "Muscle map" },
          ),
          mv("birddog", "Bird dog"),
          mv("ball-plank", "Ball plank"),
          mv("b-squat", "Band squat"),
        ],
      },
    ],
  },

  autonarrate: {
    stories: [],
    pipeline: [
      {
        title: "Topic",
        text: "Give AutoNarrate a topic or a character: a place, an idea, a story premise. Characters belong to a series, and a series can carry a brand brief that is applied to every script.",
      },
      {
        title: "Script",
        text: "AI writes the narration in your chosen tone, using only the characters you passed in. Or tick “use this text as-is” and your own script is narrated word for word.",
      },
      {
        title: "Scene art",
        text: "One illustration is generated for each beat of the story. Upload a reference image for a character and every scene is grounded on that look.",
      },
      {
        title: "Review",
        text: "You see the script and the scenes before anything is rendered. Any single scene can be regenerated with its own Update button; only then do you approve.",
      },
      {
        title: "Voice & captions",
        text: "The script becomes a voiceover in the narrator and tone you picked, and the words are grouped into short, timed caption chunks.",
      },
      {
        title: "Render",
        text: "The finished video is rendered in the background while the page waits for it, in 16:9, 9:16 or 1:1.",
      },
    ],
    options: [
      {
        label: "Formats",
        items: ["16:9 (YouTube)", "9:16 (TikTok/Reels)", "1:1 (Square)"],
      },
      { label: "Durations", items: ["1 min", "5 min", "10 min", "15 min"] },
      {
        label: "Narrator voices",
        items: [
          "Algieba — Smooth",
          "Gacrux — Mature",
          "Charon — Informative",
          "Puck — Upbeat",
          "Sulafat — Warm",
          "Laomedeia — Upbeat",
          "Achernar — Soft",
          "Kore — Firm",
          "Leda — Youthful",
        ],
      },
      {
        label: "Voice tones",
        items: [
          "Calm",
          "Dramatic",
          "Energetic",
          "Humorous",
          "Cheerful",
          "Inspirational",
          "Storytelling",
        ],
      },
      {
        label: "Visual styles",
        items: ["Realistic", "Cartoon", "Anime", "Watercolor", "3D"],
      },
      {
        label: "Subtitles",
        items: [
          "None",
          "Classic",
          "Bold",
          "Minimal",
          "TikTok Viral",
          "Documentary",
        ],
      },
      {
        label: "Background music",
        items: [
          "None",
          "Lo-Fi Chill",
          "Dramatic & Tension",
          "Energetic & Punchy",
          "Soft Piano",
          "Mythology & Epic",
          "Bedtime Lullaby",
          "Upbeat Kids Story",
        ],
      },
    ],
  },
};

export const detailFor = (slug: string): Detail | undefined => details[slug];
