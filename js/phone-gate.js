(function () {
  function isPhone() {
    var ua = navigator.userAgent || "";
    var iPad = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (iPad) return false;
    if (/iPhone|iPod|Windows Phone|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua)) return true;
    if (/Android/i.test(ua)) return /Mobile/i.test(ua);
    return window.matchMedia("(max-width: 768px)").matches;
  }

  function apply() {
    var phone = isPhone();
    document.documentElement.classList.toggle("phone-blocked", phone);
    document.documentElement.classList.toggle("phone-open", !phone);
  }

  function mount() {
    if (!document.body || document.getElementById("phoneGate")) return;
    var gate = document.createElement("div");
    gate.id = "phoneGate";
    gate.className = "phone-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.innerHTML =
      '<div class="phone-gate-card">' +
        '<svg class="phone-gate-eye" viewBox="0 0 44 26" fill="none" aria-hidden="true">' +
          '<path d="M0 13 C6.2 5.2 13.2 0 22 0 C30.8 0 37.8 5.2 44 13 C37.8 20.8 30.8 26 22 26 C13.2 26 6.2 20.8 0 13 Z" stroke="#28c8f0" stroke-width="1.8"/>' +
          '<circle cx="22" cy="13" r="7.2" fill="#28c8f0"/>' +
          '<circle cx="22" cy="13" r="2.8" fill="#070c14"/>' +
          '<circle cx="19.2" cy="10.2" r="1.2" fill="#fff" opacity=".85"/>' +
        "</svg>" +
        '<div class="phone-gate-brand">METER VISION</div>' +
        "<h1>Только с компьютера</h1>" +
        "<p>Сайт на телефоне не открывается. Зайди с ПК.</p>" +
      "</div>";
    document.body.appendChild(gate);
  }

  apply();
  window.addEventListener("resize", apply);
  window.addEventListener("orientationchange", apply);

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
