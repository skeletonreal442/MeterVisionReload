/* Browser host shim: mimics meter_vision.cpp WebView message protocol for site preview. */
(function () {
  var DEFS = [0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0];
  var LO = [-1, -0.5, 0.5, -1, -1, -1, -1, 0.5, 0.5, 0.5, 0, -180];
  var HI = [1, 0.5, 2, 1, 1, 1, 1, 1.5, 1.5, 1.5, 2, 180];
  var SECTIONS = [[0, 1, 3, 4], [10, 11, 5, 6], [2, 7, 8, 9]];
  var PRESET_NAMES = ["Custom", "Forest", "Winter", "Desert", "Night"];
  var PRESET_SETS = [
    {},
    { 0: 0.1, 1: -0.02, 10: 1.16, 11: -25, 2: 1.06 },
    { 0: 0.24, 1: 0.05, 10: 0.8, 11: 15, 2: 1.12 },
    { 0: 0.16, 1: 0.02, 10: 1.2, 11: 10, 2: 1.08 },
    { 0: -0.2, 1: 0.1, 10: 1.4, 11: -40, 2: 1.2 }
  ];

  function clone(a) { return a.slice(); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var vals = clone(DEFS);
  var custom = clone(DEFS);
  var sel = 0;
  var enabled = true;
  var sound = true;
  var autorun = false;
  var unsaved = false;
  var status = "Фильтр применён";
  var statusColor = "#28dc78";
  var statusVersion = 1;
  var profs = [];
  var profVals = [];
  var bindings = [
    { mods: 3, key: 84 },
    { mods: 3, key: 49 },
    { mods: 3, key: 50 },
    { mods: 3, key: 51 },
    { mods: 3, key: 52 },
    { mods: 3, key: 53 }
  ];
  var openModal = "";
  var closeModal = false;
  var listeners = [];

  function locked() { return sel >= 1 && sel < 5; }

  function setStatus(text, color) {
    statusVersion += 1;
    status = text;
    statusColor = color || "#28dc78";
    push();
  }

  function push() {
    var msg = {
      vals: clone(vals),
      sel: sel,
      enabled: enabled,
      sound: sound,
      autorun: autorun,
      unsaved: unsaved,
      status: status,
      statusColor: statusColor,
      statusVersion: statusVersion,
      profs: profs.slice(),
      bindings: bindings.map(function (b) { return { mods: b.mods, key: b.key }; })
    };
    if (closeModal) msg.closeModal = true;
    if (openModal) msg.openModal = openModal;
    closeModal = false;
    openModal = "";
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i]({ data: msg }); } catch (e) {}
    }
  }

  function touchOwner() {
    if (sel >= 100) unsaved = true;
    else {
      custom = clone(vals);
      sel = 0;
    }
  }

  function denied() {
    setStatus("«" + PRESET_NAMES[sel] + "» нельзя менять: выберите Custom или свой профиль", "#ff6464");
  }

  function applyPreset(idx) {
    if (idx < 0 || idx > 4) return;
    if (idx === 0) vals = clone(custom);
    else {
      vals = clone(DEFS);
      var set = PRESET_SETS[idx];
      Object.keys(set).forEach(function (k) { vals[+k] = set[k]; });
    }
    sel = idx;
    unsaved = false;
    setStatus("Профиль «" + PRESET_NAMES[idx] + "» применён");
  }

  function applyProf(i) {
    if (i < 0 || i >= profs.length) return;
    vals = clone(profVals[i]);
    sel = 100 + i;
    unsaved = false;
    setStatus("Профиль «" + profs[i] + "» применён");
  }

  function handle(o) {
    if (!o || !o.c) return;
    var c = o.c;

    if (c === "ready") { push(); return; }
    if (c === "hover" || c === "drag" || c === "click" || c === "minimize" || c === "close" || c === "dragEnd" || c === "captureBind") return;

    if (c === "toggle") {
      enabled = !enabled;
      setStatus(enabled ? "Фильтр применён" : "Фильтр выключен", enabled ? "#28dc78" : "#6e7e94");
      return;
    }

    if (c === "sound") {
      sound = !sound;
      push();
      return;
    }

    if (c === "autorun") {
      autorun = !autorun;
      setStatus(autorun ? "Автозапуск включён" : "Автозапуск выключен", autorun ? "#28dc78" : "#6e7e94");
      return;
    }

    if (c === "preset") { applyPreset(+o.i); return; }
    if (c === "prof") { applyProf(+o.i); return; }

    if (c === "set") {
      var i = +o.i;
      if (i < 0 || i >= DEFS.length) return;
      if (locked()) { denied(); return; }
      vals[i] = clamp(+o.v, LO[i], HI[i]);
      touchOwner();
      push();
      return;
    }

    if (c === "reset") {
      i = +o.i;
      if (i < 0 || i >= DEFS.length) return;
      if (locked()) { denied(); return; }
      vals[i] = DEFS[i];
      touchOwner();
      setStatus("Параметр сброшен", "#6e7e94");
      return;
    }

    if (c === "resetSec") {
      var s = +o.s;
      if (s < 0 || s > 2) return;
      if (locked()) { denied(); return; }
      SECTIONS[s].forEach(function (p) { vals[p] = DEFS[p]; });
      touchOwner();
      setStatus("Секция сброшена", "#6e7e94");
      return;
    }

    if (c === "resetAll") {
      vals = clone(DEFS);
      custom = clone(DEFS);
      sel = 0;
      unsaved = false;
      setStatus("Все параметры сброшены");
      return;
    }

    if (c === "compare") {
      if (!o.on) setStatus("Фильтр применён");
      return;
    }

    if (c === "save") {
      if (sel >= 100 && sel - 100 < profs.length) {
        profVals[sel - 100] = clone(vals);
        unsaved = false;
        setStatus("Профиль «" + profs[sel - 100] + "» сохранён");
      } else {
        openModal = "create";
        push();
      }
      return;
    }

    if (c === "create") {
      var n = String(o.n || "").trim();
      if (!n) { setStatus("Введите название профиля", "#ff6464"); return; }
      if (profs.indexOf(n) >= 0) { setStatus("Профиль с таким названием уже есть", "#ff6464"); return; }
      profs.push(n);
      profVals.push(clone(vals));
      bindings.push({ mods: 0, key: 0 });
      sel = 100 + (profs.length - 1);
      unsaved = false;
      closeModal = true;
      setStatus("Профиль «" + n + "» создан");
      return;
    }

    if (c === "rename") {
      i = +o.i;
      n = String(o.n || "").trim();
      if (i < 0 || i >= profs.length || !n) return;
      if (profs.indexOf(n) >= 0 && profs[i] !== n) { setStatus("Профиль с таким названием уже есть", "#ff6464"); return; }
      profs[i] = n;
      setStatus("Профиль переименован");
      return;
    }

    if (c === "delete") {
      i = +o.i;
      if (i < 0 || i >= profs.length) return;
      var name = profs[i];
      profs.splice(i, 1);
      profVals.splice(i, 1);
      bindings.splice(6 + i, 1);
      if (sel === 100 + i) { vals = clone(custom); sel = 0; unsaved = false; }
      else if (sel > 100 + i) sel -= 1;
      closeModal = true;
      setStatus("Профиль «" + name + "» удалён", "#6e7e94");
      return;
    }

    if (c === "bind") {
      i = +o.i;
      if (i < 0 || i >= bindings.length) return;
      bindings[i] = { mods: +o.mods || 0, key: +o.key || 0 };
      setStatus("Бинд сохранён");
      return;
    }
  }

  window.chrome = window.chrome || {};
  window.chrome.webview = {
    postMessage: function (o) { handle(o); },
    addEventListener: function (type, fn) {
      if (type === "message" && typeof fn === "function") listeners.push(fn);
    }
  };
})();

/* Hide system cursor; drive the ONE site cursor via parent postMessage. */
(function () {
  if (window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  if (window.parent === window) return;

  var style = document.createElement("style");
  style.textContent =
    "html,body,button,.preset,.track,.val,.chip,.binding-key,.ibtn,.power,.cap,.btn,.create,.dock,.rreset,.sec-reset,.autorun,.acts button,.hk{cursor:none!important}";
  document.documentElement.appendChild(style);

  var hoverSel = "button,a,.preset,.track,.val,.chip,.binding-key,.ibtn,.power,.cap,.btn,.create,.dock,.rreset,.sec-reset,.autorun,.acts button,.hk,.lock";

  function send(payload) {
    try { window.parent.postMessage(payload, "*"); } catch (e) {}
  }

  document.addEventListener("mousemove", function (e) {
    var hover = !!(e.target.closest && e.target.closest(hoverSel));
    send({ source: "mv-ui", type: "cursor", x: e.clientX, y: e.clientY, hover: hover });
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    send({ source: "mv-ui", type: "cursor-leave" });
  });

  document.addEventListener("mousedown", function () {
    send({ source: "mv-ui", type: "cursor-down" });
  });
  document.addEventListener("mouseup", function () {
    send({ source: "mv-ui", type: "cursor-up" });
  });
})();
