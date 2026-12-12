// Share cards use the apps' own slogans independently of the homepage categories.
const slogans = {
  // Owner-provided English. marpesia/README.md:4 supplies Turkish only.
  marpesia: {
    en: "Your way, your rhythm",
    tr: "Senin yolun, senin ritmin.",
  },
  // hyathlete/src/i18n/translations.ts — onboarding.tagline
  hyathlete: {
    en: "Your hybrid race companion.",
    tr: "Hibrit yarış yol arkadaşın.",
    de: "Dein Begleiter für Hybridrennen.",
    fr: "Ton compagnon de course hybride.",
    es: "Tu compañero para carreras híbridas.",
  },
  // yumika/src/i18n/locales/{lang}.ts — auth.tagline
  yumika: {
    en: "Your hobbies and puzzles, in one place.",
    tr: "Hobilerin ve bulmacaların, tek yerde.",
    de: "Deine Hobbys und Rätsel, an einem Ort.",
    fr: "Tes loisirs et tes jeux de logique, au même endroit.",
    es: "Tus aficiones y juegos de lógica, en un solo lugar.",
  },
  // winkway/threadlight/dist/index.html:3 and languages.js:1
  winkway: {
    en: "ONE STEP, MANY POSSIBILITIES",
    tr: "BİR ADIM, BİNLERCE OLASILIK",
  },
  // qilto-ios-source/www/game.js:7-8 and site/index.html:3
  qilto: {
    en: "Two taps. One line.",
    tr: "İki dokunuş. Tek çizgi.",
  },
};

export function shareCopy(app, lang) {
  const translations = slogans[app.slug];
  const slogan = translations?.[lang] ?? translations?.en;
  const line = slogan ?? app.tagline[lang];
  // Keep existing image URLs when the rendered text hasn't changed.
  const version = ["marpesia", "hyathlete", "yumika", "winkway"].includes(
    app.slug,
  )
    ? "v2"
    : "v1";
  return {
    title: `${app.name} · ${slogan ?? app.category[lang]}`,
    line,
    image: `/apps/${app.slug}/og-${version}-${lang}.jpg`,
  };
}
