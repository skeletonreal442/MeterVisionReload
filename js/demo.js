(function () {
  var PRESETS = {
    custom: {
      name: "Custom",
      desc: "Нейтральная база. Точка отсчёта для своих профилей.",
      bri: 0, sat: 1, hue: 0,
      wash: "transparent",
      washOpacity: 0,
      sun: { bg: "radial-gradient(circle at 35% 35%, #fff6d0, #f0b040 45%, transparent 70%)", y: "16%", o: "1" },
      hills: "none",
      trees: "0.5",
      fog: "linear-gradient(180deg, transparent 40%, rgba(180,210,230,0.08) 100%)",
      stars: "0",
      scene: "linear-gradient(160deg, #1a3048 0%, #0d1a28 40%, #152818 100%)"
    },
    forest: {
      name: "Forest",
      desc: "Глубже зелень, чуть теплее тени — лесной грейд для долгих сессий.",
      bri: 0.1, sat: 1.16, hue: -25,
      wash: "rgba(34, 120, 70, 0.45)",
      washOpacity: 1,
      sun: { bg: "radial-gradient(circle at 35% 35%, #e8ffc8, #7cb830 50%, transparent 70%)", y: "22%", o: "0.85" },
      hills: "saturate(1.3) brightness(0.95)",
      trees: "0.85",
      fog: "linear-gradient(180deg, transparent 35%, rgba(40,100,60,0.2) 100%)",
      stars: "0",
      scene: "linear-gradient(160deg, #143028 0%, #0a1a14 45%, #1a3820 100%)"
    },
    winter: {
      name: "Winter",
      desc: "Холодный свет, чистая синева — зимний воздух на мониторе.",
      bri: 0.24, sat: 0.8, hue: 15,
      wash: "rgba(56, 140, 200, 0.4)",
      washOpacity: 1,
      sun: { bg: "radial-gradient(circle at 40% 40%, #fff, #a8d4f0 45%, transparent 70%)", y: "12%", o: "0.95" },
      hills: "saturate(0.6) brightness(1.15) hue-rotate(20deg)",
      trees: "0.25",
      fog: "linear-gradient(180deg, rgba(200,220,240,0.15) 0%, rgba(160,190,220,0.25) 100%)",
      stars: "0",
      scene: "linear-gradient(160deg, #1a3048 0%, #0e2038 50%, #1a2838 100%)"
    },
    desert: {
      name: "Desert",
      desc: "Тёплый песок и янтарный свет — пустынный контраст без выжигания.",
      bri: 0.16, sat: 1.2, hue: 10,
      wash: "rgba(200, 120, 40, 0.4)",
      washOpacity: 1,
      sun: { bg: "radial-gradient(circle at 35% 35%, #fff0c0, #e89020 40%, transparent 70%)", y: "10%", o: "1" },
      hills: "saturate(1.25) hue-rotate(25deg) brightness(1.05)",
      trees: "0.15",
      fog: "linear-gradient(180deg, transparent 30%, rgba(220,160,80,0.22) 100%)",
      stars: "0",
      scene: "linear-gradient(160deg, #3a2818 0%, #1a140c 40%, #2a2010 100%)"
    },
    night: {
      name: "Night",
      desc: "Темнее, насыщеннее, с лёгким холодным сдвигом — ночной режим.",
      bri: -0.2, sat: 1.4, hue: -40,
      wash: "rgba(20, 40, 90, 0.55)",
      washOpacity: 1,
      sun: { bg: "radial-gradient(circle at 40% 40%, #e8f0ff, #8899bb 40%, transparent 65%)", y: "18%", o: "0.35" },
      hills: "brightness(0.55) saturate(1.2)",
      trees: "0.4",
      fog: "linear-gradient(180deg, transparent 50%, rgba(20,30,60,0.4) 100%)",
      stars: "1",
      scene: "linear-gradient(160deg, #080e1c 0%, #050810 50%, #0a1420 100%)"
    }
  };

  var pageWash = document.getElementById("pageWash");
  var demoName = document.getElementById("demoName");
  var demoDesc = document.getElementById("demoDesc");
  var demoReadout = document.getElementById("demoReadout");
  var demoCanvas = document.getElementById("demoCanvas");
  var sceneSun = document.getElementById("sceneSun");
  var sceneHills = document.getElementById("sceneHills");
  var sceneTrees = document.getElementById("sceneTrees");
  var sceneFog = document.getElementById("sceneFog");
  var sceneStars = document.getElementById("sceneStars");
  var scene = document.querySelector(".ui-mock .scene");
  var presetsEl = document.getElementById("presets");
  var uiMock = document.getElementById("uiMock");
  var uiPower = document.getElementById("uiPower");
  var uiTilt = document.getElementById("uiTilt");
  var sliders = document.getElementById("uiSliders");
  if (!presetsEl || !uiMock) return;

  var state = { key: "custom", bri: 0, sat: 1, hue: 0, power: true };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fmtBri(n) {
    var s = n.toFixed(2);
    return n > 0 ? "+" + s : s;
  }

  function filterCss() {
    if (!state.power) return "none";
    return "brightness(" + (1 + state.bri).toFixed(3) + ") saturate(" + state.sat.toFixed(3) + ") hue-rotate(" + state.hue + "deg)";
  }

  function syncSliders() {
    if (!sliders) return;
    var map = {
      bri: { value: Math.round(state.bri * 100), text: fmtBri(state.bri) },
      sat: { value: Math.round(state.sat * 100), text: state.sat.toFixed(2) },
      hue: { value: Math.round(state.hue), text: state.hue + "°" }
    };
    var rows = sliders.querySelectorAll(".ui-slider");
    for (var i = 0; i < rows.length; i++) {
      var key = rows[i].getAttribute("data-key");
      var input = rows[i].querySelector("input");
      var label = rows[i].querySelector("b");
      if (!map[key] || !input) continue;
      input.value = String(map[key].value);
      if (label) label.textContent = map[key].text;
    }
  }

  function paintScene(p) {
    if (demoCanvas) demoCanvas.style.filter = filterCss();
    if (pageWash) {
      pageWash.style.background = state.power ? p.wash : "transparent";
      pageWash.style.opacity = state.power ? String(p.washOpacity) : "0";
    }
    if (scene) scene.style.background = p.scene;
    if (sceneSun) {
      sceneSun.style.background = p.sun.bg;
      sceneSun.style.top = p.sun.y;
      sceneSun.style.opacity = p.sun.o;
    }
    if (sceneHills) sceneHills.style.filter = p.hills;
    if (sceneTrees) sceneTrees.style.opacity = p.trees;
    if (sceneFog) sceneFog.style.background = p.fog;
    if (sceneStars) sceneStars.style.opacity = p.stars;
  }

  function applyPreset(key, keepManual) {
    var p = PRESETS[key];
    if (!p) return;
    state.key = key;
    if (!keepManual) {
      state.bri = p.bri;
      state.sat = p.sat;
      state.hue = p.hue;
    }

    if (demoName) {
      demoName.style.opacity = "0";
      demoName.style.transform = "translateY(6px)";
      setTimeout(function () {
        demoName.textContent = p.name;
        demoName.style.transition = "opacity .3s, transform .3s";
        demoName.style.opacity = "1";
        demoName.style.transform = "none";
      }, 120);
    }
    if (demoDesc) demoDesc.textContent = p.desc;
    if (demoReadout) {
      demoReadout.innerHTML =
        "BRI " + fmtBri(state.bri) + "<br>SAT " + state.sat.toFixed(2) + "<br>HUE " + state.hue + "°";
    }

    paintScene(p);
    syncSliders();

    var buttons = presetsEl.querySelectorAll(".preset");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-preset") === key;
      buttons[i].classList.toggle("active", on);
      buttons[i].setAttribute("aria-selected", on ? "true" : "false");
    }
  }

  function setPower(on) {
    state.power = on;
    uiMock.setAttribute("data-power", on ? "on" : "off");
    if (uiPower) {
      uiPower.classList.toggle("on", on);
      uiPower.setAttribute("aria-pressed", on ? "true" : "false");
    }
    applyPreset(state.key, true);
  }

  presetsEl.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest(".preset") : null;
    if (!btn) return;
    applyPreset(btn.getAttribute("data-preset"));
  });

  if (uiPower) {
    uiPower.addEventListener("click", function () {
      setPower(!state.power);
    });
  }

  if (sliders) {
    sliders.addEventListener("input", function (e) {
      var row = e.target.closest ? e.target.closest(".ui-slider") : null;
      if (!row || e.target.tagName !== "INPUT") return;
      var key = row.getAttribute("data-key");
      var raw = Number(e.target.value);
      if (key === "bri") state.bri = raw / 100;
      if (key === "sat") state.sat = raw / 100;
      if (key === "hue") state.hue = raw;
      var p = PRESETS[state.key] || PRESETS.custom;
      if (demoReadout) {
        demoReadout.innerHTML =
          "BRI " + fmtBri(state.bri) + "<br>SAT " + state.sat.toFixed(2) + "<br>HUE " + state.hue + "°";
      }
      var label = row.querySelector("b");
      if (label) {
        if (key === "bri") label.textContent = fmtBri(state.bri);
        if (key === "sat") label.textContent = state.sat.toFixed(2);
        if (key === "hue") label.textContent = state.hue + "°";
      }
      paintScene(p);
    });
  }

  window.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    var map = { "1": "custom", "2": "forest", "3": "winter", "4": "desert", "5": "night" };
    if (map[e.key]) applyPreset(map[e.key]);
  });

  if (uiTilt && !reduceMotion) {
    var tiltX = 0, tiltY = 0, targetX = 0, targetY = 0, raf = 0;
    function tickTilt() {
      tiltX += (targetX - tiltX) * 0.12;
      tiltY += (targetY - tiltY) * 0.12;
      uiTilt.style.transform =
        "perspective(1400px) rotateX(" + tiltX.toFixed(2) + "deg) rotateY(" + tiltY.toFixed(2) + "deg)";
      raf = requestAnimationFrame(tickTilt);
    }
    raf = requestAnimationFrame(tickTilt);

    uiTilt.addEventListener("pointermove", function (e) {
      var rect = uiTilt.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      targetY = (px - 0.5) * 10;
      targetX = (0.5 - py) * 8;
    });
    uiTilt.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
    });
  }

  applyPreset("custom");
})();
