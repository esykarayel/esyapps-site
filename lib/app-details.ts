// Long-form content for the app pages: real screenshots plus the copy that
// explains them. Screenshots are captured from the apps themselves (store
// builds or their web builds); nothing in them is drawn for this site.

import renders from "./device-renders.json";

export type Pose = "hero" | "a" | "b";
const sizes = renders as unknown as Record<
  string,
  Partial<Record<Pose, [number, number]>>
>;
/** A 3D render of a phone made by scripts/device-renders.mjs: file and size. */
export function deviceRender(key: string, pose: Pose) {
  const size = sizes[key]?.[pose];
  if (!size)
    throw new Error(
      `No "${pose}" render of ${key}: add it to scripts/device-renders.mjs and run it`,
    );
  const [slug, name] = key.split("/");
  return {
    src: `/apps/${slug}/device-${name}-${pose}.webp`,
    src2x: `/apps/${slug}/device-${name}-${pose}@2x.webp`,
    w: size[0],
    h: size[1],
  };
}
export const hasDeviceRender = (key: string, pose: Pose) =>
  Boolean(sizes[key]?.[pose]);

export type Shot = {
  src: string;
  /** the same picture at twice the size, for dense screens */
  src2x?: string;
  w: number;
  h: number;
  alt: string;
  /** a rendered 3D phone (default), a watch bezel, or a plain rounded card */
  frame?: "phone" | "watch" | "card";
  /** phones: "<slug>/<name>", the key of the renders of this screen in every pose */
  device?: string;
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
  /** The app's intro film, one cut per language, shown in place of the banner still. */
  film?: { dir: string; label: string };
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

/** A screenshot shown on a rendered phone (see scripts/device-renders.mjs). */
const phone =
  (slug: string) =>
  (name: string, alt: string, caption?: string): Shot => ({
    ...deviceRender(`${slug}/${name}`, "a"),
    alt,
    caption,
    device: `${slug}/${name}`,
  });
const hy = phone("hyathlete");
const hyWatch = (name: string, alt: string, caption?: string) =>
  s("hyathlete", name, 410, 502, alt, { frame: "watch", caption });
const yu = phone("yumika");
const wk = phone("winkway");
const qi = phone("qilto");
const sg = phone("signalseed");
/** The start frame of a move in Marpesia's library, with the app's own loop over it. */
const mv = (name: string, alt: string) =>
  s("marpesia", name, 720, 720, alt, {
    frame: "card",
    caption: alt,
    clip: `/apps/marpesia/${name}.mp4`,
  });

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
    "Winkway home screen: Bring your light home, with Levels, Leaderboard and My lights",
    "Home",
  ),
  swap: wk(
    "swap",
    "Level 21, Little Universe: a swap chosen between two lights' upcoming arrows",
    "Choose a swap",
  ),
  mid: wk(
    "mid",
    "Level 21 on turn 5 of 7, with two lights already in their homes",
    "Mid-level",
  ),
  l39: wk(
    "l39",
    "Level 39 with two lights, walls and a four-turn route",
    "Level 39",
  ),
  win: wk(
    "win",
    "Level complete: The lights are home, three stars and the next level",
    "Level complete",
  ),
  levels: wk(
    "levels",
    "Planet trail: ten planets from Moon Shore to Dawn",
    "Planet trail",
  ),
};

const qiShots = {
  ready: qi(
    "ready",
    "QILTO level 1: the first point is pinned and a Tap now! prompt marks the moment for the second tap",
    "Tap now",
  ),
  aim: qi(
    "hero",
    "QILTO level 13 in play: the line runs from the pinned point through the target, with one of two hits made",
    "Cast the line",
  ),
  won: qi(
    "won",
    "Level complete with three stars, time and points",
    "Level complete",
  ),
  stars: qi(
    "stars",
    "Stars: the total score, stars to spend and the Solid, Dashed and Dotted line styles",
    "Line styles",
  ),
};

const sgShots = {
  start: sg(
    "guided",
    "Signal Seed level 1: a light source, two flowers numbered 2 and 4, and the first tile to tap",
    "Level 1",
  ),
  route: sg(
    "route",
    "Level 24 with three of four seeds placed and the route nearly ready",
    "Plant the route",
  ),
  bloom: sg("bloom", "Both flowers bloomed on their beats", "Bloomed in time"),
  garden: sg(
    "garden",
    "Timing Garden: an advanced puzzle with three gates that hold the light",
    "Timing Garden",
  ),
};

const game = (slug: string, shots: [string, string, string][]): Detail => {
  const all = shots.map(([name, alt, caption]) =>
    phone(slug)(name, alt, caption),
  );
  return {
    hero: all[0],
    credit: "Captured from the game itself.",
    stories: [],
    gallery: all,
  };
};

/** The movement clips, shown in the movement story and in the gallery. */
const hyMoves = [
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
];

export const details: Record<string, Detail> = {
  hyathlete: {
    hero: hyShots.today,
    film: { dir: "/apps/hyathlete/film", label: "HyAthlete intro film" },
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
        shots: hyMoves,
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
      ...hyMoves,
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
        "The Free plan stays free. Plus, Pro and Ultra are subscriptions bought in the app through the App Store or Google Play. Before you confirm, the store shows the free trial you are eligible for and the date of the first charge. Prices are shown in the app and on the stores, in your own country's currency.",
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
        note: "When your privacy choices allow ads, the game requests a Google AdMob banner on launch. Rewarded videos for hints or extra tries are optional.",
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
    credit: "Captured from the game itself.",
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
        shots: [qiShots.aim, qiShots.ready],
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
        shots: [qiShots.won, qiShots.stars],
      },
    ],
    gallery: [qiShots.ready, qiShots.aim, qiShots.won, qiShots.stars],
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
        shots: [sgShots.bloom],
      },
      {
        kicker: "Timing Garden",
        title: "Three advanced puzzles with gates.",
        text: "In the Timing Garden, lettered gates can hold the light for a beat. Decide which gates to activate and where to turn, and the same route lands on a different count.",
        note: "English and Turkish. No accounts and no analytics in the current build.",
        shots: [sgShots.garden],
      },
    ],
    gallery: [sgShots.start, sgShots.route, sgShots.bloom, sgShots.garden],
  },

  foldbloom: game("foldbloom", [
    [
      "fold",
      "Fold Bloom pattern 18 of 30: petals on the paper, the sample pattern and four fold directions, two folds left",
      "Fold",
    ],
    ["first", "Pattern 1 of 30 before the first fold", "Pattern 1"],
    ["bloom", "The paper matches the sample: In bloom!", "In bloom"],
    [
      "workshop",
      "Crease workshop: choose one of three creases, then the fold direction",
      "Crease workshop",
    ],
  ]),

  hushloop: game("hushloop", [
    [
      "play",
      "Hush Loop round 42 of 120: tapping the remembered beats, shifted one slot to the right",
      "Your turn",
    ],
    ["lesson", "Round 1: a one-beat practice loop", "One-beat practice"],
    ["listen", "Watch: one slot of the loop lights up", "Watch"],
    [
      "result",
      "Loop report: four of four beats hit, no extra taps and the points earned",
      "Loop report",
    ],
  ]),

  inkrelay: game("inkrelay", [
    [
      "trail",
      "Ink Relay letter 34 of 120: an ink trail across the desk with a stamp, a coral gate and the envelope",
      "Ink trail",
    ],
    ["lesson", "Practice desk: an ink well changes the nib colour", "Practice"],
    [
      "sealed",
      "Letter delivered: three of three stamps collected and the points earned",
      "Delivered",
    ],
  ]),

  nestledger: game("nestledger", [
    [
      "weigh",
      "Nest Ledger level 31: the first branch is balanced at 11 g and the second is waiting for its birds",
      "Weigh",
    ],
    [
      "guided",
      "Level 1: two branches, four birds and a hint to tap the outlined bird",
      "Level 1",
    ],
    ["balanced", "Both branches balanced on 11 g: Flock home!", "Flock home"],
  ]),

  marpesia: {
    credit:
      "Loops from Marpesia's own move library, as they play in the app. App screenshots will follow at launch.",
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
