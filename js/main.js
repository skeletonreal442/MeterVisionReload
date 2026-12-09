(function () {
  // Never leave the page invisible
  document.body.classList.remove("page-leave", "page-enter");
  document.body.style.opacity = "1";
  document.body.style.visibility = "visible";
  document.body.style.pointerEvents = "auto";

  window.addEventListener("pageshow", function () {
    document.body.classList.remove("page-leave", "page-enter");
    document.body.style.opacity = "1";
    document.body.style.visibility = "visible";
    document.body.style.pointerEvents = "auto";
  });

  // Custom cursor
  var cursor = document.getElementById("cursor");
  if (!cursor) {
    cursor = document.createElement("div");
    cursor.className = "cursor";
    cursor.id = "cursor";
    document.documentElement.appendChild(cursor);
  } else if (cursor.parentElement !== document.documentElement) {
    document.documentElement.appendChild(cursor);
  }
  cursor.style.pointerEvents = "none";

  var mouseX = -100;
  var mouseY = -100;
  var cursorScale = 1;

  function paintCursor() {
    cursor.style.transform =
      "translate3d(" + mouseX + "px, " + mouseY + "px, 0) translate(-50%, -50%) scale(" + cursorScale + ")";
  }

  document.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = "1";
    paintCursor();
  }, { passive: true });

  window.addEventListener("scroll", paintCursor, { passive: true });
  window.addEventListener("wheel", paintCursor, { passive: true });

  document.addEventListener("mouseleave", function () {
    cursor.style.opacity = "0";
  });
  document.addEventListener("mouseenter", function () {
    cursor.style.opacity = "1";
  });

  document.addEventListener("mousedown", function () {
    cursor.classList.add("click");
    cursorScale = 0.7;
    paintCursor();
  });
  document.addEventListener("mouseup", function () {
    cursor.classList.remove("click");
    cursorScale = 1;
    paintCursor();
  });

  function bindHover(nodes) {
    Array.prototype.forEach.call(nodes || [], function (el) {
      if (el.__mvHoverBound) return;
      el.__mvHoverBound = true;
      el.addEventListener("mouseenter", function () { cursor.classList.add("hover"); });
      el.addEventListener("mouseleave", function () { cursor.classList.remove("hover"); });
    });
  }
  window.__mvBindHover = bindHover;
  bindHover(document.querySelectorAll("a, button, .preset, .home-card, .feature-card, .faq-q, .btn, .nav-cta, .lang-btn, .hero-eye-wrap, .prank-close, .footer-heart, .card-3d"));
  cursor.style.opacity = "0";

  function bindDownload(nodes) {
    Array.prototype.forEach.call(nodes || [], function (btn) {
      if (btn.__mvDlBound) return;
      btn.__mvDlBound = true;
      btn.addEventListener("click", function () {
        if (btn.dataset.busy === "1") return;
        var original = btn.innerHTML;
        btn.dataset.busy = "1";
        var busy = (window.MV_I18N && window.MV_I18N.t("dl.busy")) || "Скачивание...";
        btn.innerHTML = busy;
        setTimeout(function () {
          btn.innerHTML = original;
          btn.dataset.busy = "0";
        }, 1500);
      });
    });
  }
  window.__mvBindDownload = bindDownload;
  // GitHub Releases download feedback (same idea as live site)
  bindDownload(document.querySelectorAll(".js-download"));
  document.addEventListener("mv:builds", function () {
    bindDownload(document.querySelectorAll(".js-download"));
    bindHover(document.querySelectorAll(".old-builds a, .old-builds button"));
  });

  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  function showAllReveals() {
    for (var i = 0; i < reveals.length; i++) reveals[i].classList.add("in");
  }
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "100px 0px 100px 0px" }
    );
    for (var j = 0; j < reveals.length; j++) io.observe(reveals[j]);
    setTimeout(showAllReveals, 400);
  } else {
    showAllReveals();
  }

  // Hero eye tracking (home only)
  var iris = document.getElementById("iris");
  var pupil = document.getElementById("pupil");
  var shine = document.getElementById("shine");
  var heroEye = document.getElementById("heroEye");
  if (!heroEye || !iris || !pupil) return;

  var ex = 0, ey = 0, tx = 0, ty = 0;

  function onPointer(e) {
    var r = heroEye.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height / 2);
    var len = Math.hypot(dx, dy) || 1;
    var reach = Math.min(7.5, (len / 90) * 7.5);
    tx = (dx / len) * reach;
    ty = (dy / len) * reach * 0.72;
  }
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("mousemove", onPointer, { passive: true });

  function blinkAmount() {
    var ms = performance.now() % 9600;
    var ph = ms < 4800 ? ms : ms - 4800;
    if (ms >= 4800 && ph >= 260 && ph < 440) ph -= 260;
    return ph >= 180 ? 0 : Math.sin((Math.PI * ph) / 180);
  }

  function tick() {
    ex += (tx - ex) * 0.18;
    ey += (ty - ey) * 0.18;
    heroEye.style.transform = "scaleY(" + Math.max(0.08, 1 - blinkAmount()) + ")";
    iris.setAttribute("cx", (22 + ex * 0.5).toFixed(2));
    iris.setAttribute("cy", (13 + ey * 0.5).toFixed(2));
    pupil.setAttribute("cx", (22 + ex).toFixed(2));
    pupil.setAttribute("cy", (13 + ey).toFixed(2));
    if (shine) {
      shine.setAttribute("cx", (18.5 + ex * 0.5).toFixed(2));
      shine.setAttribute("cy", (9.5 + ey * 0.5).toFixed(2));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

})();

(function () {
  var flip = document.querySelector(".community-flip");
  if (!flip) return;
  flip.addEventListener("click", function () {
    var on = flip.classList.toggle("is-flipped");
    flip.setAttribute("aria-pressed", on ? "true" : "false");
  });
})();
