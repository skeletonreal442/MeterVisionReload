(function () {
  var API = "https://api.github.com/repos/skeletonreal442/MeterVisionReload/tags?per_page=1";
  var nodes = document.querySelectorAll("[data-version]");
  if (!nodes.length) return;

  function apply(tag) {
    var clean = String(tag || "").replace(/^v/i, "").trim();
    if (!clean) return;
    window.__mvVersion = clean;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var fmt = el.getAttribute("data-version") || "{v}";
      el.textContent = fmt.replace(/\{v\}/g, clean);
    }
  }

  fetch(API, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (tags) {
      if (tags && tags[0] && tags[0].name) apply(tags[0].name);
    })
    .catch(function () {});

  document.addEventListener("mv:lang", function () {
    nodes = document.querySelectorAll("[data-version]");
    if (window.__mvVersion) apply(window.__mvVersion);
  });
})();
