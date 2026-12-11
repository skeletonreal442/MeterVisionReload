(function () {
  "use strict";

  var CACHE_KEY = "mv-ny-clock";
  var CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6h — offset from network time
  var MSK_OFFSET_MS = 3 * 60 * 60 * 1000; // Europe/Moscow, no DST
  var CHECK_EVERY_MS = 60 * 1000;

  var snowCanvas = null;
  var snowRaf = 0;
  var flakes = [];
  var active = false;
  var clockOffset = null; // networkUtcMs - Date.now()

  function networkNow() {
    if (clockOffset == null) return null;
    return Date.now() + clockOffset;
  }

  /** Moscow wall-clock parts from a UTC epoch ms (network-sourced). */
  function mskParts(utcMs) {
    var d = new Date(utcMs + MSK_OFFSET_MS);
    return {
      y: d.getUTCFullYear(),
      m: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      h: d.getUTCHours(),
      min: d.getUTCMinutes(),
      sec: d.getUTCSeconds()
    };
  }

  /** True from Dec 1 00:00 MSK through Jan 1 20:00 MSK (inclusive start, exclusive after 20:00). */
  function inNyWindow(utcMs) {
    var p = mskParts(utcMs);
    if (p.m === 12) return true;
    if (p.m === 1 && p.day === 1) {
      return p.h < 20;
    }
    return false;
  }

  function parseIsoToUtcMs(iso) {
    var t = Date.parse(iso);
    return isFinite(t) ? t : null;
  }

  function fetchWorldTimeApi() {
    return fetch("https://worldtimeapi.org/api/timezone/Europe/Moscow", {
      cache: "no-store",
      credentials: "omit"
    }).then(function (r) {
      if (!r.ok) throw new Error("worldtime " + r.status);
      return r.json();
    }).then(function (j) {
      var ms = parseIsoToUtcMs(j.utc_datetime || j.datetime);
      if (ms == null) throw new Error("worldtime parse");
      return ms;
    });
  }

  function fetchTimeApiIo() {
    return fetch("https://timeapi.io/api/Time/current/zone?timeZone=Europe/Moscow", {
      cache: "no-store",
      credentials: "omit"
    }).then(function (r) {
      if (!r.ok) throw new Error("timeapi " + r.status);
      return r.json();
    }).then(function (j) {
      // Build MSK instant → UTC
      if (j.year == null) throw new Error("timeapi fields");
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      var iso =
        j.year + "-" + pad(j.month) + "-" + pad(j.day) +
        "T" + pad(j.hour) + ":" + pad(j.minute) + ":" + pad(j.seconds) +
        "+03:00";
      var ms = parseIsoToUtcMs(iso);
      if (ms == null) throw new Error("timeapi parse");
      return ms;
    });
  }

  function fetchCloudflareTrace() {
    return fetch("https://cloudflare.com/cdn-cgi/trace", {
      cache: "no-store",
      credentials: "omit"
    }).then(function (r) {
      if (!r.ok) throw new Error("cf " + r.status);
      return r.text();
    }).then(function (text) {
      var m = text.match(/ts=([0-9.]+)/);
      if (!m) throw new Error("cf ts");
      var sec = parseFloat(m[1], 10);
      if (!isFinite(sec)) throw new Error("cf ts num");
      return Math.round(sec * 1000);
    });
  }

  function fetchWorldClockApi() {
    return fetch("https://worldclockapi.com/api/json/utc/now", {
      cache: "no-store",
      credentials: "omit"
    }).then(function (r) {
      if (!r.ok) throw new Error("worldclock " + r.status);
      return r.json();
    }).then(function (j) {
      var ms = parseIsoToUtcMs(j.currentDateTime);
      if (ms == null) throw new Error("worldclock parse");
      return ms;
    });
  }

  function loadCachedOffset() {
    try {
      var raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || typeof o.offset !== "number" || typeof o.at !== "number") return null;
      if (Date.now() - o.at > CACHE_TTL_MS) return null;
      return o.offset;
    } catch (e) {
      return null;
    }
  }

  function saveOffset(offset) {
    clockOffset = offset;
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ offset: offset, at: Date.now() }));
    } catch (e) { /* ignore */ }
  }

  function syncNetworkClock() {
    var chain = [fetchCloudflareTrace, fetchWorldTimeApi, fetchTimeApiIo, fetchWorldClockApi];
    var i = 0;
    function next() {
      if (i >= chain.length) return Promise.reject(new Error("no time source"));
      var fn = chain[i++];
      return fn().catch(function () { return next(); });
    }
    return next().then(function (netUtcMs) {
      saveOffset(netUtcMs - Date.now());
      return networkNow();
    });
  }

  function ensureSnow() {
    if (snowCanvas) return;
    snowCanvas = document.createElement("canvas");
    snowCanvas.className = "ny-snow";
    snowCanvas.setAttribute("aria-hidden", "true");
    document.documentElement.appendChild(snowCanvas);

    var ctx = snowCanvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0;
    var h = 0;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      snowCanvas.width = Math.floor(w * dpr);
      snowCanvas.height = Math.floor(h * dpr);
      snowCanvas.style.width = w + "px";
      snowCanvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.max(36, Math.floor((w * h) / 22000)));
      flakes = [];
      for (var i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 2.4,
          vy: 0.35 + Math.random() * 1.1,
          vx: -0.25 + Math.random() * 0.5,
          a: 0.25 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function frame(t) {
      if (!active || !snowCanvas) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += 0.01;
        f.x += f.vx + Math.sin(f.phase) * 0.35;
        f.y += f.vy;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        if (f.x < -4) f.x = w + 4;
        if (f.x > w + 4) f.x = -4;
        ctx.beginPath();
        ctx.fillStyle = "rgba(235, 248, 255," + f.a + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      snowRaf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    snowRaf = requestAnimationFrame(frame);
  }

  function stopSnow() {
    if (snowRaf) {
      cancelAnimationFrame(snowRaf);
      snowRaf = 0;
    }
    if (snowCanvas && snowCanvas.parentNode) {
      snowCanvas.parentNode.removeChild(snowCanvas);
    }
    snowCanvas = null;
    flakes = [];
  }

  function ensureHat() {
    var wrap = document.querySelector(".hero-eye-wrap");
    if (!wrap || wrap.querySelector(".ny-hat")) return;
    // Chrome-style santa hat: compact cone, fur brim, pom to the left
    var box = document.createElement("div");
    box.innerHTML =
      '<svg class="ny-hat" viewBox="0 0 96 88" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="nyHatRed" x1="20" y1="8" x2="78" y2="78" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#ff4b55"/>' +
            '<stop offset="55%" stop-color="#d51528"/>' +
            '<stop offset="100%" stop-color="#9a0d1a"/>' +
          '</linearGradient>' +
        '</defs>' +
        // red body — tip folds left to pom
        '<path fill="url(#nyHatRed)" d="' +
          'M26 62' +
          'C30 44 42 30 58 22' +
          'C66 34 72 48 74 62' +
          'C58 68 40 68 26 62Z"/>' +
        '<path fill="url(#nyHatRed)" d="' +
          'M58 22' +
          'C48 18 34 26 22 36' +
          'C16 28 12 18 14 10' +
          'C28 8 44 6 58 12' +
          'C62 24 62 28 58 22Z"/>' +
        // fluffy white brim (chrome-like bumps)
        '<path fill="#fff" d="' +
          'M18 60' +
          'C22 52 30 50 38 52' +
          'C42 46 50 46 56 50' +
          'C62 46 70 48 76 54' +
          'C82 58 84 66 80 72' +
          'C74 78 64 80 54 78' +
          'C46 82 34 82 26 76' +
          'C18 72 14 66 18 60Z"/>' +
        '<ellipse cx="48" cy="64" rx="28" ry="7" fill="#fff" opacity=".35"/>' +
        // pom-pom
        '<circle cx="14" cy="10" r="9" fill="#fff"/>' +
        '<circle cx="11.5" cy="7.5" r="2.8" fill="#fff" opacity=".85"/>' +
      '</svg>';
    wrap.appendChild(box.firstChild);
  }

  function removeHat() {
    var hat = document.querySelector(".ny-hat");
    if (hat && hat.parentNode) hat.parentNode.removeChild(hat);
  }

  function setTheme(on) {
    if (on === active) return;
    active = on;
    document.documentElement.classList.toggle("ny-theme", on);
    document.body.classList.toggle("ny-theme", on);
    if (on) {
      ensureHat();
      if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        ensureSnow();
      }
    } else {
      removeHat();
      stopSnow();
    }
  }

  function applyFromNetworkNow() {
    var now = networkNow();
    if (now == null) {
      setTheme(false);
      return;
    }
    setTheme(inNyWindow(now));
  }

  function boot() {
    var cached = loadCachedOffset();
    if (cached != null) {
      clockOffset = cached;
      applyFromNetworkNow();
    }

    syncNetworkClock()
      .then(function () {
        applyFromNetworkNow();
      })
      .catch(function () {
        // No internet time → never use PC clock; leave theme off unless cached offset already applied
        if (clockOffset == null) setTheme(false);
      });

    setInterval(function () {
      applyFromNetworkNow();
    }, CHECK_EVERY_MS);

    // Re-sync offset occasionally while page is open
    setInterval(function () {
      syncNetworkClock().then(applyFromNetworkNow).catch(function () {});
    }, CACHE_TTL_MS);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
