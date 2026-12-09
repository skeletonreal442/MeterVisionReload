(function () {
  var list = document.getElementById("oldBuilds");
  var empty = document.getElementById("oldBuildsEmpty");
  var block = document.getElementById("oldBuildsBlock");
  var latestBox = document.getElementById("latestChangelog");
  if (!list || !block) return;

  var API = "https://api.github.com/repos/skeletonreal442/MeterVisionReload/releases?per_page=50";
  var cache = null;

  function t(key) {
    return (window.MV_I18N && window.MV_I18N.t(key)) || null;
  }

  function pickExe(assets) {
    if (!assets || !assets.length) return null;
    for (var i = 0; i < assets.length; i++) {
      var a = assets[i];
      if (!a || !a.browser_download_url) continue;
      var name = String(a.name || "").toLowerCase();
      if (name === "metervision.exe" || (/\.exe$/i.test(name) && /metervision/i.test(name))) return a;
    }
    for (var j = 0; j < assets.length; j++) {
      var b = assets[j];
      if (b && b.browser_download_url && /\.exe$/i.test(b.name || "")) return b;
    }
    return null;
  }

  function cleanTag(tag) {
    return String(tag || "").replace(/^v/i, "").trim();
  }

  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var lang = (window.MV_I18N && window.MV_I18N.get()) || "ru";
    try {
      return d.toLocaleDateString(lang === "en" ? "en-GB" : "ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      });
    } catch (e) {
      return d.toISOString().slice(0, 10);
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inlineMd(s) {
    var out = escapeHtml(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return out;
  }

  function renderMarkdown(md) {
    var text = String(md || "").replace(/\r\n/g, "\n").trim();
    if (!text) return "";

    var lines = text.split("\n");
    var html = [];
    var inList = false;

    function closeList() {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
    }

    for (var i = 0; i < lines.length; i++) {
      var raw = lines[i].replace(/\s+$/, "");
      var trimmed = raw.trim();

      if (!trimmed) {
        closeList();
        continue;
      }

      var listMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      if (listMatch) {
        if (!inList) {
          html.push("<ul>");
          inList = true;
        }
        html.push("<li>" + inlineMd(listMatch[1]) + "</li>");
        continue;
      }

      closeList();

      var heading = trimmed.match(/^(#{1,3})\s+(.+)$/);
      if (heading) {
        var level = heading[1].length + 2;
        html.push("<h" + level + ">" + inlineMd(heading[2]) + "</h" + level + ">");
        continue;
      }

      // Bold-only section titles like **Добавлено:**
      if (/^\*\*[^*]+\*\*:?\s*$/.test(trimmed) || /^\*\*[^*]+\*\*$/.test(trimmed)) {
        html.push('<p class="changelog-h">' + inlineMd(trimmed) + "</p>");
        continue;
      }

      html.push("<p>" + inlineMd(trimmed) + "</p>");
    }

    closeList();
    return html.join("");
  }

  function makeChangelog(body) {
    var wrap = document.createElement("div");
    wrap.className = "changelog";
    var label = document.createElement("div");
    label.className = "changelog-label";
    label.textContent = t("dl.changelog") || "Changelog";
    wrap.appendChild(label);

    var bodyHtml = renderMarkdown(body);
    if (!bodyHtml) {
      var none = document.createElement("p");
      none.className = "changelog-empty";
      none.textContent = t("dl.changelogEmpty") || "Без описания.";
      wrap.appendChild(none);
      return wrap;
    }

    var content = document.createElement("div");
    content.className = "changelog-body";
    content.innerHTML = bodyHtml;
    wrap.appendChild(content);
    return wrap;
  }

  function toItem(r) {
    var exe = pickExe(r.assets);
    return {
      version: cleanTag(r.tag_name || r.name),
      date: formatDate(r.published_at || r.created_at),
      url: exe ? exe.browser_download_url : "",
      name: exe ? exe.name : "",
      body: r.body || ""
    };
  }

  function renderLatest(item) {
    if (!latestBox) return;
    latestBox.innerHTML = "";
    if (!item) {
      latestBox.hidden = true;
      return;
    }
    latestBox.hidden = false;
    latestBox.appendChild(makeChangelog(item.body));
  }

  function renderOld(items) {
    list.innerHTML = "";
    if (!items || !items.length) {
      block.hidden = false;
      list.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = t("dl.oldEmpty") || "Пока нет старых билдов.";
      }
      return;
    }

    if (empty) empty.hidden = true;
    list.hidden = false;
    block.hidden = false;

    var getLabel = t("dl.oldGet") || "Скачать";
    items.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "old-build";

      var row = document.createElement("div");
      row.className = "old-build-row";

      var meta = document.createElement("div");
      meta.className = "old-build-meta";

      var ver = document.createElement("div");
      ver.className = "old-build-ver";
      ver.textContent = "v" + item.version;

      var date = document.createElement("div");
      date.className = "old-build-date";
      date.textContent = item.date || "";

      meta.appendChild(ver);
      if (item.date) meta.appendChild(date);

      row.appendChild(meta);

      if (item.url) {
        var link = document.createElement("a");
        link.className = "btn btn-ghost old-build-link js-download";
        link.href = item.url;
        link.setAttribute("download", "");
        link.rel = "noopener";
        link.textContent = getLabel;
        row.appendChild(link);
      }

      card.appendChild(row);
      card.appendChild(makeChangelog(item.body));
      list.appendChild(card);
    });

    document.dispatchEvent(new CustomEvent("mv:builds"));
  }

  function renderAll(data) {
    renderLatest(data && data.latest);
    renderOld(data && data.old);
  }

  function normalize(releases) {
    var published = (releases || []).filter(function (r) {
      return r && !r.draft;
    });
    var latest = published[0] ? toItem(published[0]) : null;
    var old = [];
    for (var i = 1; i < published.length; i++) {
      var item = toItem(published[i]);
      if (!item.url) continue;
      old.push(item);
    }
    if (latest && latest.version) {
      window.__mvVersion = latest.version;
      document.querySelectorAll("[data-version]").forEach(function (el) {
        var fmt = el.getAttribute("data-version") || "{v}";
        el.textContent = fmt.replace(/\{v\}/g, latest.version);
      });
    }
    return { latest: latest, old: old };
  }

  function load() {
    if (empty) {
      empty.hidden = false;
      empty.textContent = t("dl.oldLoading") || "Загружаем билды…";
    }
    list.hidden = true;
    if (latestBox) {
      latestBox.hidden = false;
      latestBox.innerHTML = '<p class="changelog-loading">' +
        escapeHtml(t("dl.oldLoading") || "Загружаем билды…") +
        "</p>";
    }

    fetch(API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "MeterVision-Site"
      }
    })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (releases) {
        cache = normalize(releases);
        renderAll(cache);
      })
      .catch(function () {
        cache = { latest: null, old: [] };
        renderAll(cache);
        if (empty) empty.textContent = t("dl.oldEmpty") || "Пока нет старых билдов.";
      });
  }

  document.addEventListener("mv:lang", function () {
    if (cache) renderAll(cache);
    else if (empty && !empty.hidden) {
      empty.textContent = t("dl.oldLoading") || "Загружаем билды…";
    }
  });

  load();
})();
