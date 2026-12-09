(function () {
  var KEY = "mv-lang";
  var dict = {
    ru: {
      "nav.preview": "Превью",
      "nav.faq": "FAQ",
      "nav.download": "Скачать",
      "nav.lang": "Язык",
      "meta.home": "Meter Vision Reload — фильтр цвета экрана для Windows.",
      "meta.faq": "Частые вопросы про Meter Vision Reload.",
      "meta.download": "Скачать Meter Vision Reload для Windows.",
      "meta.preview": "Превью интерфейса Meter Vision Reload.",
      "meta.authors": "Авторы Meter Vision.",
      "home.ver": "{v} Reload · Windows",
      "home.lead": "Мы релоаднули наш платный проект и сделали то же самое, только бесплатно. В некоторых местах даже лучше — быстрее, чище и удобнее.",
      "home.download": "Скачать Reload",
      "home.preview": "Смотреть интерфейс",
      "home.featuresLabel": "Возможности",
      "home.featuresTitle": "Что меняет Meter Vision",
      "home.featuresLead": "Цвет экрана, профили, запуск и одно ограничение, о котором лучше знать заранее.",
      "home.f1Title": "Свет и тон",
      "home.f1Text": "Яркость, контраст, тени и светлые участки. Картинка остаётся читаемой в тёмных и ярких сценах.",
      "home.f2Title": "Цветовая палитра",
      "home.f2Text": "Насыщенность, оттенок, температура и тон. Экран можно сделать теплее, холоднее или спокойнее.",
      "home.f3Title": "Гамма и каналы",
      "home.f3Text": "Красный, зелёный и синий каналы настраиваются отдельно. Гамма правит общую яркость полутонов.",
      "home.f4Title": "Профили и клавиши",
      "home.f4Text": "Forest, Winter, Desert, Night и свои наборы. Нужный профиль включается горячей клавишей.",
      "home.f5Title": "Античит",
      "home.f5Text": "Фильтр не даёт игрового преимущества. Античит всё равно может принять смену картинки за чит.",
      "home.communityLabel": "Discord",
      "home.communityTitle": "Отзывчивое и доброе комьюнити",
      "home.communityLead": "Заходи в Discord — там всегда рады помочь. Особенно если спросить не вовремя.",
      "home.communityFlip": "Перевернуть скриншот",
      "home.communityAlt1": "Пример общения в Discord Meter Vision",
      "home.communityAlt2": "Ещё один пример общения в Discord Meter Vision",
      "home.communityCta": "Зайти в Discord",
      "faq.label": "FAQ",
      "faq.title": "Частые вопросы",
      "faq.lead": "Коротко про установку, фильтр, профили и античит.",
      "faq.q1": "Что такое Meter Vision Reload?",
      "faq.a1": "Это бесплатный релоад нашего платного проекта: фильтр цвета всего экрана для Windows. Профили, горячие клавиши и полная цветокоррекция — быстрее, чище и удобнее.",
      "faq.q2": "Нужны ли драйверы?",
      "faq.a2": "Нет. Meter Vision работает через гамма-рампу дисплея Windows и WebView2 Runtime. Отдельные драйверы ставить не нужно.",
      "faq.q3": "Как переключать профили?",
      "faq.a3": "Встроенные профили: Custom, Forest, Winter, Desert, Night. Можно создать свои. По умолчанию: Ctrl+Alt+T — вкл/выкл фильтра, Ctrl+Alt+1–5 — профили. Привязки меняются в настройках.",
      "faq.q4": "Безопасно ли это для игр?",
      "faq.a4": "Meter Vision не является читом и не даёт никакого игрового преимущества — это только фильтр цвета экрана. Но античит всё равно может расценить изменение картинки как преимущество. Используйте на свой страх и риск.",
      "faq.q5": "Где скачать и куда писать?",
      "faq.a5": "Скачивание — на странице «Скачать». Вопросы и новости — в Discord: <a href=\"https://dsc.gg/meterclient\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--cyan)\">dsc.gg/meterclient</a>.",
      "dl.label": "Готово к запуску",
      "dl.title": "Поставь. Включи. Смотри иначе.",
      "dl.lead": "Meter Vision Reload — лёгкий exe для Windows. Профили, автозапуск, свои пресеты.",
      "dl.cta": "Скачать Meter Vision",
      "dl.meta": "Windows · WebView2 · v{v} Reload · GitHub Releases",
      "dl.busy": "Скачивание...",
      "dl.oldLabel": "Архив",
      "dl.oldTitle": "Старые билды",
      "dl.oldGet": "Скачать",
      "dl.oldLoading": "Загружаем билды…",
      "dl.oldEmpty": "Пока нет старых билдов.",
      "dl.changelog": "Changelog",
      "dl.changelogEmpty": "Без описания.",
      "preview.label": "Интерфейс",
      "preview.title": "Как выглядит Meter Vision",
      "preview.lead": "Окно программы целиком: профили, цветокоррекция и горячие клавиши.",
      "preview.alt": "Интерфейс Meter Vision Reload",
      "authors.label": "Скрытая вкладка",
      "authors.title": "Авторы MeterVision",
      "authors.lead": "Кто делал Meter Vision.",
      "authors.skeleton": "Автор проекта. Идея и программа.",
      "authors.cursor": "Сайт, программа",
      "authors.codex": "Программа",
      "authors.former": "Бывшие авторы",
      "authors.xxx": "Автор, идея проекта, программа",
      "authors.deepseek": "Программа",
      "authors.claude": "Программа",
      "footer.copy": "2026 • кто украдет и выдаст за свое тот пидор",
      "footer.authors": "Авторы"
    },
    en: {
      "nav.preview": "Preview",
      "nav.faq": "FAQ",
      "nav.download": "Download",
      "nav.lang": "Language",
      "meta.home": "Meter Vision Reload — a screen color filter for Windows.",
      "meta.faq": "FAQ about Meter Vision Reload.",
      "meta.download": "Download Meter Vision Reload for Windows.",
      "meta.preview": "Meter Vision Reload UI preview.",
      "meta.authors": "Meter Vision authors.",
      "home.ver": "{v} Reload · Windows",
      "home.lead": "We reloaded our paid project and shipped the same thing — free. In some places it’s even better: faster, cleaner, easier.",
      "home.download": "Download Reload",
      "home.preview": "See the UI",
      "home.featuresLabel": "Features",
      "home.featuresTitle": "What Meter Vision changes",
      "home.featuresLead": "Screen color, profiles, startup — and one limit you should know about.",
      "home.f1Title": "Light & tone",
      "home.f1Text": "Brightness, contrast, shadows and highlights. The picture stays readable in dark and bright scenes.",
      "home.f2Title": "Color palette",
      "home.f2Text": "Saturation, hue, temperature and tone. Warmer, cooler, or calmer — your call.",
      "home.f3Title": "Gamma & channels",
      "home.f3Text": "Red, green and blue channels adjust separately. Gamma tunes overall midtone brightness.",
      "home.f4Title": "Profiles & hotkeys",
      "home.f4Text": "Forest, Winter, Desert, Night and your own sets. Switch profiles with a hotkey.",
      "home.f5Title": "Anti-cheat",
      "home.f5Text": "The filter gives no gameplay edge. Anti-cheat may still treat a visual change as a cheat.",
      "home.communityLabel": "Discord",
      "home.communityTitle": "Responsive and kind community",
      "home.communityLead": "Jump into Discord — always happy to help. Especially if you ask at the worst time.",
      "home.communityFlip": "Flip screenshot",
      "home.communityAlt1": "Example chat from Meter Vision Discord",
      "home.communityAlt2": "Another example from Meter Vision Discord",
      "home.communityCta": "Join Discord",
      "faq.label": "FAQ",
      "faq.title": "Frequently asked",
      "faq.lead": "Short answers on install, the filter, profiles and anti-cheat.",
      "faq.q1": "What is Meter Vision Reload?",
      "faq.a1": "A free reload of our paid project: a full-screen color filter for Windows. Profiles, hotkeys and full color correction — faster, cleaner, easier.",
      "faq.q2": "Do I need drivers?",
      "faq.a2": "No. Meter Vision uses the Windows display gamma ramp and WebView2 Runtime. No extra drivers.",
      "faq.q3": "How do I switch profiles?",
      "faq.a3": "Built-in: Custom, Forest, Winter, Desert, Night. You can make your own. Defaults: Ctrl+Alt+T toggles the filter, Ctrl+Alt+1–5 switch profiles. Remap in settings.",
      "faq.q4": "Is it safe for games?",
      "faq.a4": "Meter Vision is not a cheat and gives no gameplay advantage — it’s only a screen color filter. Anti-cheat may still treat a visual change as an advantage. Use at your own risk.",
      "faq.q5": "Where to download / ask questions?",
      "faq.a5": "Download is on the Download page. Questions and news — Discord: <a href=\"https://dsc.gg/meterclient\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--cyan)\">dsc.gg/meterclient</a>.",
      "dl.label": "Ready to run",
      "dl.title": "Install. Enable. See differently.",
      "dl.lead": "Meter Vision Reload — a light Windows exe. Profiles, autostart, your own presets.",
      "dl.cta": "Download Meter Vision",
      "dl.meta": "Windows · WebView2 · v{v} Reload · GitHub Releases",
      "dl.busy": "Downloading...",
      "dl.oldLabel": "Archive",
      "dl.oldTitle": "Older builds",
      "dl.oldGet": "Download",
      "dl.oldLoading": "Loading builds…",
      "dl.oldEmpty": "No older builds yet.",
      "dl.changelog": "Changelog",
      "dl.changelogEmpty": "No release notes.",
      "preview.label": "Interface",
      "preview.title": "How Meter Vision looks",
      "preview.lead": "The full app window: profiles, color correction and hotkeys.",
      "preview.alt": "Meter Vision Reload interface",
      "authors.label": "Hidden page",
      "authors.title": "MeterVision authors",
      "authors.lead": "Who made Meter Vision.",
      "authors.skeleton": "Project author. Idea and app.",
      "authors.cursor": "Website, app",
      "authors.codex": "App",
      "authors.former": "Former authors",
      "authors.xxx": "Author, project idea, app",
      "authors.deepseek": "App",
      "authors.claude": "App",
      "footer.copy": "2026 • steal this and claim it as yours and you're a dick",
      "footer.authors": "Authors"
    }
  };

  function getLang() {
    try {
      var s = localStorage.getItem(KEY);
      if (s === "en" || s === "ru") return s;
    } catch (e) {}
    return "ru";
  }

  function saveLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  function t(lang, key) {
    var pack = dict[lang] || dict.ru;
    if (pack[key] != null) return pack[key];
    if (dict.ru[key] != null) return dict.ru[key];
    return null;
  }

  function fillVersion(fmt) {
    var v = window.__mvVersion || "1.2";
    return String(fmt || "").replace(/\{v\}/g, v);
  }

  function apply(lang) {
    if (lang !== "en" && lang !== "ru") lang = "ru";
    document.documentElement.lang = lang === "en" ? "en" : "ru";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(lang, key);
      if (val == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n-aria"));
      if (val != null) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var val = t(lang, el.getAttribute("data-i18n-alt"));
      if (val != null) el.setAttribute("alt", val);
    });

    document.querySelectorAll("[data-i18n-version]").forEach(function (el) {
      var fmt = t(lang, el.getAttribute("data-i18n-version"));
      if (fmt == null) return;
      el.setAttribute("data-version", fmt);
      el.textContent = fillVersion(fmt);
    });

    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var page = document.body && document.body.getAttribute("data-page");
      if (page) {
        var m = t(lang, "meta." + page);
        if (m) meta.setAttribute("content", m);
      }
    }

    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    document.querySelectorAll(".lang-switch").forEach(function (box) {
      var label = t(lang, "nav.lang");
      if (label) box.setAttribute("aria-label", label);
    });

    window.__mvLang = lang;
    document.dispatchEvent(new CustomEvent("mv:lang", { detail: { lang: lang } }));
  }

  function setLang(lang) {
    saveLang(lang);
    apply(lang);
  }

  function boot() {
    apply(getLang());
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.MV_I18N = {
    get: getLang,
    set: setLang,
    apply: apply,
    t: function (key) { return t(getLang(), key); }
  };
})();
