/* 泉盛 UV-K10 Pro 资源导航 —— 无依赖，无构建 */

(function () {
  "use strict";

  var I18N = {
    zh: {
      "site.title": "泉盛 UV-K10 Pro 资源导航",
      "site.tagline": "固件、写频、字库与逆向资料汇总",
      "site.desc": "泉盛 UV-K10 Pro 的固件、写频软件、中文字库与逆向资料汇总，按分类整理并附中英文简介。",
      "notice": "刷机前先备份外置 Flash 的校准区（0x020000）；只在当地法规允许的频率和功率上发射。",
      "search.placeholder": "搜索标题、简介或链接…",
      "filter.all": "全部",
      "empty": "没有匹配的条目，换个关键词试试。",
      "open": "打开",
      "footer.updated": "更新于",
      "footer.disclaimer": "本页只收集链接，不托管任何固件文件；刷机与发射风险自负。",
      "status.official": "官方",
      "status.stable": "稳定",
      "status.experimental": "实验",
      "status.wip": "早期",
      "date.label": "最后更新",
      "unit": "条"
    },
    en: {
      "site.title": "Quansheng UV-K10 Pro Resources",
      "site.tagline": "Firmware, programming tools, fonts and reverse-engineering notes",
      "site.desc": "A curated index of firmware, programming tools, CJK fonts and reverse-engineering notes for the Quansheng UV-K10 Pro.",
      "notice": "Back up the external-flash calibration area (0x020000) before flashing, and only transmit where your local regulations allow.",
      "search.placeholder": "Search titles, descriptions or links…",
      "filter.all": "All",
      "empty": "Nothing matched. Try another keyword.",
      "open": "Open",
      "footer.updated": "Updated",
      "footer.disclaimer": "This page only links to external projects and hosts no firmware files. Flashing and transmitting are at your own risk.",
      "status.official": "Official",
      "status.stable": "Stable",
      "status.experimental": "Experimental",
      "status.wip": "WIP",
      "date.label": "Last updated",
      "unit": "items"
    }
  };

  var data = window.K10_DATA;
  var sectionsEl = document.getElementById("sections");
  var filtersEl = document.getElementById("filters");
  var emptyEl = document.getElementById("empty");
  var searchEl = document.getElementById("search");

  var state = {
    lang: document.documentElement.dataset.lang === "en" ? "en" : "zh",
    q: "",
    cat: "all"
  };

  function t(key) {
    var dict = I18N[state.lang] || I18N.zh;
    return dict[key] != null ? dict[key] : (I18N.zh[key] || key);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url;
    }
  }

  /* 外链可以是字符串，也可以是 { zh, en }（中英文站不同时） */
  function urlFor(item) {
    var u = item.url;
    if (u && typeof u === "object") {
      return u[state.lang] || u.zh || u.en || "";
    }
    return u || "";
  }

  function catLabel(cat) {
    return state.lang === "en" ? cat.en : cat.zh;
  }

  /* 分类和关键词同时生效；cat 参数默认取当前筛选 */
  function matches(item, cat) {
    var c = cat === undefined ? state.cat : cat;
    if (c !== "all" && item.cat !== c) return false;
    if (!state.q) return true;

    var hay = [
      item.title.zh, item.title.en,
      item.desc.zh, item.desc.en,
      urlFor(item),
      item.models.join(" ")
    ].join(" ").toLowerCase();

    return hay.indexOf(state.q) !== -1;
  }

  function countFor(cat) {
    return data.items.filter(function (i) { return matches(i, cat); }).length;
  }

  function buildCard(item) {
    var a = el("a", "card");
    a.href = urlFor(item);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", item.title[state.lang] || item.title.zh);

    var top = el("div", "card-top");

    var badges = el("div", "badges");
    badges.appendChild(el("span", "badge badge-status is-" + item.status, t("status." + item.status)));
    item.models.forEach(function (m) {
      badges.appendChild(el("span", "badge badge-model", m));
    });
    top.appendChild(badges);

    if (item.updated) {
      var time = el("time", "card-date", item.updated);
      time.setAttribute("datetime", item.updated);
      time.title = t("date.label");
      top.appendChild(time);
    }

    a.appendChild(top);

    var title = el("h3", "card-title", item.title[state.lang] || item.title.zh);
    if (item.author) {
      var author = typeof item.author === "string" ? item.author : (item.author[state.lang] || item.author.zh);
      title.appendChild(el("span", "card-author", " · " + author));
    }
    a.appendChild(title);

    a.appendChild(el("p", "card-desc", item.desc[state.lang] || item.desc.zh));

    var meta = el("div", "card-meta");
    meta.appendChild(el("span", "host", hostOf(urlFor(item))));
    meta.appendChild(el("span", "open", t("open") + " →"));
    a.appendChild(meta);

    return a;
  }

  function buildChip(id, label, count) {
    var b = el("button", "chip" + (state.cat === id ? " is-active" : ""));
    b.type = "button";
    b.dataset.cat = id;
    b.appendChild(document.createTextNode(label));
    b.appendChild(el("span", "chip-count", String(count)));
    if (!count) b.classList.add("is-empty");
    return b;
  }

  function renderFilters() {
    filtersEl.textContent = "";
    filtersEl.appendChild(buildChip("all", t("filter.all"), countFor("all")));
    data.categories.forEach(function (cat) {
      filtersEl.appendChild(buildChip(cat.id, catLabel(cat), countFor(cat.id)));
    });
  }

  function renderSections() {
    sectionsEl.textContent = "";
    var shown = 0;

    data.categories.forEach(function (cat) {
      if (state.cat !== "all" && state.cat !== cat.id) return;

      var items = data.items.filter(function (i) { return matches(i, cat.id); });
      if (!items.length) return;

      shown += items.length;

      var section = el("section", "group");
      var head = el("h2", "group-title");
      head.appendChild(document.createTextNode(catLabel(cat)));
      head.appendChild(el("span", "group-count", items.length + " " + t("unit")));
      section.appendChild(head);

      var grid = el("div", "grid");
      items.forEach(function (item) { grid.appendChild(buildCard(item)); });
      section.appendChild(grid);

      sectionsEl.appendChild(section);
    });

    emptyEl.hidden = shown > 0;
  }

  function render() {
    renderFilters();
    renderSections();
  }

  function applyTexts() {
    document.title = t("site.title");

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("site.desc"));

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t(n.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (n) {
      n.setAttribute("placeholder", t(n.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.langBtn === state.lang);
    });
  }

  function setLang(lang, persist) {
    state.lang = lang === "en" ? "en" : "zh";
    document.documentElement.dataset.lang = state.lang;
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    if (persist !== false) {
      try { localStorage.setItem("k10-lang", state.lang); } catch (e) {}
    }
    applyTexts();
    render();
  }

  /* ---------- 事件 ---------- */

  searchEl.addEventListener("input", function () {
    state.q = searchEl.value.trim().toLowerCase();
    render();
  });

  filtersEl.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".chip");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    render();
  });

  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.dataset.langBtn); });
  });

  /* ---------- 启动 ---------- */

  setLang(state.lang, false);
})();
