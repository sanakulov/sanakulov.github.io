/* Vitalii Sanakulov - personal site
   Small, dependency-free. Progressive enhancement only. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Year ----
  var yearEls = document.querySelectorAll("[data-year]");
  var y = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = y; });

  // ---- i18n (EN / RU) ----
  // HTML ships in Russian; JS applies the visitor's saved language.
  // Values may contain inline markup (they are authored here, not user input).
  var SUPPORTED = ["en", "ru"];
  var DEFAULT_LANG = "ru";
  var STORE_KEY = "site-lang";

  var I18N = {
    en: {
      skip: "Skip to content",
      brand: "Vitalii Sanakulov",
      heroTitle: "Vitalii<br>Sanakulov",
      heroLead: "Analyst-developer at Yandex working with data, processes, and LLM-powered automation. Writing about the 20% of actions that drive 80% of the results.",
      projectLead: "Small changes that make everyday life easier.",
      projectStart: "Start here",
      projectLink: "80 / 20 on Telegram",
      pcTitle: "Contacts",
      tgMeta: "Direct messages",
      liMeta: "Work history",
      emailTitle: "Email",
      emailMeta: "For anything longer",
      footName: "Vitalii Sanakulov",
      _home: "Vitalii Sanakulov, home",
      _portrait: "Portrait of Vitalii Sanakulov",
      _title: "Vitalii Sanakulov · Analyst-developer",
      _desc: "Vitalii Sanakulov, analyst-developer at Yandex and author of 80 / 20, personal notes on making everyday life easier."
    },
    ru: {
      skip: "К содержанию",
      brand: "Виталий Санакулов",
      heroTitle: "Виталий<br>Санакулов",
      heroLead: "Аналитик-разработчик в Яндексе. Работаю с данными, процессами и автоматизацией на базе LLM. Пишу о 20% действий, которые дают 80% результата.",
      projectLead: "Небольшие изменения, которые делают жизнь проще.",
      projectStart: "С чего начать",
      projectLink: "80 / 20 в Telegram",
      pcTitle: "Контакты",
      tgMeta: "Личные сообщения",
      liMeta: "Опыт работы",
      emailTitle: "Почта",
      emailMeta: "Для писем подлиннее",
      footName: "Виталий Санакулов",
      _home: "Виталий Санакулов, главная",
      _portrait: "Портрет Виталия Санакулова",
      _title: "Виталий Санакулов · Аналитик-разработчик",
      _desc: "Виталий Санакулов, аналитик-разработчик в Яндексе и автор 80 / 20. Личный опыт о том, как сделать повседневную жизнь проще."
    }
  };

  var i18nEls = document.querySelectorAll("[data-i18n]");
  var langBtns = document.querySelectorAll(".lang__btn");
  var descEl = document.querySelector('meta[name="description"]');
  var brandLink = document.querySelector(".brand");
  var portrait = document.querySelector(".hero__portrait img");

  function storedLang() {
    try {
      var v = localStorage.getItem(STORE_KEY);
      return SUPPORTED.indexOf(v) > -1 ? v : null;
    } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) < 0) lang = DEFAULT_LANG;
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    i18nEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.title = dict._title;
    if (descEl) descEl.setAttribute("content", dict._desc);
    if (brandLink) brandLink.setAttribute("aria-label", dict._home);
    if (portrait) portrait.alt = dict._portrait;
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

  applyLang(storedLang() || DEFAULT_LANG);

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
