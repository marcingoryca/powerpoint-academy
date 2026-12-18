/* ============================================================
   SLIDE — dane platformy (PowerPoint) / platform data (PowerPoint)
   Każdy tekst jest parą { pl, en }. / Every string is a { pl, en } pair.
   ============================================================ */
window.SLIDE_DATA = {
  paths: [
    {
      id: "core",
      label: { pl: "Ścieżka 01", en: "Path 01" },
      title: { pl: "PowerPoint — od podstaw", en: "PowerPoint — foundations" },
      accent: "amber",
      description: {
        pl: "Od pierwszego uruchomienia programu do własnego szablonu: interfejs, slajdy, typografia, kształty, obrazy, wzorzec slajdów, wykresy i tabele. Każdą lekcję ćwiczysz w prawdziwym PowerPointie.",
        en: "From the first launch to your own template: interface, slides, typography, shapes, images, Slide Master, charts and tables. You practise every lesson in real PowerPoint."
      },
      courses: ["fundamenty", "typografia", "obiekty", "mistrz", "dane"]
    },
    {
      id: "ninja",
      label: { pl: "Ścieżka 02", en: "Path 02" },
      title: { pl: "PowerPoint — poziom ninja", en: "PowerPoint — ninja level" },
      accent: "red",
      description: {
        pl: "Media, animacje i Morph, pokaz na żywo, współpraca, dostępność, automatyzacja i własny system pracy. Materiał dla osób, które chcą tworzyć prezentacje szybciej, pewniej i z większym wpływem.",
        en: "Media, animations and Morph, live presenting, collaboration, accessibility, automation and your own workflow. For people who want to build presentations faster, more confidently and with more impact."
      },
      courses: ["media", "animacje", "pokaz", "wspolpraca", "automatyzacja"]
    }
  ],
  courses: [],
  achievements: [
    { id: "first-step", title: { pl: "Pierwszy krok", en: "First step" }, desc: { pl: "Ukończ swoją pierwszą lekcję.", en: "Complete your first lesson." }, icon: "spark" },
    { id: "warm-up", title: { pl: "Rozgrzewka", en: "Warm-up" }, desc: { pl: "Ukończ 5 lekcji.", en: "Complete 5 lessons." }, icon: "zap" },
    { id: "half-way", title: { pl: "Połowa drogi", en: "Halfway" }, desc: { pl: "Ukończ 20 lekcji.", en: "Complete 20 lessons." }, icon: "target" },
    { id: "course-clear", title: { pl: "Zaliczone", en: "Course clear" }, desc: { pl: "Ukończ cały dowolny kurs.", en: "Complete any full course." }, icon: "award" },
    { id: "two-courses", title: { pl: "Kolekcjoner", en: "Collector" }, desc: { pl: "Ukończ dwa kursy.", en: "Complete two courses." }, icon: "grid" },
    { id: "slides", title: { pl: "Architekt slajdów", en: "Slide architect" }, desc: { pl: "Ukończ kurs slajdów mistrzowskich i szablonów.", en: "Finish the Slide Master and templates course." }, icon: "layers" },
    { id: "story", title: { pl: "Opowiadacz", en: "Storyteller" }, desc: { pl: "Ukończ kurs animacji i przejść.", en: "Finish the animations and transitions course." }, icon: "wand" },
    { id: "showtime", title: { pl: "Na scenie", en: "Showtime" }, desc: { pl: "Ukończ kurs prezentacji na żywo.", en: "Finish the live presenting course." }, icon: "presentation" },
    { id: "ninja", title: { pl: "Ninja", en: "Ninja" }, desc: { pl: "Ukończ kurs automatyzacji i projektu ninja.", en: "Finish the automation and ninja project course." }, icon: "trophy" },
    { id: "notes", title: { pl: "Notatnik", en: "Notebook" }, desc: { pl: "Zapisz notatki do 5 lekcji.", en: "Save notes for 5 lessons." }, icon: "penTool" },
    { id: "streak", title: { pl: "Rytm", en: "Rhythm" }, desc: { pl: "Ucz się 3 dni z rzędu.", en: "Study 3 days in a row." }, icon: "flame" },
    { id: "master", title: { pl: "Mistrz prezentacji", en: "Presentation master" }, desc: { pl: "Ukończ wszystkie lekcje na platformie.", en: "Complete every lesson on the platform." }, icon: "star" }
  ]
};

(function () {
  const D = window.SLIDE_DATA;

  /* b(pl, en) — jeden tekst w dwóch językach */
  const b = (pl, en) => ({ pl, en });

  /* Przyjmuje gotową parę {pl,en} albo dwa osobne teksty. */
  const pair = (pl, en) => (
    pl && typeof pl === "object" && typeof pl.pl === "string" && typeof pl.en === "string"
      ? pl
      : b(pl, en)
  );

  const p = (pl, en) => ({ type: "p", text: pair(pl, en) });
  const h = (pl, en) => ({ type: "h", text: pair(pl, en) });
  const lead = (pl, en) => ({ type: "lead", text: pair(pl, en) });
  const list = (...items) => ({ type: "list", items });
  const steps = (...items) => ({ type: "steps", items });
  const tip = (title, text) => ({ type: "tip", title: pair(title), text: pair(text) });
  const warn = (text) => ({ type: "warn", text: pair(text) });
  const note = (title, text) => ({ type: "note", title: pair(title), text: pair(text) });
  const quote = (text, author) => ({ type: "quote", text: pair(text), author });
  const code = (lang, label, text) => ({ type: "code", lang, label: pair(label), text });
  const exercise = (title, text, ...checklist) => ({
    type: "exercise",
    title: pair(title),
    text: pair(text),
    checklist: checklist.map((c) => pair(c))
  });

  /* l(id, title, minutes, xp, summary, blocks) */
  const l = (id, title, minutes, xp, summary, blocks) => ({ id, title, minutes, xp, summary, blocks });

  const c = (course) => {
    course.lessonOrder = [];
    D.paths.forEach((path) => { if (path.courses.indexOf(course.id) !== -1) course.path = path.id; });
    course.modules.forEach((m) => m.lessons.forEach((lesson) => course.lessonOrder.push(lesson)));
    D.courses.push(course);
  };

  const plPlural = (n, one, few, many) => {
    const abs = Math.abs(n);
    if (abs === 1) return one;
    const mod10 = abs % 10;
    const mod100 = abs % 100;
    if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return few;
    return many;
  };

  const lang = () => (window.SLIDE_LANG === "en" ? "en" : "pl");

  const lessonsLabel = (n, lg) => {
    const l2 = lg || lang();
    if (l2 === "en") return n + (n === 1 ? " lesson" : " lessons");
    return n + " " + plPlural(n, "lekcja", "lekcje", "lekcji");
  };
  const coursesLabel = (n, lg) => {
    const l2 = lg || lang();
    if (l2 === "en") return n + (n === 1 ? " course" : " courses");
    return n + " " + plPlural(n, "kurs", "kursy", "kursów");
  };
  const minutesLabel = (n, lg) => {
    return n + " min";
  };

  window.WD = {
    b, p, h, lead, list, steps, tip, warn, note, quote, code, exercise, l, c,
    plPlural, lessonsLabel, coursesLabel, minutesLabel
  };
})();
