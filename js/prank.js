/* Visual-only «ВАС ЗАМЕТИЛИ» WinLocker parody — launch like the YT video, then lock. */
(function () {
  var heroEye = document.getElementById("heroEye");
  if (!heroEye) return;

  var REAPER = [
    "                          ...",
    "                        ;::::;",
    "                      ;::::; :;",
    "                    ;:::::'   :;",
    "                   ;:::::;     ;.",
    "                  ,:::::'       ;           OOO\\",
    "                  ::::::;       ;          OOOOO\\",
    "                  ;:::::;       ;         OOOOOOOO",
    "                 ,;::::::;     ;'         / OOOOOOO",
    "               ;:::::::::`. ,,,;.        /  / DOOOOOO",
    "             .';:::::::::::::::::;,     /  /     DOOOO",
    "            ,::::::;::::::;;;;::::;,   /  /        DOOO",
    "           ;`::::::`'::::::;;;::::: ,#/  /          DOOO",
    "           :`:::::::`;::::::;;::: ;::#  /            DOOO",
    "           ::`:::::::`;:::::::: ;::::# /              DOO",
    "           `:`:::::::`;:::::: ;::::::#/               DOO",
    "            :::`:::::::`;;  ;:::::::::##                OO",
    "            ::::`:::::::`;::::::::;:::#                OO",
    "             `:::::`::::::::::::;'`:;::#                O",
    "              `:::::`::::::::;' /  / `:#",
    "               ::::::`:::::;'  /  /   `#",
    ""
  ];

  var BOOT = [
    "Booting Windows . . .",
    "Boot error: 0x03527737",
    "Boot error: 0x0266712",
    "Boot error: 0x02897593",
    "Boot error: 0x01447812",
    "Boot error: 0x0150974",
    "Boot error: 0x03873700",
    "Boot error: 0x0700882",
    "Boot error: 0x03803618",
    "Memory section at address 0x0424* is locked!",
    "Service UXCryptor started.",
    "",
    " * Windows blocked!"
  ];

  var clicks = 0;
  var clickTimer = 0;
  var open = false;
  var el = null;
  var victimId = "10-A" + Math.random().toString(16).slice(2, 14).toUpperCase();

  function isFs() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function goFs(node) {
    var req = node.requestFullscreen || node.webkitRequestFullscreen || node.msRequestFullscreen;
    if (!req) return;
    try {
      var p = req.call(node);
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function showStage(name) {
    if (!el) return;
    var stages = el.querySelectorAll(".prank-stage");
    for (var i = 0; i < stages.length; i++) {
      stages[i].classList.toggle("active", stages[i].getAttribute("data-stage") === name);
    }
  }

  async function typeInto(pre, lines, delay, redFrom) {
    for (var i = 0; i < lines.length; i++) {
      if (!open) return;
      if (redFrom != null && i >= redFrom) pre.classList.add("is-red");
      pre.textContent += lines[i] + "\n";
      await sleep(delay);
    }
  }

  function buildOverlay() {
    var overlay = document.createElement("div");
    overlay.className = "prank-overlay";
    overlay.id = "prankLocker";
    overlay.tabIndex = -1;
    overlay.innerHTML =
      /* LAUNCH 1: black — eye + ВАС ЗАМЕТИЛИ + boot log */
      '<div class="prank-stage prank-splash active" data-stage="splash">' +
        '<div class="prank-splash-inner">' +
          '<svg class="prank-eye" viewBox="0 0 120 56" aria-hidden="true">' +
            '<path d="M6 28 C30 6 90 6 114 28 C90 50 30 50 6 28 Z" fill="none" stroke="#fff" stroke-width="3.2"/>' +
            '<circle cx="60" cy="28" r="13" fill="#9a9a9a"/>' +
            '<circle cx="60" cy="28" r="6.5" fill="#000"/>' +
            '<circle cx="55" cy="24" r="2" fill="#fff"/>' +
          "</svg>" +
          '<div class="prank-splash-title">ВАС ЗАМЕТИЛИ</div>' +
        "</div>" +
        '<pre class="prank-pre" id="prankPre"></pre>' +
      "</div>" +
      /* LAUNCH 2: red ASCII reaper */
      '<div class="prank-stage prank-reaper" data-stage="reaper">' +
        '<pre class="prank-reaper-pre" id="prankReaperPre"></pre>' +
      "</div>" +
      /* AFTER launch: purple lock */
      '<div class="prank-stage prank-lock" data-stage="lock">' +
        '<div class="prank-lock-frame">' +
          '<div class="prank-lock-banner">Ваши файлы зашифрованы!</div>' +
          '<div class="prank-lock-body">' +
            '<div class="prank-lock-msg">' +
              "ТЫ БЫЛ ВЗЛОМАН. У ТЕБЯ <span id=\"prankSecs\">125</span> СЕКУНД, ЧТОБЫ ВОССТАНОВИТЬ ВСЕ ФАЙЛЫ" +
            "</div>" +
            '<div class="prank-lock-rule"></div>' +
            '<div class="prank-lock-contact">чтобы получить код, напиши &nbsp; youngerkiler &nbsp; (Discord)</div>' +
            '<div class="prank-code-wrap">' +
              '<div class="prank-code-label">Введите код разблокировки:</div>' +
              '<form class="prank-code-form" id="prankForm" autocomplete="off">' +
                '<input type="text" id="prankPass" maxlength="32" autocomplete="off" spellcheck="false">' +
              "</form>" +
            "</div>" +
            '<div class="prank-lock-foot">' +
              "<span>Current PC: KOMPUTER</span>" +
              '<button type="button" class="prank-enter" id="prankEnter">Enter [Ввод]</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="prank-id">ID: <span id="prankId"></span></div>' +
        '<div class="prank-warn" id="prankWarn">Замечена и остановлена попытка обмануть систему!</div>' +
      "</div>";
    return overlay;
  }

  function showWarn() {
    var warn = document.getElementById("prankWarn");
    if (!warn) return;
    warn.classList.add("show");
    clearTimeout(showWarn._t);
    showWarn._t = setTimeout(function () { warn.classList.remove("show"); }, 1600);
  }

  async function runSequence() {
    var pre = document.getElementById("prankPre");
    var reaperPre = document.getElementById("prankReaperPre");
    var idEl = document.getElementById("prankId");
    if (idEl) idEl.textContent = victimId;

    showStage("splash");
    await sleep(1400);
    if (!open) return;

    /* boot over splash — still launch, not lock yet */
    await typeInto(pre, BOOT, 85, 9);
    if (!open) return;
    await sleep(1000);

    /* red ASCII launch */
    showStage("reaper");
    await typeInto(reaperPre, REAPER, 40);
    if (!open) return;
    await sleep(900);

    /* ONLY NOW the purple «взломан» screen */
    showStage("lock");

    var left = 125;
    var secs = document.getElementById("prankSecs");
    var timerId = setInterval(function () {
      if (!open) { clearInterval(timerId); return; }
      left = Math.max(0, left - 1);
      if (secs) secs.textContent = String(left);
    }, 1000);

    function tryUnlock() {
      var inp = document.getElementById("prankPass");
      if (inp) inp.value = "";
      showWarn();
    }

    var form = document.getElementById("prankForm");
    var enter = document.getElementById("prankEnter");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        tryUnlock();
      });
    }
    if (enter) enter.addEventListener("click", tryUnlock);

    var pass = document.getElementById("prankPass");
    if (pass) setTimeout(function () { try { pass.focus(); } catch (e) {} }, 120);
  }

  function startPrank() {
    if (open) return;
    open = true;
    document.body.style.overflow = "hidden";
    el = buildOverlay();
    document.documentElement.appendChild(el);
    requestAnimationFrame(function () {
      el.classList.add("on");
      goFs(el);
      try { el.focus(); } catch (e) {}
      runSequence();
    });

    function trap(e) {
      var k = e.key || "";
      if (
        k === "Escape" || k === "F11" || k === "F5" ||
        (e.altKey && (k === "F4" || k === "Tab")) ||
        (e.ctrlKey && (k === "w" || k === "W" || k === "r" || k === "R"))
      ) {
        e.preventDefault();
        e.stopPropagation();
        if (el) goFs(el);
        return false;
      }
    }
    window.addEventListener("keydown", trap, true);
    window.addEventListener("keyup", trap, true);
    el.addEventListener("contextmenu", function (e) { e.preventDefault(); });

    function onFs() {
      if (!open || !el) return;
      if (!isFs()) setTimeout(function () { if (open && el) goFs(el); }, 60);
    }
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("webkitfullscreenchange", onFs);
  }

  var hit = document.querySelector(".hero-eye-wrap") || heroEye;
  hit.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    var now = Date.now();
    if (now - clickTimer > 1800) clicks = 0;
    clickTimer = now;
    clicks += 1;
    if (clicks >= 3) {
      clicks = 0;
      startPrank();
    }
  });
})();
