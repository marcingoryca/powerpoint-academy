/* ============================================================
   SLIDE — logika platformy (bilingual SPA, hash routing)
   PL/EN: każdy tekst treści jest parą { pl, en }, UI korzysta z L().
   ============================================================ */
(function () {
  const D = window.SLIDE_DATA;
  const API = window.SLIDE_API || [];
  const API_CATS = window.SLIDE_API_CATEGORIES || [];
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const WI = window.WI;
  const KEY = "slide.v1";
  const LANG_KEY = "slide.lang";

  /* ---------- język ---------- */
  let LANG = "pl";
  try {
    const asked = new URLSearchParams(location.search).get("lang");
    LANG = asked === "en" || asked === "pl"
      ? asked
      : (localStorage.getItem(LANG_KEY) === "en" ? "en" : "pl");
  } catch (e) { LANG = "pl"; }
  window.SLIDE_LANG = LANG;

  const L = (pl, en) => (LANG === "en" ? en : pl);
  const tx = (v) => {
    if (v && typeof v === "object" && !Array.isArray(v) && "pl" in v) return v[LANG] || v.pl;
    return v;
  };
  const lessonsLabel = (n) => window.WD.lessonsLabel(n, LANG);
  const coursesLabel = (n) => window.WD.coursesLabel(n, LANG);

  const LEVELS = [
    { min: 0, pl: "Nowicjusz", en: "Novice" },
    { min: 150, pl: "Adept", en: "Adept" },
    { min: 400, pl: "Praktyk", en: "Practitioner" },
    { min: 750, pl: "Rzemieślnik", en: "Craftsman" },
    { min: 1200, pl: "Twórca", en: "Creator" },
    { min: 1700, pl: "Mistrz", en: "Master" },
    { min: 2300, pl: "Legenda", en: "Legend" }
  ];
  const levelName = (lv) => (LANG === "en" ? lv.en : lv.pl);

  const LEVEL_LABELS = {
    basics: ["Podstawy", "Basics"],
    mid: ["Średni", "Intermediate"],
    advanced: ["Zaawansowany", "Advanced"],
    ninja: ["Ninja", "Ninja"]
  };
  const levelLabel = (key) => {
    const pair = LEVEL_LABELS[key];
    return pair ? (LANG === "en" ? pair[1] : pair[0]) : key;
  };

  /* ---------- indeksy ---------- */
  const lessonById = {};
  const courseById = {};
  const pathById = {};
  const allLessons = [];
  D.courses.forEach((course, ci) => {
    course.index = ci;
    courseById[course.id] = course;
    course.lessonOrder.forEach((lesson) => {
      lesson.courseId = course.id;
      lessonById[lesson.id] = lesson;
      allLessons.push(lesson);
    });
  });
  allLessons.forEach((lesson, i) => { lesson.globalIndex = i; });
  D.paths.forEach((path) => { pathById[path.id] = path; });

  /* ---------- stan ---------- */
  let state = { completed: [], notes: {}, lastLesson: null, days: [] };

  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    if (!raw || typeof raw !== "object") return;
    state.completed = Array.isArray(raw.completed) ? raw.completed.filter((id) => lessonById[id]) : [];
    state.notes = raw.notes && typeof raw.notes === "object" ? raw.notes : {};
    state.lastLesson = lessonById[raw.lastLesson] ? raw.lastLesson : null;
    state.days = Array.isArray(raw.days) ? raw.days.filter((d) => typeof d === "string") : [];
  }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  function isDone(id) { return state.completed.indexOf(id) !== -1; }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = ("0" + (d.getMonth() + 1)).slice(-2);
    const day = ("0" + d.getDate()).slice(-2);
    return y + "-" + m + "-" + day;
  }

  function markToday() {
    const key = dateKey(new Date());
    if (state.days.indexOf(key) === -1) {
      state.days.push(key);
      if (state.days.length > 180) state.days = state.days.slice(-180);
    }
  }

  function calcStreak() {
    const set = new Set(state.days);
    const d = new Date();
    if (!set.has(dateKey(d))) {
      d.setDate(d.getDate() - 1);
      if (!set.has(dateKey(d))) return 0;
    }
    let n = 0;
    while (set.has(dateKey(d))) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function courseStats(course) {
    const total = course.lessonOrder.length;
    let done = 0;
    course.lessonOrder.forEach((lesson) => { if (isDone(lesson.id)) done++; });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function pathStats(path) {
    let done = 0, total = 0;
    path.courses.forEach((id) => {
      const course = courseById[id];
      if (!course) return;
      const s = courseStats(course);
      done += s.done;
      total += s.total;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function computeXP() {
    let xp = 0;
    allLessons.forEach((lesson) => { if (isDone(lesson.id)) xp += lesson.xp; });
    return xp;
  }

  function levelInfo(xp) {
    let i = 0;
    for (let k = 0; k < LEVELS.length; k++) {
      if (xp >= LEVELS[k].min) i = k;
    }
    const cur = LEVELS[i];
    const next = LEVELS[i + 1];
    const span = next ? next.min - cur.min : 1;
    return {
      index: i,
      name: levelName(cur),
      min: cur.min,
      next: next ? next.min : null,
      progress: next ? Math.max(0, Math.min(1, (xp - cur.min) / span)) : 1,
      toNext: next ? Math.max(0, next.min - xp) : 0
    };
  }

  function completedCourses() {
    return D.courses.filter((c) => courseStats(c).done === c.lessonOrder.length).length;
  }

  function courseComplete(id) {
    const c = courseById[id];
    return !!c && c.lessonOrder.length > 0 && courseStats(c).done === c.lessonOrder.length;
  }

  function notesCount() {
    return Object.keys(state.notes).filter((id) => String(state.notes[id] || "").trim().length > 0).length;
  }

  const ACHIEVEMENT_TESTS = {
    "first-step": () => state.completed.length >= 1,
    "warm-up": () => state.completed.length >= 5,
    "half-way": () => state.completed.length >= 20,
    "course-clear": () => completedCourses() >= 1,
    "two-courses": () => completedCourses() >= 2,
    "slides": () => courseComplete("mistrz"),
    "story": () => courseComplete("animacje"),
    "showtime": () => courseComplete("pokaz"),
    "ninja": () => courseComplete("automatyzacja"),
    "notes": () => notesCount() >= 5,
    "streak": () => calcStreak() >= 3,
    "master": () => state.completed.length >= allLessons.length
  };

  function isUnlocked(a) {
    const fn = ACHIEVEMENT_TESTS[a.id];
    return fn ? !!fn() : false;
  }

  function unlockedSet() {
    const set = new Set();
    D.achievements.forEach((a) => { if (isUnlocked(a)) set.add(a.id); });
    return set;
  }

  loadState();

  /* ---------- chrome ---------- */
  const appEl = document.getElementById("app");
  const viewEl = document.getElementById("view");
  const crumbsEl = document.getElementById("crumbs");

  function setCrumbs(items) {
    crumbsEl.innerHTML = items.map((it, i) => {
      const sep = i ? '<span class="sep">/</span>' : "";
      const inner = it.href
        ? '<a href="' + it.href + '">' + it.label + "</a>"
        : "<span>" + it.label + "</span>";
      return sep + inner;
    }).join("");
  }

  function updateChrome() {
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const xpPill = document.getElementById("xpPill");
    if (xpPill) {
      xpPill.innerHTML = '<span class="spark">' + WI("spark") + "</span><strong>" + xp + "</strong> XP";
    }
    const prof = document.getElementById("sideProfile");
    if (prof) {
      prof.innerHTML =
        '<span class="avatar">S</span>' +
        '<span class="who"><strong>' + L("Prezenter", "Presenter") + '</strong><span>' + lvl.name + " · " + xp + ' XP</span></span>' +
        '<span class="lvl">LVL ' + (lvl.index + 1) + "</span>";
    }
    const catCount = document.querySelector('.side-link[data-section="courses"] .count');
    if (catCount) catCount.textContent = D.courses.length;
  }

  function setActiveNav(section) {
    $$(".side-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.section === section);
    });
  }

  function applyChromeLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dataset.lang = LANG;
    window.SLIDE_LANG = LANG;
    $$("[data-pl]").forEach((el) => {
      el.textContent = el.dataset[LANG] || el.dataset.pl;
    });
    $$("[data-pl-ph]").forEach((el) => {
      el.setAttribute("placeholder", el.dataset[LANG + "Ph"] || el.dataset.plPh);
    });
    $$("[data-pl-aria]").forEach((el) => {
      el.setAttribute("aria-label", el.dataset[LANG + "Aria"] || el.dataset.plAria);
    });
    $$(".lang-switch button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === LANG);
    });
  }

  /* ---------- toast ---------- */
  function toast(html) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = '<span class="toast-icon">' + WI("check") + "</span><span>" + html + "</span>";
    stack.appendChild(t);
    setTimeout(() => {
      t.classList.add("is-out");
      setTimeout(() => t.remove(), 260);
    }, 2600);
  }

  function celebrate(beforeAch, beforeLevel) {
    const afterAch = unlockedSet();
    const afterLevel = levelInfo(computeXP());
    const fresh = D.achievements.filter((a) => afterAch.has(a.id) && !beforeAch.has(a.id));
    fresh.forEach((a, i) => {
      setTimeout(() => toast(L("Odznaka: ", "Badge: ") + "<strong>" + tx(a.title) + "</strong>"), 350 + i * 250);
    });
    if (afterLevel.index > beforeLevel) {
      setTimeout(() => toast(L("Nowy poziom: ", "New level: ") + "<strong>" + afterLevel.name + "</strong>"), 200);
    }
  }

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const pad2 = (n) => ("0" + n).slice(-2);
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function courseNumber(course) { return pad2(course.index + 1); }

  function courseCard(course, withProgress) {
    const stats = courseStats(course);
    const num = courseNumber(course);
    const tag = course.path === "ninja" ? "SLIDE NINJA" : "SLIDE START";
    return (
      '<a class="course-card" href="#/course/' + course.id + '">' +
        '<div class="course-art motif-' + course.motif + '" style="--a:' + course.palette[0] + ';--b:' + course.palette[1] + '">' +
          '<span class="art-shape art-shape--one"></span>' +
          '<span class="art-shape art-shape--two"></span>' +
          '<span class="art-stroke"></span>' +
          '<span class="art-chip chip chip--level">' + esc(levelLabel(course.level)) + "</span>" +
          '<span class="art-tag">' + tag + " · " + num + "</span>" +
          '<span class="art-index">' + num + "</span>" +
        "</div>" +
        '<div class="course-body">' +
          "<h3>" + tx(course.title) + "</h3>" +
          "<p>" + tx(course.subtitle) + "</p>" +
          '<div class="course-meta">' +
            "<span>" + WI("book") + lessonsLabel(course.lessonOrder.length) + "</span>" +
            "<span>" + WI("clock") + course.hours + " h</span>" +
            '<span class="course-go">' + L("Otwórz", "Open") + " " + WI("arrowRight") + "</span>" +
          "</div>" +
        "</div>" +
        (withProgress
          ? '<div class="card-progress"><div class="cp-top"><span>' + L("Postęp", "Progress") + "</span><span>" + stats.done + "/" + stats.total + " · " + stats.pct + '%</span></div><div class="progress"><span style="width:' + stats.pct + '%"></span></div></div>'
          : "") +
      "</a>"
    );
  }

  /* ============================================================
     DASHBOARD
     ============================================================ */
  function renderDashboard() {
    setCrumbs([{ label: L("Panel nauki", "Dashboard") }]);
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const streak = calcStreak();
    const doneCount = state.completed.filter((id) => lessonById[id]).length;
    const cc = completedCourses();

    let target = state.lastLesson ? lessonById[state.lastLesson] : null;
    if (!target || isDone(target.id)) {
      target = allLessons.filter((l) => !isDone(l.id))[0] || target || allLessons[0];
    }
    const targetCourse = courseById[target.courseId];
    const targetStats = courseStats(targetCourse);
    const isTargetDone = isDone(target.id);

    const hour = new Date().getHours();
    const greeting = LANG === "en"
      ? (hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening")
      : (hour < 12 ? "Dzień dobry" : hour < 18 ? "Dobry dzień" : "Dobry wieczór");

    const nextInCourses = [];
    D.courses.forEach((c) => {
      const lesson = c.lessonOrder.filter((l) => !isDone(l.id))[0];
      if (lesson) nextInCourses.push(lesson);
    });
    const recommended = nextInCourses.slice(0, 3);

    const nextPathCourse = function (path) {
      const ids = path.courses;
      for (let i = 0; i < ids.length; i++) {
        const c = courseById[ids[i]];
        if (c && courseStats(c).done < c.lessonOrder.length) return c;
      }
      return courseById[ids[0]];
    };

    const ringC = 2 * Math.PI * 26;
    const ringOffset = ringC * (1 - lvl.progress);
    const unlocked = D.achievements.filter((a) => isUnlocked(a));

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div>' +
          '<div class="eyebrow" style="margin-bottom:14px">' + L("Twoja pracownia", "Your workshop") + "</div>" +
          "<h1>" + greeting + ', <em>' + L("prezenterze.", "presenter.") + "</em></h1>" +
          '<p>' + (doneCount === 0
            ? L("Zaczynasz od zera — dokładnie tak, jak trzeba. Pierwsza lekcja czeka poniżej.", "Starting from zero — exactly right. Your first lesson is below.")
            : L("Masz " + doneCount + " z " + allLessons.length + " lekcji za sobą. Warsztat nabiera kształtu.", "You have " + doneCount + " of " + allLessons.length + " lessons behind you. The workshop is taking shape.")) + "</p>" +
        "</div>" +
        '<div class="head-actions">' +
          '<a class="btn btn--ghost" href="#/courses">' + L("Katalog kursów", "Course catalog") + "</a>" +
          '<a class="btn btn--primary" href="#/lesson/' + target.id + '">' + L("Kontynuuj naukę", "Continue learning") + " " + WI("arrowRight") + "</a>" +
        "</div>" +
      "</div>" +

      '<div class="dash-grid">' +
        '<div class="dash-col">' +
          '<div class="continue-card" style="--a:' + targetCourse.palette[0] + ";--b:" + targetCourse.palette[1] + '">' +
            '<div class="cc-art"></div>' +
            '<div class="cc-num">' + courseNumber(targetCourse) + "</div>" +
            '<div class="cc-top"><span class="chip">' + (isTargetDone ? L("Powtórka", "Review") : L("Kontynuuj naukę", "Continue")) + '</span><span class="chip">' + esc(levelLabel(targetCourse.level)) + "</span></div>" +
            "<h2>" + tx(target.title) + "</h2>" +
            "<p>" + tx(target.summary) + "</p>" +
            '<div class="continue-foot">' +
              '<div class="mini-progress">' +
                '<div class="lbl"><span>' + tx(targetCourse.title) + "</span><span>" + targetStats.pct + "%</span></div>" +
                '<div class="progress"><span style="width:' + targetStats.pct + '%"></span></div>' +
              "</div>" +
              '<a class="btn btn--primary btn--sm" href="#/lesson/' + target.id + '">' + (isTargetDone ? L("Powtórz lekcję", "Review lesson") : L("Otwórz lekcję", "Open lesson")) + " " + WI("play") + "</a>" +
            "</div>" +
          "</div>" +

          '<div class="stat-row">' +
            '<div class="stat-card"><div class="stat-top">' + WI("spark") + "<span>XP</span></div><strong>" + xp + "</strong><small>" + lvl.name + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("flame") + "<span>" + L("Seria", "Streak") + "</span></div><strong>" + streak + "</strong><small>" + L(streak === 1 ? "dzień z rzędu" : "dni z rzędu", streak === 1 ? "day in a row" : "days in a row") + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("book") + "<span>" + L("Lekcje", "Lessons") + "</span></div><strong>" + doneCount + "/" + allLessons.length + "</strong><small>" + L("ukończone", "completed") + "</small></div>" +
            '<div class="stat-card"><div class="stat-top">' + WI("award") + "<span>" + L("Kursy", "Courses") + "</span></div><strong>" + cc + "/" + D.courses.length + "</strong><small>" + L("zaliczone", "passed") + "</small></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Polecane dalej", "Recommended next") + '</h3><a class="panel-link" href="#/courses">' + L("Cały katalog", "Full catalog") + " " + WI("arrowRight") + "</a></div>" +
            '<div class="panel-body"><div class="recommended-list">' +
              (recommended.length
                ? recommended.map((lesson) => {
                    const course = courseById[lesson.courseId];
                    return (
                      '<a class="rec-item" href="#/lesson/' + lesson.id + '">' +
                        '<span class="rec-thumb" style="--a:' + course.palette[0] + ";--b:" + course.palette[1] + '"></span>' +
                        '<span class="rec-info"><strong>' + tx(lesson.title) + "</strong><span>" + tx(course.title) + "</span></span>" +
                        '<span class="rec-time">' + lesson.minutes + " min · +" + lesson.xp + " XP</span>" +
                      "</a>"
                    );
                  }).join("")
                : '<div class="tool-help" style="padding:12px 0">' + L("Wszystkie lekcje ukończone. Czas na powtórki, własne projekty i kompendium.", "Every lesson is complete. Time for reviews, your own projects and the reference.") + "</div>") +
            "</div></div>" +
          "</div>" +
        "</div>" +

        '<div class="dash-col">' +
          '<div class="level-card">' +
            '<div class="level-top">' +
              '<div class="level-ring">' +
                '<svg viewBox="0 0 60 60"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d97706"/><stop offset="1" stop-color="#c43e1c"/></linearGradient></defs>' +
                  '<circle class="ring-bg" cx="30" cy="30" r="26"></circle>' +
                  '<circle class="ring-fill" cx="30" cy="30" r="26" stroke-dasharray="' + ringC.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                "</svg>" +
                '<span class="ring-label">' + (lvl.index + 1) + "</span>" +
              "</div>" +
              '<div class="level-info"><strong>' + lvl.name + "</strong><span>" + L("Poziom", "Level") + " " + (lvl.index + 1) + " " + L("z", "of") + " " + LEVELS.length + " · " + xp + " XP</span></div>" +
            "</div>" +
            '<div class="level-bar progress"><span style="width:' + (lvl.progress * 100).toFixed(1) + '%"></span></div>' +
            '<div class="level-foot"><span>' + (lvl.next ? L("Do awansu", "To next level") : L("Maksymalny poziom", "Maximum level")) + "</span><span>" + (lvl.next ? lvl.toNext + " XP" : "—") + "</span></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Twoje ścieżki", "Your paths") + '</h3><a class="panel-link" href="#/courses">' + L("Program", "Program") + "</a></div>" +
            '<div class="panel-body"><div class="path-progress">' +
              D.paths.map((path) => {
                const ps = pathStats(path);
                const nextCourse = nextPathCourse(path);
                return (
                  '<div class="path-progress-item">' +
                    '<div class="pp-top"><span class="pp-title"><span class="pip ' + (path.id === "ninja" ? "pip--red" : "pip--warm") + '"></span>' + tx(path.title) + '</span><span class="pp-pct">' + ps.pct + "%</span></div>" +
                    '<div class="progress"><span style="width:' + ps.pct + '%"></span></div>' +
                    '<div class="pp-sub"><span>' + ps.done + "/" + ps.total + " " + L("lekcji", "lessons") + "</span>" +
                    '<a href="#/course/' + nextCourse.id + '">' + tx(nextCourse.title) + " " + WI("arrowRight") + "</a></div>" +
                  "</div>"
                );
              }).join("") +
            "</div></div>" +
          "</div>" +

          '<div class="panel">' +
            '<div class="panel-head"><h3>' + L("Odznaki", "Badges") + '</h3><a class="panel-link" href="#/badges">' + unlocked.length + "/" + D.achievements.length + "</a></div>" +
            '<div class="panel-body"><div class="badge-row">' +
              D.achievements.slice(0, 6).map((a) => (
                '<span class="badge-mini ' + (isUnlocked(a) ? "is-unlocked" : "") + '" title="' + esc(tx(a.title)) + '">' + WI(a.icon) + "</span>"
              )).join("") +
            "</div></div>" +
          "</div>" +
        "</div>" +
      "</div>";
  }

  /* ============================================================
     KATALOG
     ============================================================ */
  const catalogState = { path: "all", level: "all", q: "" };

  function filteredCourses() {
    const q = norm(catalogState.q.trim());
    return D.courses.filter((c) => {
      if (catalogState.path !== "all" && c.path !== catalogState.path) return false;
      if (catalogState.level !== "all" && c.level !== catalogState.level) return false;
      if (q) {
        const hay = norm(tx(c.title) + " " + tx(c.subtitle) + " " + tx(c.description) + " " + levelLabel(c.level));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function paintCatalogBody() {
    const body = document.getElementById("catalogBody");
    if (!body) return;
    const list = filteredCourses();
    const count = document.getElementById("catCount");
    if (count) count.textContent = list.length + " / " + D.courses.length + " " + L("kursów", "courses");

    if (!list.length) {
      body.innerHTML =
        '<div class="empty-state">' + WI("search") +
          "<h3>" + L("Nic nie znaleziono", "Nothing found") + "</h3><p>" + L("Spróbuj innego hasła lub zmień filtr poziomu.", "Try another phrase or change the level filter.") + "</p>" +
          '<button class="btn btn--ghost btn--sm" data-action="clear-filters">' + L("Wyczyść filtry", "Clear filters") + "</button>" +
        "</div>";
      return;
    }

    const paths = catalogState.path === "all" ? D.paths : D.paths.filter((p) => p.id === catalogState.path);
    body.innerHTML = paths.map((path) => {
      const courses = list.filter((c) => c.path === path.id);
      if (!courses.length) return "";
      return (
        '<div class="catalog-section">' +
          '<div class="catalog-section-head"><span class="pip ' + (path.id === "core" ? "pip--warm" : "") + '"></span><h2>' + tx(path.title) + '</h2><span class="line"></span><span class="n">' + coursesLabel(courses.length) + "</span></div>" +
          '<div class="course-grid">' + courses.map((c) => courseCard(c, true)).join("") + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderCatalog() {
    setCrumbs([{ label: L("Katalog kursów", "Course catalog") }]);
    const levels = ["basics", "mid", "advanced", "ninja"];
    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><div class="eyebrow" style="margin-bottom:14px">' + L("Program", "Program") + "</div>" +
        "<h1>" + L("Katalog <em>kursów.</em>", "Course <em>catalog.</em>") + "</h1>" +
        "<p>" + L("Dziesięć kursów w dwóch ścieżkach. Zacznij od fundamentów albo wejdź od razu w temat, który jest Ci potrzebny.", "Ten courses across two paths. Start from the foundations or jump straight to the topic you need.") + "</p></div>" +
      "</div>" +
      '<div class="catalog-toolbar">' +
        '<div class="filter-group" data-filter="path">' +
          '<button class="filter-btn ' + (catalogState.path === "all" ? "is-active" : "") + '" data-path="all">' + L("Wszystkie", "All") + "</button>" +
          D.paths.map((p) => '<button class="filter-btn ' + (catalogState.path === p.id ? "is-active" : "") + '" data-path="' + p.id + '">' + tx(p.title) + "</button>").join("") +
        "</div>" +
        '<div class="filter-group">' +
          '<button class="filter-btn ' + (catalogState.level === "all" ? "is-active" : "") + '" data-level="all">' + L("Każdy poziom", "Any level") + "</button>" +
          levels.map((lv) => '<button class="filter-btn ' + (catalogState.level === lv ? "is-active" : "") + '" data-level="' + lv + '">' + esc(levelLabel(lv)) + "</button>").join("") +
        "</div>" +
        '<input class="catalog-search" type="search" placeholder="' + esc(L("Szukaj kursu…", "Search courses…")) + '" value="' + esc(catalogState.q) + '" aria-label="' + esc(L("Szukaj kursu", "Search courses")) + '">' +
        '<span class="result-count" id="catCount"></span>' +
      "</div>" +
      '<div id="catalogBody"></div>';

    paintCatalogBody();

    $$("[data-path]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.path = btn.dataset.path;
        $$("[data-path]").forEach((b) => b.classList.toggle("is-active", b === btn));
        paintCatalogBody();
      });
    });
    $$("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.level = btn.dataset.level;
        $$("[data-level]").forEach((b) => b.classList.toggle("is-active", b === btn));
        paintCatalogBody();
      });
    });
    const search = $(".catalog-search");
    if (search) {
      search.addEventListener("input", () => {
        catalogState.q = search.value;
        paintCatalogBody();
      });
    }
  }

  function renderPath(param) {
    const path = pathById[param];
    if (!path) return renderNotFound();
    const ps = pathStats(path);
    const courses = path.courses.map((id) => courseById[id]).filter(Boolean);
    setCrumbs([{ label: L("Katalog", "Catalog"), href: "#/courses" }, { label: tx(path.title) }]);
    const nextCourse = courses.filter((c) => courseStats(c).done < c.lessonOrder.length)[0] || courses[0];
    const nextLesson = nextCourse.lessonOrder.filter((l) => !isDone(l.id))[0] || nextCourse.lessonOrder[0];

    viewEl.innerHTML =
      '<div class="course-hero" style="--a:' + (path.id === "ninja" ? "#7f1d1d" : "#b45309") + ";--b:" + (path.id === "ninja" ? "#e2582b" : "#d97706") + '">' +
        '<div class="ch-eyebrow"><span class="chip">' + tx(path.label) + '</span><span class="chip chip--level">' + coursesLabel(courses.length) + "</span></div>" +
        "<h1>" + tx(path.title) + ' <em style="font-style:italic;color:var(--warm)">— ' + L("ścieżka", "path") + "</em></h1>" +
        "<p>" + tx(path.description) + "</p>" +
        '<div class="ch-meta"><span>' + WI("book") + lessonsLabel(ps.total) + '</span><span>' + WI("clock") + " " + L("ok.", "about") + " " + Math.round(courses.reduce((s, c) => s + c.hours, 0)) + ' h</span><span>' + WI("target") + ps.pct + "% " + L("ukończone", "complete") + "</span></div>" +
        '<div class="ch-actions"><a class="btn btn--primary" href="#/lesson/' + nextLesson.id + '">' + (ps.done ? L("Kontynuuj ścieżkę", "Continue path") : L("Zacznij ścieżkę", "Start path")) + " " + WI("arrowRight") + '</a><a class="btn btn--ghost" href="#/courses">' + L("Wszystkie kursy", "All courses") + "</a></div>" +
      "</div>" +
      '<div class="outcomes-grid">' +
        '<div class="outcome">' + WI("check") + "<span>" + ps.done + " " + L("z", "of") + " " + ps.total + " " + L("lekcji ukończonych", "lessons completed") + "</span></div>" +
        '<div class="outcome">' + WI("check") + "<span>" + L("Następny krok: ", "Next step: ") + tx(nextCourse.title) + "</span></div>" +
      "</div>" +
      '<div class="catalog-section-head" style="margin-top:30px"><span class="pip ' + (path.id === "core" ? "pip--warm" : "") + '"></span><h2>' + L("Kursy w ścieżce", "Courses in this path") + '</h2><span class="line"></span></div>' +
      '<div class="course-grid">' + courses.map((c) => courseCard(c, true)).join("") + "</div>";
  }

  /* ============================================================
     KURS
     ============================================================ */
  function renderCourse(param) {
    const course = courseById[param];
    if (!course) return renderNotFound();
    const stats = courseStats(course);
    const path = pathById[course.path];
    const nextLesson = course.lessonOrder.filter((l) => !isDone(l.id))[0] || course.lessonOrder[0];
    setCrumbs([{ label: L("Katalog", "Catalog"), href: "#/courses" }, { label: tx(course.title) }]);
    document.title = tx(course.title) + " — SLIDE";

    viewEl.innerHTML =
      '<div class="course-hero" style="--a:' + course.palette[0] + ";--b:" + course.palette[1] + '">' +
        '<div class="course-status"><div class="cs-num"><strong>' + stats.pct + '%</strong>' + stats.done + " / " + stats.total + " " + L("lekcji", "lessons") + '</div><div class="progress" style="width:120px"><span style="width:' + stats.pct + '%"></span></div></div>' +
        '<div class="ch-eyebrow"><span class="chip">' + tx(path.title) + '</span><span class="chip chip--level">' + esc(levelLabel(course.level)) + '</span><span class="chip">' + lessonsLabel(course.lessonOrder.length) + "</span></div>" +
        "<h1>" + tx(course.title) + "</h1>" +
        "<p>" + tx(course.description) + "</p>" +
        '<div class="ch-meta"><span>' + WI("clock") + " " + course.hours + " h</span><span>" + WI("book") + " " + lessonsLabel(course.lessonOrder.length) + '</span><span>' + WI("spark") + " " + course.lessonOrder.reduce((s, l) => s + l.xp, 0) + ' XP</span></div>' +
        '<div class="ch-actions"><a class="btn btn--primary" href="#/lesson/' + nextLesson.id + '">' + (stats.done === 0 ? L("Zacznij kurs", "Start course") : stats.done === stats.total ? L("Powtórz kurs", "Review course") : L("Kontynuuj kurs", "Continue course")) + " " + WI("arrowRight") + '</a><a class="btn btn--ghost" href="#/reference">' + L("Kompendium", "Reference") + "</a></div>" +
      "</div>" +

      '<div class="outcomes-grid">' +
        course.outcomes.map((o) => '<div class="outcome">' + WI("check") + "<span>" + tx(o) + "</span></div>").join("") +
      "</div>" +

      '<div class="module-list">' +
        course.modules.map((mod, mi) => (
          '<div class="module">' +
            '<div class="module-head"><span class="mod-num">' + pad2(mi + 1) + '</span><h2>' + tx(mod.title) + '</h2><span class="mod-meta">' + lessonsLabel(mod.lessons.length) + "</span></div>" +
            mod.lessons.map((lesson, li) => {
              const done = isDone(lesson.id);
              const current = state.lastLesson === lesson.id;
              return (
                '<div class="lesson-row ' + (done ? "is-done " : "") + (current ? "is-current" : "") + '">' +
                  '<button class="lesson-check ' + (done ? "is-done" : "") + '" data-action="toggle-lesson" data-lesson="' + lesson.id + '" aria-label="' + esc(done ? L("Oznacz jako nieukończoną", "Mark as incomplete") : L("Oznacz jako ukończoną", "Mark as complete")) + '">' + WI("check") + "</button>" +
                  '<span class="lr-num">' + pad2(li + 1) + "</span>" +
                  '<a class="lr-title" href="#/lesson/' + lesson.id + '"><strong>' + tx(lesson.title) + "</strong><span>" + tx(lesson.summary) + "</span></a>" +
                  '<span class="lr-time">' + lesson.minutes + " min</span>" +
                  '<a class="lr-play" href="#/lesson/' + lesson.id + '" aria-label="' + esc(L("Otwórz lekcję", "Open lesson")) + '">' + WI("play") + "</a>" +
                "</div>"
              );
            }).join("") +
          "</div>"
        )).join("") +
      "</div>" +

      '<div class="project-panel">' +
        '<div class="qb-icon">' + WI("target") + "</div>" +
        '<div class="qb-info">' +
          "<strong>" + tx(course.project.title) + "</strong><span>" + tx(course.project.text) + "</span>" +
          '<ul class="project-checks">' + (course.project.checklist || []).map((c) => "<li>" + WI("check") + "<span>" + tx(c) + "</span></li>").join("") + "</ul>" +
        "</div>" +
      "</div>";
  }

  /* ============================================================
     LEKCJA
     ============================================================ */
  function callout(kind, icon, title, text) {
    return (
      '<div class="callout callout--' + kind + '"><div class="co-icon">' + WI(icon) + "</div><div>" +
        (title ? '<strong class="co-title">' + title + "</strong>" : "") +
        "<div>" + text + "</div>" +
      "</div></div>"
    );
  }

  function renderBlock(b) {
    switch (b.type) {
      case "lead": return '<p class="lead">' + tx(b.text) + "</p>";
      case "h": return "<h2>" + tx(b.text) + "</h2>";
      case "p": return "<p>" + tx(b.text) + "</p>";
      case "list":
        return '<ul class="clean-list">' + b.items.map((i) => "<li>" + tx(i) + "</li>").join("") + "</ul>";
      case "steps":
        return '<ol class="step-list">' + b.items.map((i) => "<li>" + tx(i) + "</li>").join("") + "</ol>";
      case "tip": return callout("tip", "bulb", tx(b.title) || L("Pro tip", "Pro tip"), tx(b.text));
      case "warn": return callout("warn", "alert", L("Częsty błąd", "Common mistake"), tx(b.text));
      case "note": return callout("note", "info", tx(b.title) || L("Warto wiedzieć", "Good to know"), tx(b.text));
      case "quote":
        return "<blockquote>" + tx(b.text) + (b.author ? "<cite>" + b.author + "</cite>" : "") + "</blockquote>";
      case "code":
        return (
          '<figure class="code-block">' +
            '<figcaption><span class="cb-lang">' + esc(b.lang || "Skrót") + '</span><span class="cb-label">' + esc(tx(b.label) || "") + "</span></figcaption>" +
            "<pre><code>" + esc(b.text) + "</code></pre>" +
          "</figure>"
        );
      case "exercise":
        return (
          '<div class="exercise-box">' +
            '<div class="ex-top"><span class="ex-badge">' + L("Ćwiczenie", "Exercise") + '</span><span class="ex-badge" style="color:var(--warm);border-color:rgba(190,24,93,.3)">' + L("W PowerPoint", "In PowerPoint") + "</span></div>" +
            "<h3>" + tx(b.title) + "</h3>" +
            "<p>" + tx(b.text) + "</p>" +
            (b.checklist && b.checklist.length ? '<ul class="exercise-list">' + b.checklist.map((c) => '<li><span class="box"></span><span>' + tx(c) + "</span></li>").join("") + "</ul>" : "") +
          "</div>"
        );
      default:
        return "";
    }
  }

  function renderLesson(param) {
    const lesson = lessonById[param];
    if (!lesson) return renderNotFound();
    const course = courseById[lesson.courseId];
    const ci = course.lessonOrder.map((l) => l.id).indexOf(lesson.id);
    const prev = ci > 0 ? course.lessonOrder[ci - 1] : null;
    const next = ci < course.lessonOrder.length - 1 ? course.lessonOrder[ci + 1] : null;
    const done = isDone(lesson.id);
    const stats = courseStats(course);
    let moduleTitle = "";
    course.modules.forEach((m) => {
      if (m.lessons.some((l) => l.id === lesson.id)) moduleTitle = tx(m.title);
    });

    if (state.lastLesson !== lesson.id) {
      state.lastLesson = lesson.id;
      saveState();
    }

    setCrumbs([
      { label: L("Katalog", "Catalog"), href: "#/courses" },
      { label: tx(course.title), href: "#/course/" + course.id },
      { label: tx(lesson.title) }
    ]);
    document.title = tx(lesson.title) + " — SLIDE";

    viewEl.innerHTML =
      '<div class="lesson-shell">' +
        '<div class="lesson-main">' +
          '<div class="lesson-crumbs"><a href="#/courses">' + L("Katalog", "Catalog") + '</a><span>/</span><a href="#/course/' + course.id + '">' + tx(course.title) + "</a><span>/</span><span>" + moduleTitle + "</span></div>" +
          '<div class="lesson-header">' +
            "<h1>" + tx(lesson.title) + "</h1>" +
            '<p class="lesson-sub">' + tx(lesson.summary) + "</p>" +
            '<div class="lesson-meta"><span>' + WI("clock") + lesson.minutes + ' min</span><span>' + WI("spark") + "+" + lesson.xp + ' XP</span><span>' + WI("target") + esc(levelLabel(course.level)) + "</span></div>" +
          "</div>" +
          '<div class="lesson-body">' + lesson.blocks.map(renderBlock).join("") + "</div>" +
          '<div class="lesson-footer">' +
            '<div class="lesson-nav">' +
              (prev ? '<a href="#/lesson/' + prev.id + '">' + WI("arrowLeft") + " " + L("Poprzednia", "Previous") + "</a>" : "") +
              (next ? '<a href="#/lesson/' + next.id + '">' + L("Następna", "Next") + " " + WI("arrowRight") + "</a>" : "") +
            "</div>" +
            '<button class="btn btn--primary complete-btn ' + (done ? "is-done" : "") + '" data-action="toggle-lesson" data-lesson="' + lesson.id + '">' + (done ? WI("check") + " " + L("Ukończona", "Completed") : L("Oznacz jako ukończoną", "Mark as complete")) + "</button>" +
          "</div>" +
        "</div>" +

        '<aside class="lesson-aside">' +
          '<div class="aside-card">' +
            '<div class="ac-head" role="button" tabindex="0">' +
              '<span class="ac-label">' + L("Kurs", "Course") + "</span>" +
              '<span class="ac-course">' + tx(course.title) + "</span>" +
              '<strong>' + stats.done + "/" + stats.total + "</strong>" +
              '<span class="ac-chev">' + WI("chevronDown") + "</span>" +
            "</div>" +
            '<div class="aside-lessons">' +
              course.lessonOrder.map((l, i) => (
                '<a class="aside-lesson ' + (l.id === lesson.id ? "is-active " : "") + ' ' + (isDone(l.id) ? "is-done" : "") + '" href="#/lesson/' + l.id + '">' +
                  '<span class="al-num">' + pad2(i + 1) + '</span><span class="al-dot"></span><span class="al-title">' + tx(l.title) + '</span><span class="al-xp">' + l.minutes + " min</span>" +
                "</a>"
              )).join("") +
            "</div>" +
          "</div>" +
          '<div class="aside-card notes-card">' +
            '<div class="ac-head"><span>' + L("Twoje notatki", "Your notes") + '</span><strong>' + L("lokalnie", "local") + "</strong></div>" +
            '<textarea data-role="notes" placeholder="' + esc(L("Zapisuj skróty, ustawienia, własne wnioski…", "Save snippets, settings, your own conclusions…")) + '">' + esc(state.notes[lesson.id] || "") + "</textarea>" +
            '<div class="notes-status"><span>' + L("Zapis automatyczny", "Autosave") + '</span><span class="saved" data-role="saved">' + L("Zapisano", "Saved") + "</span></div>" +
          "</div>" +
        "</aside>" +
      "</div>";

    const notes = viewEl.querySelector('[data-role="notes"]');
    if (notes) {
      const saved = viewEl.querySelector('[data-role="saved"]');
      let timer = null;
      notes.addEventListener("input", () => {
        saved.classList.remove("is-visible");
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.notes[lesson.id] = notes.value;
          saveState();
          saved.classList.add("is-visible");
          setTimeout(() => saved.classList.remove("is-visible"), 1600);
        }, 450);
      });
    }

    const asideHead = viewEl.querySelector(".aside-card .ac-head");
    if (asideHead) {
      const toggleAside = () => {
        asideHead.parentElement.classList.toggle("is-open");
        asideHead.setAttribute("aria-expanded", asideHead.parentElement.classList.contains("is-open") ? "true" : "false");
      };
      asideHead.setAttribute("aria-expanded", "false");
      asideHead.addEventListener("click", toggleAside);
      asideHead.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleAside();
        }
      });
    }
  }

  /* ============================================================
     KOMPENDIUM
     ============================================================ */
  const apiState = { cat: "all", q: "" };

  function filteredApi() {
    const q = norm(apiState.q.trim());
    return API.filter((entry) => {
      if (apiState.cat !== "all" && entry.cat !== apiState.cat) return false;
      if (!q) return true;
      const hay = norm(tx(entry.sig) + " " + tx(entry.kind) + " " + tx(entry.desc) + " " +
        entry.params.map((p) => tx(p.name) + " " + tx(p.type) + " " + tx(p.desc)).join(" ") + " " + (entry.note ? tx(entry.note) : ""));
      return hay.indexOf(q) !== -1;
    });
  }

  function apiCard(entry) {
    const params = entry.params && entry.params.length
      ? '<div class="api-params">' + entry.params.map((p) => (
          '<div class="api-param"><div class="api-param-head"><code>' + esc(tx(p.name)) + '</code><span class="api-type">' + esc(tx(p.type)) + "</span></div><p>" + tx(p.desc) + "</p></div>"
        )).join("") + "</div>"
      : "";
    return (
      '<details class="api-card" open>' +
        "<summary>" +
          '<code class="api-sig">' + esc(tx(entry.sig)) + "</code>" +
          '<span class="api-ret">' + esc(tx(entry.kind)) + "</span>" +
        "</summary>" +
        '<div class="api-body">' +
          "<p>" + tx(entry.desc) + "</p>" +
          params +
          (entry.note ? '<div class="api-note"><strong>' + L("Uwaga", "Note") + "</strong><span>" + tx(entry.note) + "</span></div>" : "") +
          (entry.example ? '<figure class="code-block code-block--tight"><figcaption><span class="cb-lang">' + L("Skrót", "Shortcut") + '</span><span class="cb-label">' + L("przykład", "example") + "</span></figcaption><pre><code>" + esc(tx(entry.example)) + "</code></pre></figure>" : "") +
        "</div>" +
      "</details>"
    );
  }

  function paintApiBody() {
    const body = document.getElementById("apiBody");
    if (!body) return;
    const list = filteredApi();
    const count = document.getElementById("apiCount");
    if (count) count.textContent = list.length + " / " + API.length + " " + L("pozycji", "entries");
    if (!list.length) {
      body.innerHTML = '<div class="empty-state">' + WI("search") + "<h3>" + L("Brak wyników", "No results") + "</h3><p>" + L("Spróbuj „wykres”, „Morph” albo „wzorzec”.", "Try “chart”, “Morph” or “master”.") + "</p></div>";
      return;
    }
    if (apiState.cat === "all" && !apiState.q.trim()) {
      body.innerHTML = API_CATS.map((cat) => {
        const items = list.filter((e) => e.cat === cat.id);
        if (!items.length) return "";
        return '<div class="api-group"><div class="catalog-section-head"><span class="pip pip--warm"></span><h2>' + tx(cat.label) + '</h2><span class="line"></span><span class="n">' + items.length + "</span></div>" + items.map(apiCard).join("") + "</div>";
      }).join("");
    } else {
      body.innerHTML = list.map(apiCard).join("");
    }
  }

  function renderReference() {
    setCrumbs([{ label: L("Kompendium", "Reference") }]);
    document.title = L("Kompendium", "Reference") + " — SLIDE";
    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><div class="eyebrow" style="margin-bottom:14px">' + L("Referencja", "Reference") + "</div>" +
        "<h1>" + L("Kompendium <em>PowerPointa.</em>", "PowerPoint <em>reference.</em>") + "</h1>" +
        "<p>" + L("Narzędzia, skróty i funkcje w jednym miejscu: co robią, gdzie je znaleźć, jak ich używać i o czym pamiętać. Od interfejsu po zapis i eksport.", "Tools, shortcuts and features in one place: what they do, where to find them, how to use them and what to watch out for. From the interface to saving and export.") + "</p></div>" +
        '<div class="head-actions"><span class="chip">' + API.length + " " + L("pozycji", "entries") + "</span></div>" +
      "</div>" +
      '<div class="catalog-toolbar">' +
        '<div class="filter-group">' +
          '<button class="filter-btn ' + (apiState.cat === "all" ? "is-active" : "") + '" data-api-cat="all">' + L("Wszystkie", "All") + "</button>" +
          API_CATS.map((cat) => '<button class="filter-btn ' + (apiState.cat === cat.id ? "is-active" : "") + '" data-api-cat="' + cat.id + '">' + tx(cat.label) + "</button>").join("") +
        "</div>" +
        '<input class="catalog-search" type="search" placeholder="' + esc(L("Szukaj narzędzia, skrótu, pojęcia…", "Search tools, shortcuts, concepts…")) + '" value="' + esc(apiState.q) + '" aria-label="' + esc(L("Szukaj w kompendium", "Search the reference")) + '">' +
        '<span class="result-count" id="apiCount"></span>' +
      "</div>" +
      '<div id="apiBody"></div>';

    paintApiBody();

    $$("[data-api-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        apiState.cat = btn.dataset.apiCat;
        $$("[data-api-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
        paintApiBody();
      });
    });
    const search = $(".catalog-search");
    if (search) {
      search.addEventListener("input", () => {
        apiState.q = search.value;
        paintApiBody();
      });
    }
  }

  /* ============================================================
     ŚCIĄGAWKA
     ============================================================ */
  function renderCheatsheet() {
    setCrumbs([{ label: L("Ściągawka", "Cheat sheet") }]);
    document.title = L("Ściągawka", "Cheat sheet") + " — SLIDE";

    const rows = (items) => '<div class="shortcut-table">' + items.map((it) => (
      '<div class="shortcut-row"><span>' + it[0] + '</span><div class="keys">' + it[1] + "</div></div>"
    )).join("") + "</div>";

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><div class="eyebrow" style="margin-bottom:14px">' + L("Referencja", "Reference") + "</div>" +
        "<h1>" + L("Ściągawka <em>prezentera.</em>", "Presenter <em>cheat sheet.</em>") + "</h1>" +
        "<p>" + L("Skróty, zasady i lista kontrolna w jednym miejscu. Wszystkie ćwiczenia wykonujesz w prawdziwym PowerPointie — ta strona jest do podglądu podczas pracy.", "Shortcuts, rules and a checklist in one place. Every exercise happens in real PowerPoint — this page is for glancing at while you work.") + "</p></div>" +
      "</div>" +

      '<div class="cheat-grid">' +
        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Skróty, które musisz znać", "Shortcuts to know by heart") + '</h2><span class="panel-link">' + L("klawiatura", "keyboard") + "</span></div>" +
          '<div class="panel-body">' + rows([
            [L("Nowy slajd", "New slide"), "<kbd>Ctrl</kbd> + <kbd>M</kbd>"],
            [L("Duplikuj slajd", "Duplicate slide"), "<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>D</kbd>"],
            [L("Duplikuj obiekt", "Duplicate object"), "<kbd>Ctrl</kbd> + <kbd>D</kbd>"],
            [L("Kopiuj formatowanie", "Copy formatting"), "<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>"],
            [L("Wklej formatowanie", "Paste formatting"), "<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd>"],
            [L("Grupuj / rozgrupuj", "Group / ungroup"), "<kbd>Ctrl</kbd> + <kbd>G</kbd> / <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>G</kbd>"],
            [L("Okienko zaznaczania", "Selection Pane"), "<kbd>Alt</kbd> + <kbd>F10</kbd>"],
            [L("Pokaz od początku / od slajdu", "Show from start / current"), "<kbd>F5</kbd> / <kbd>Shift</kbd> + <kbd>F5</kbd>"]
          ]) + "</div>" +
        "</div>" +

        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Nawigacja w pokazie", "Navigation in a show") + '</h2><span class="panel-link">' + L("na żywo", "live") + "</span></div>" +
          '<div class="panel-body">' + rows([
            [L("Dalej / wstecz", "Next / previous"), "<kbd>→</kbd> / <kbd>←</kbd>"],
            [L("Skok do slajdu", "Jump to slide"), L("numer + <kbd>Enter</kbd>", "number + <kbd>Enter</kbd>")],
            [L("Czarny / biały ekran", "Black / white screen"), "<kbd>B</kbd> / <kbd>W</kbd>"],
            [L("Widok wszystkich slajdów", "See all slides"), "<kbd>G</kbd>"],
            [L("Laser", "Laser pointer"), "<kbd>Ctrl</kbd> + <kbd>L</kbd>"],
            [L("Pisak", "Pen"), "<kbd>Ctrl</kbd> + <kbd>P</kbd>"],
            [L("Wyczyść atrament", "Clear ink"), "<kbd>E</kbd>"],
            [L("Koniec pokazu", "End the show"), "<kbd>Esc</kbd>"]
          ]) + "</div>" +
        "</div>" +

        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Typografia i siatka", "Typography and grid") + '</h2><span class="panel-link">' + L("wygląd", "look") + "</span></div>" +
          '<div class="panel-body">' + rows([
            [L("Kroje pisma", "Typefaces"), L("maks. 2 rodziny", "max. 2 families")],
            [L("Rozmiary", "Sizes"), L("4 poziomy: 54 / 36 / 24 / 18 pt", "4 levels: 54 / 36 / 24 / 18 pt")],
            [L("Treść", "Body copy"), L("od 18–20 pt", "18–20 pt and up")],
            [L("Interlinia", "Line spacing"), "1,0–1,2"],
            [L("Odstęp po akapicie", "Space after"), "6–12 pt"],
            [L("Wyrównanie", "Alignment"), L("do lewej", "left")],
            [L("Marginesy", "Margins"), L("min. 1,5 cm", "at least 0.6 in")],
            [L("Długość linii", "Line length"), L("45–75 znaków", "45–75 characters")]
          ]) + "</div>" +
        "</div>" +

        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Zasady dobrego slajdu", "Rules of a good slide") + '</h2><span class="panel-link">' + L("treść", "content") + "</span></div>" +
          '<div class="panel-body"><ul class="clean-list">' +
            "<li>" + L("Jedna myśl na slajd — jeśli potrzebujesz dwóch, zrób dwa slajdy.", "One idea per slide — if you need two, make two slides.") + "</li>" +
            "<li>" + L("Tytuł mówi, co wynika z danych — nie „Wyniki”, ale „Sprzedaż wzrosła o 18%”.", "The title carries the takeaway — not “Results”, but “Sales grew 18%”.") + "</li>" +
            "<li>" + L("Maksymalnie 6 punktów w liście; resztę przenieś do notatek.", "At most 6 bullets; move the rest into the notes.") + "</li>" +
            "<li>" + L("Każdy element ma powód, by być na slajdzie. Ozdoby bez funkcji usuwaj.", "Every element must earn its place. Remove decoration without a function.") + "</li>" +
            "<li>" + L("Kolor akcentu służy do podkreślenia jednej rzeczy, nie do dekoracji.", "The accent colour highlights one thing — it is not decoration.") + "</li>" +
            "<li>" + L("Zdjęcia w proporcjach, ikony z jednej rodziny, wykresy bez zbędnych efektów.", "Photos in proportion, icons from one family, charts without clutter.") + "</li>" +
          "</ul></div>" +
        "</div>" +

        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Dane i wykresy", "Data and charts") + '</h2><span class="panel-link">' + L("dowody", "evidence") + "</span></div>" +
          '<div class="panel-body">' + rows([
            [L("Kolumnowy", "Column"), L("porównanie kategorii", "compare categories")],
            [L("Liniowy", "Line"), L("trend w czasie", "trend over time")],
            [L("Kołowy", "Pie"), L("udział, 2–5 segmentów", "share, 2–5 segments")],
            [L("Kaskadowy", "Waterfall"), L("składniki sumy", "how parts add up")],
            [L("Oś wartości", "Value axis"), L("zawsze od zera", "always from zero")],
            [L("Etykiety", "Labels"), L("tylko potrzebne", "only what is needed")],
            [L("Źródło", "Source"), L("zawsze pod wykresem", "always under the chart")],
            [L("Legenda", "Legend"), L("usuwaj przy 1 serii", "drop with one series")]
          ]) + "</div>" +
        "</div>" +

        '<div class="panel">' +
          '<div class="panel-head"><h2>' + L("Lista kontrolna przed pokazem", "Pre-show checklist") + '</h2><span class="panel-link">' + L("zanim wejdziesz", "before you go on") + "</span></div>" +
          '<div class="panel-body"><ul class="clean-list">' +
            "<li>" + L("Plik .pptx i kopia PDF na pendrive oraz w chmurze.", ".pptx and a PDF copy on USB and in the cloud.") + "</li>" +
            "<li>" + L("Wideo i audio odtworzone raz w całości na docelowym sprzęcie.", "Video and audio played once end-to-end on the target machine.") + "</li>" +
            "<li>" + L("Sprawdzone ułatwienia dostępu: tytuły, alt text, kontrast.", "Accessibility checked: titles, alt text, contrast.") + "</li>" +
            "<li>" + L("Tryb prezentera i właściwy ekran wybrany.", "Presenter View on and the right display selected.") + "</li>" +
            "<li>" + L("Slajdy zapasowe ukryte, ale gotowe (numer + Enter).", "Backup slides hidden but ready (number + Enter).") + "</li>" +
            "<li>" + L("Zegar włączony, telefon wyciszony, woda pod ręką.", "Timer on, phone silenced, water within reach.") + "</li>" +
          "</ul></div>" +
        "</div>" +
      "</div>";
  }

  /* ============================================================
     ODZNAKI
     ============================================================ */
  function renderBadges() {
    setCrumbs([{ label: L("Odznaki", "Badges") }]);
    const xp = computeXP();
    const lvl = levelInfo(xp);
    const unlocked = D.achievements.filter((a) => isUnlocked(a));

    viewEl.innerHTML =
      '<div class="page-head">' +
        '<div><div class="eyebrow" style="margin-bottom:14px">' + L("Postęp", "Progress") + "</div>" +
        "<h1>" + L("Odznaki i <em>poziomy.</em>", "Badges and <em>levels.</em>") + "</h1>" +
        "<p>" + L("Postęp zapisuje się lokalnie w przeglądarce. Wracasz w każdej chwili — na tym samym urządzeniu.", "Progress is saved locally in your browser. Return any time — on the same device.") + "</p></div>" +
        '<div class="head-actions"><span class="chip">' + unlocked.length + " / " + D.achievements.length + " " + L("odznak", "badges") + "</span></div>" +
      "</div>" +

      '<div class="panel" style="margin-bottom:22px">' +
        '<div class="panel-head"><h2>' + L("Drabinka poziomów", "Level ladder") + '</h2><span class="panel-link">' + xp + " XP</span></div>" +
        '<div class="panel-body"><div class="level-ladder">' +
          LEVELS.map((l, i) => {
            const reached = xp >= l.min;
            return (
              '<div class="ladder-item ' + (i === lvl.index ? "is-current" : "") + " " + (reached ? "is-reached" : "") + '">' +
                '<span class="ladder-dot">' + (reached ? WI("check") : pad2(i + 1)) + "</span>" +
                '<span class="ladder-name">' + levelName(l) + "</span>" +
                '<span class="ladder-xp">' + l.min + " XP</span>" +
              "</div>"
            );
          }).join("") +
        "</div></div>" +
      "</div>" +

      '<div class="badge-grid">' +
        D.achievements.map((a) => {
          const open = isUnlocked(a);
          return (
            '<div class="badge-card ' + (open ? "is-unlocked" : "is-locked") + '">' +
              '<div class="badge-icon">' + WI(open ? a.icon : "lock") + "</div>" +
              "<h3>" + tx(a.title) + "</h3>" +
              "<p>" + tx(a.desc) + "</p>" +
              '<div class="badge-state">' + (open ? WI("check") + " " + L("Zdobyta", "Earned") : L("Do zdobycia", "To earn")) + "</div>" +
            "</div>"
          );
        }).join("") +
      "</div>";
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function renderNotFound() {
    setCrumbs([{ label: L("Nie znaleziono", "Not found") }]);
    viewEl.innerHTML =
      '<div class="empty-state" style="margin-top:60px">' + WI("compass") +
        "<h3>" + L("Ten adres prowadzi donikąd", "This address goes nowhere") + "</h3><p>" + L("Wróć do panelu nauki albo katalogu kursów.", "Return to the dashboard or the course catalog.") + "</p>" +
        '<a class="btn btn--primary" href="#/dashboard">' + L("Wróć do dashboardu", "Back to dashboard") + "</a>" +
      "</div>";
  }

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    return { view: parts[0] || "dashboard", param: parts[1] || "" };
  }

  function render(preserveScroll) {
    if (!viewEl) return;
    const y = window.scrollY;
    const route = parseRoute();
    appEl.classList.remove("is-menu-open");
    window.scrollTo(0, 0);

    switch (route.view) {
      case "dashboard": renderDashboard(); break;
      case "courses": renderCatalog(); break;
      case "path": renderPath(route.param); break;
      case "course": renderCourse(route.param); break;
      case "lesson": renderLesson(route.param); break;
      case "reference": renderReference(); break;
      case "cheatsheet": renderCheatsheet(); break;
      case "badges": renderBadges(); break;
      default: renderNotFound();
    }

    const sectionMap = {
      dashboard: "dashboard", courses: "courses", course: "courses", lesson: "courses",
      path: "courses", reference: "reference", cheatsheet: "cheatsheet", badges: "badges"
    };
    setActiveNav(sectionMap[route.view] || "dashboard");
    updateChrome();

    const staticTitles = {
      dashboard: L("Panel nauki", "Dashboard") + " — SLIDE",
      courses: L("Katalog kursów", "Course catalog") + " — SLIDE",
      reference: L("Kompendium", "Reference") + " — SLIDE",
      cheatsheet: L("Ściągawka", "Cheat sheet") + " — SLIDE",
      badges: L("Odznaki", "Badges") + " — SLIDE"
    };
    if (staticTitles[route.view]) {
      document.title = staticTitles[route.view];
    } else if (route.view === "path") {
      const path = pathById[route.param];
      document.title = path ? tx(path.title) + " — SLIDE" : L("Nie znaleziono", "Not found") + " — SLIDE";
    } else if (!/^(course|lesson)$/.test(route.view)) {
      document.title = L("Nie znaleziono", "Not found") + " — SLIDE";
    }

    if (preserveScroll) window.scrollTo(0, y);
  }

  /* ============================================================
     AKCJE
     ============================================================ */
  function toggleLessonCompletion(id) {
    const lesson = lessonById[id];
    if (!lesson) return;
    const beforeAch = unlockedSet();
    const beforeLvl = levelInfo(computeXP()).index;
    const course = courseById[lesson.courseId];
    const idx = state.completed.indexOf(id);
    const nowDone = idx === -1;
    if (nowDone) {
      state.completed.push(id);
      markToday();
    } else {
      state.completed.splice(idx, 1);
    }
    saveState();
    toast(nowDone
      ? "+" + lesson.xp + " XP · " + L("Ukończono: ", "Completed: ") + "<strong>" + tx(lesson.title) + "</strong>"
      : L("Cofnięto ukończenie lekcji", "Completion undone"));
    if (nowDone && courseStats(course).done === course.lessonOrder.length) {
      setTimeout(() => toast(L("Kurs ukończony: ", "Course completed: ") + "<strong>" + tx(course.title) + "</strong>"), 520);
    }
    updateChrome();
    celebrate(beforeAch, beforeLvl);
    render(true);
  }

  function setLang(next) {
    LANG = next === "en" ? "en" : "pl";
    window.SLIDE_LANG = LANG;
    try { localStorage.setItem(LANG_KEY, LANG); } catch (e) { /* ignore */ }
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", LANG);
      history.replaceState(null, "", url);
    } catch (e) { /* ignore */ }
    applyChromeLang();
    updateChrome();
    render(true);
  }

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest('[data-action="set-lang"]');
    if (langBtn) {
      e.preventDefault();
      setLang(langBtn.dataset.lang);
      return;
    }
    const menuBtn = e.target.closest('[data-action="menu"]');
    if (menuBtn) {
      appEl.classList.toggle("is-menu-open");
      return;
    }
    if (e.target.closest(".app-overlay")) {
      appEl.classList.remove("is-menu-open");
      return;
    }
    const toggle = e.target.closest('[data-action="toggle-lesson"]');
    if (toggle) {
      e.preventDefault();
      toggleLessonCompletion(toggle.dataset.lesson);
      return;
    }
    if (e.target.closest('[data-action="clear-filters"]')) {
      catalogState.path = "all";
      catalogState.level = "all";
      catalogState.q = "";
      render();
      return;
    }
    if (e.target.closest('[data-action="open-search"]')) {
      openPalette();
      return;
    }
    if (e.target.closest(".sidebar a")) {
      appEl.classList.remove("is-menu-open");
    }
    if (e.target.closest('[data-action="close-search"]') || e.target === paletteEl) {
      closePalette();
    }
  });

  /* ============================================================
     PALETA WYSZUKIWANIA
     ============================================================ */
  const paletteEl = document.getElementById("palette");
  const paletteInput = document.getElementById("paletteInput");
  const paletteResults = document.getElementById("paletteResults");
  let paletteItems = [];
  let paletteIndex = 0;

  function buildPalette(query) {
    const q = norm(query.trim());
    const items = [];
    D.courses.forEach((c) => {
      const hay = norm(tx(c.title) + " " + tx(c.subtitle) + " " + levelLabel(c.level));
      if (!q || hay.indexOf(q) !== -1) {
        items.push({ kind: L("Kurs", "Course"), label: tx(c.title), meta: levelLabel(c.level) + " · " + lessonsLabel(c.lessonOrder.length), href: "#/course/" + c.id, icon: "book" });
      }
    });
    allLessons.forEach((l) => {
      const course = courseById[l.courseId];
      const hay = norm(tx(l.title) + " " + tx(l.summary) + " " + tx(course.title));
      if (!q || hay.indexOf(q) !== -1) {
        items.push({ kind: L("Lekcja", "Lesson"), label: tx(l.title), meta: tx(course.title) + " · " + l.minutes + " min", href: "#/lesson/" + l.id, icon: "play" });
      }
    });
    API.forEach((entry) => {
      const hay = norm(tx(entry.sig) + " " + tx(entry.desc) + " " + tx(entry.kind) + " " + entry.cat);
      if (q && hay.indexOf(q) !== -1) {
        items.push({ kind: L("Kompendium", "Reference"), label: tx(entry.sig), meta: tx(entry.kind), href: "#/reference", icon: "code" });
      }
    });
    return items.slice(0, 18);
  }

  function renderPalette(query) {
    paletteItems = buildPalette(query);
    paletteIndex = 0;
    if (!paletteItems.length) {
      paletteResults.innerHTML = '<div class="palette-empty">' + L("Brak wyników. Spróbuj „wykres”, „Morph” albo „wzorzec”.", "No results. Try “chart”, “Morph” or “master”.") + "</div>";
      return;
    }
    paletteResults.innerHTML = paletteItems.map((item, i) => (
      '<a class="palette-item ' + (i === 0 ? "is-selected" : "") + '" data-palette-index="' + i + '" href="' + item.href + '">' +
        '<span class="pi-icon">' + WI(item.icon) + "</span>" +
        "<span>" + item.label + "</span>" +
        '<span class="pi-meta">' + item.kind + " · " + item.meta + "</span>" +
      "</a>"
    )).join("");
  }

  function setPaletteSelection(index) {
    const items = $$(".palette-item", paletteResults);
    if (!items.length) return;
    paletteIndex = (index + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("is-selected", i === paletteIndex));
    items[paletteIndex].scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    if (!paletteEl) return;
    paletteEl.classList.add("is-open");
    paletteInput.value = "";
    renderPalette("");
    setTimeout(() => paletteInput.focus(), 30);
  }

  function closePalette() {
    if (!paletteEl) return;
    paletteEl.classList.remove("is-open");
  }

  if (paletteInput) {
    paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));
    paletteInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setPaletteSelection(paletteIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setPaletteSelection(paletteIndex - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (paletteItems[paletteIndex]) {
          location.hash = paletteItems[paletteIndex].href.replace(/^#/, "");
          closePalette();
        }
      }
    });
  }

  if (paletteResults) {
    paletteResults.addEventListener("click", (e) => {
      if (e.target.closest(".palette-item")) closePalette();
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteEl.classList.contains("is-open")) closePalette();
      else openPalette();
      return;
    }
    if (e.key === "/" && !typing && !paletteEl.classList.contains("is-open")) {
      e.preventDefault();
      openPalette();
      return;
    }
    if (e.key === "Escape") {
      closePalette();
      appEl.classList.remove("is-menu-open");
    }
  });

  /* ============================================================
     START
     ============================================================ */
  applyChromeLang();
  $$("[data-icon]").forEach((el) => { el.innerHTML = WI(el.dataset.icon); });
  if (!location.hash) {
    try { history.replaceState(null, "", "#/dashboard"); } catch (err) { location.hash = "#/dashboard"; }
  }
  window.addEventListener("hashchange", () => render());
  render();

})();
