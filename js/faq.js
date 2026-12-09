(function () {
  var list = document.getElementById("faqList");
  if (!list) return;

  list.addEventListener("click", function (e) {
    var btn = e.target.closest(".faq-q");
    if (!btn) return;
    var item = btn.closest(".faq-item");
    if (!item) return;

    var wasOpen = item.classList.contains("open");
    list.querySelectorAll(".faq-item.open").forEach(function (el) {
      el.classList.remove("open");
      var q = el.querySelector(".faq-q");
      if (q) q.setAttribute("aria-expanded", "false");
    });

    if (!wasOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
})();
