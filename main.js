/* Vitalii Sanakulov - personal site
   Small, dependency-free. Progressive enhancement only. */
(function () {
  "use strict";
  window.__siteInit = true;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Year ----
  var yearEls = document.querySelectorAll("[data-year]");
  var y = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = y; });

  // ---- i18n (EN / RU) ----
  // HTML ships in English; JS swaps text nodes tagged with [data-i18n].
  // Values may contain inline markup (they are authored here, not user input).
  var SUPPORTED = ["en", "ru"];
  var STORE_KEY = "site-lang";

  var I18N = {
    en: {
      skip: "Skip to content",
      brand: "Vitalii Sanakulov",
      eyebrow: 'Analytics<span class="sep">/</span>80 · 20',
      heroTitle: "Vitalii<br>Sanakulov",
      heroLead: "Analyst. I work with data and write about the twenty percent that drives eighty percent of the result.",
      cta: "Get in touch",
      aboutTitle: "About",
      aboutP1: "I care about the <strong>signal, not the noise</strong>: the few questions worth answering and the fewer numbers worth acting on. Most of my work is turning data into decisions.",
      aboutP2: "I post short notes on analytics in my channel <strong>80 / 20</strong>. This page collects my projects and the best ways to reach me.",
      pcTitle: "Projects and contacts",
      workChanMeta: "Analytics notes · Telegram channel",
      soonTitle: "More projects",
      soonMeta: "In progress",
      soonAddr: "soon",
      tgMeta: "Direct messages",
      liMeta: "Work history",
      emailTitle: "Email",
      emailMeta: "For anything longer",
      footName: "Vitalii Sanakulov",
      _title: "Vitalii Sanakulov · Analyst",
      _desc: "Vitalii Sanakulov. Analyst. Notes on data and the twenty percent that drives eighty percent of the result. Projects and links."
    },
    ru: {
      skip: "К содержанию",
      brand: "Виталий Санакулов",
      eyebrow: 'Аналитика<span class="sep">/</span>80 · 20',
      heroTitle: "Виталий<br>Санакулов",
      heroLead: "Аналитик. Работаю с данными и пишу про те двадцать процентов, что дают восемьдесят процентов результата.",
      cta: "Связаться",
      aboutTitle: "О себе",
      aboutP1: "Меня интересует <strong>не шум, а сигналы</strong>: вопросы, на которые действительно стоит отвечать, и показатели, на которые действительно стоит реагировать. Моя работа — превращать данные в решения.",
      aboutP2: "В канале <strong>«80 / 20»</strong> я делюсь короткими заметками об аналитике. Здесь — проекты и способы связаться со мной.",
      pcTitle: "Проекты и контакты",
      workChanMeta: "Заметки об аналитике · Telegram-канал",
      soonTitle: "Ещё проекты",
      soonMeta: "В процессе",
      soonAddr: "скоро",
      tgMeta: "Личные сообщения",
      liMeta: "Опыт работы",
      emailTitle: "Почта",
      emailMeta: "Для писем подлиннее",
      footName: "Виталий Санакулов",
      _title: "Виталий Санакулов · Аналитик",
      _desc: "Виталий Санакулов. Аналитик. Заметки о данных и о тех двадцати процентах, что дают восемьдесят процентов результата. Проекты и ссылки."
    }
  };

  var i18nEls = document.querySelectorAll("[data-i18n]");
  var langBtns = document.querySelectorAll(".lang__btn");
  var descEl = document.querySelector('meta[name="description"]');
  var brandLink = document.querySelector(".brand");

  function storedLang() {
    try {
      var v = localStorage.getItem(STORE_KEY);
      return SUPPORTED.indexOf(v) > -1 ? v : null;
    } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }
  function detectLang() {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      if (/^ru\b/i.test(list[i])) return "ru";
    }
    return "en";
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = "en";
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    i18nEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.title = dict._title;
    if (descEl) descEl.setAttribute("content", dict._desc);
    if (brandLink) brandLink.setAttribute("aria-label", dict.brand + ", home");
    langBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      saveLang(lang);
      applyLang(lang);
    });
  });

  applyLang(storedLang() || detectLang());

  // ---- Hero entrance ----
  var hero = document.querySelector(".hero");
  function loadHero() { if (hero) hero.classList.add("loaded"); }
  if (reduceMotion) { loadHero(); }
  else { requestAnimationFrame(function () { requestAnimationFrame(loadHero); }); }

  // ---- Scroll reveal ----
  var reveals = document.querySelectorAll(".reveal");
  function revealAll() { reveals.forEach(function (el) { el.classList.add("in"); }); }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    reveals.forEach(function (el, i) {
      // small stagger within a group by DOM order
      el.style.setProperty("--reveal-delay", (Math.min(i, 6) * 55) + "ms");
      io.observe(el);
    });
  }

  // ---- Smooth in-page anchors (respect reduced motion) ----
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });
})();
