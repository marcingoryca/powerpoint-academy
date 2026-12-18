/* SLIDE — strona główna (dwujęzyczna) */
(function () {
  const D = window.SLIDE_DATA;
  const API = window.SLIDE_API || [];
  const WI = window.WI;
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const LANG_KEY = "slide.lang";

  let LANG = "pl";
  const urlLang = new URLSearchParams(location.search).get("lang");
  try {
    LANG = (urlLang === "en" || urlLang === "pl")
      ? urlLang
      : (localStorage.getItem(LANG_KEY) === "en" ? "en" : "pl");
    if (urlLang === "en" || urlLang === "pl") localStorage.setItem(LANG_KEY, LANG);
  } catch (e) { LANG = urlLang === "en" ? "en" : "pl"; }

  const L = (pl, en) => (LANG === "en" ? en : pl);
  const tx = (v) => {
    if (v && typeof v === "object" && !Array.isArray(v) && "pl" in v) return v[LANG] || v.pl;
    return v;
  };
  const lessonsLabel = (n) => window.WD.lessonsLabel(n, LANG);
  const coursesLabel = (n) => window.WD.coursesLabel(n, LANG);

  /* języki nie dzielą localStorage między plikami file://, więc przekazujemy go w adresie */
  function syncPlatformLinks() {
    $$('a[href^="platform.html"]').forEach((a) => {
      const href = a.getAttribute("href");
      const base = href.split("#")[0].split("?")[0];
      const hash = href.indexOf("#") > -1 ? href.slice(href.indexOf("#")) : "";
      a.setAttribute("href", base + "?lang=" + LANG + hash);
    });
  }

  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dataset.lang = LANG;
    window.SLIDE_LANG = LANG;

    $$("[data-pl]").forEach((el) => {
      const value = el.dataset[LANG];
      if (typeof value === "string") el.textContent = value;
    });

    $$(".lang-switch button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === LANG);
    });

    renderStats();
    renderPaths();
    renderCourses();
    renderApiTeaser();
    syncPlatformLinks();
  }

  function renderStats() {
    const lessons = D.courses.reduce((sum, c) => sum + c.lessonOrder.length, 0);
    const map = {
      statCourses: D.courses.length,
      statLessons: lessons,
      statPaths: D.paths.length,
      statApi: API.length
    };
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(map[id]);
    });
  }

  function pathCourses(path) {
    return path.courses
      .map((id) => D.courses.filter((c) => c.id === id)[0])
      .filter(Boolean);
  }

  function renderPaths() {
    const grid = document.getElementById("pathsGrid");
    if (!grid) return;
    const headings = {
      core: [L("PowerPoint <em>od podstaw.</em>", "PowerPoint <em>from scratch.</em>"), L("Wejdź w ścieżkę", "Enter the path")],
      ninja: [L("PowerPoint <em>poziom ninja.</em>", "PowerPoint <em>ninja level.</em>"), L("Wejdź w ścieżkę", "Enter the path")]
    };

    grid.innerHTML = D.paths.map((path) => {
      const courses = pathCourses(path);
      const count = courses.reduce((sum, c) => sum + c.lessonOrder.length, 0);
      const h = headings[path.id] || [tx(path.title), L("Otwórz ścieżkę", "Open the path")];
      return (
        '<article class="path-card' + (path.id === "ninja" ? " path-card--ninja" : "") + '">' +
          '<div class="path-num">' + tx(path.label) + " · " + coursesLabel(courses.length) + "</div>" +
          "<h3>" + h[0] + "</h3>" +
          "<p>" + tx(path.description) + "</p>" +
          '<div class="path-list">' +
            courses.map((c, i) =>
              '<a href="platform.html#/course/' + c.id + '"><span class="idx">0' + (i + 1) + "</span><span>" + tx(c.title) + '</span><span class="arrow">' + WI("arrowRight") + "</span></a>"
            ).join("") +
          "</div>" +
          '<div class="path-foot">' +
            '<div class="path-meta">' + coursesLabel(courses.length) + " · " + lessonsLabel(count) + "</div>" +
            '<a class="text-link" href="platform.html#/path/' + path.id + '">' + h[1] + " " + WI("arrowRight") + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function levelLabel(key) {
    const map = {
      basics: L("Podstawy", "Basics"),
      mid: L("Średni", "Intermediate"),
      advanced: L("Zaawansowany", "Advanced"),
      ninja: L("Ninja", "Ninja")
    };
    return map[key] || key;
  }

  function renderCourses() {
    const grid = document.getElementById("courseGrid");
    if (!grid) return;
    grid.innerHTML = D.courses.map((course, i) => {
      const num = ("0" + (i + 1)).slice(-2);
      const tag = course.path === "ninja" ? "SLIDE NINJA" : "SLIDE START";
      const level = levelLabel(course.level);
      return (
        '<a class="course-card" href="platform.html#/course/' + course.id + '">' +
          '<div class="course-art motif-' + course.motif + '" style="--a:' + course.palette[0] + ';--b:' + course.palette[1] + '">' +
            '<span class="art-shape art-shape--one"></span>' +
            '<span class="art-shape art-shape--two"></span>' +
            '<span class="art-stroke"></span>' +
            '<span class="art-chip chip chip--level">' + level + "</span>" +
            '<span class="art-tag">' + tag + " · " + num + "</span>" +
            '<span class="art-index">' + num + "</span>" +
          "</div>" +
          '<div class="course-body">' +
            "<h3>" + tx(course.title) + "</h3>" +
            "<p>" + tx(course.subtitle) + "</p>" +
            '<div class="course-meta">' +
              "<span>" + WI("book") + lessonsLabel(course.lessonOrder.length) + "</span>" +
              "<span>" + WI("clock") + " " + course.hours + " h</span>" +
              '<span class="course-go">' + L("Otwórz", "Open") + " " + WI("arrowRight") + "</span>" +
            "</div>" +
          "</div>" +
        "</a>"
      );
    }).join("");
  }

  function renderApiTeaser() {
    const wrap = document.getElementById("apiTeaser");
    if (!wrap) return;
    const wanted = [
      "theme-colors",
      "slide-master",
      "animation-pane",
      "morph",
      "presenter-view",
      "export-pdf"
    ];
    const picks = wanted
      .map((id) => API.filter((e) => e.id === id)[0])
      .filter(Boolean);

    wrap.innerHTML = picks.map((entry) => (
      "<div><code>" + tx(entry.sig) + "</code><span>" + tx(entry.desc) + "</span></div>"
    )).join("");
  }

  /* przełącznik języka */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest('[data-action="set-lang"]');
    if (!btn) return;
    e.preventDefault();
    const next = btn.dataset.lang === "en" ? "en" : "pl";
    if (next === LANG) return;
    LANG = next;
    try { localStorage.setItem(LANG_KEY, LANG); } catch (err) { /* ignore */ }
    applyLang();
  });

  /* ikony */
  $$("[data-icon]").forEach((el) => { el.innerHTML = WI(el.dataset.icon); });

  /* nawigacja */
  const nav = document.getElementById("siteNav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 18);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  applyLang();
})();
