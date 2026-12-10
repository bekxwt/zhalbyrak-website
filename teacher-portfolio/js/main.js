/* Портфолио: маалыматты js/data.js файлынан алып, бөлүмдөрдү түзөт. */
(function () {
  "use strict";

  var D = window.PORTFOLIO;
  if (!D) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, D);
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Text with "[...]" placeholders highlighted.
  function fmt(s) {
    return esc(s).replace(/\[([^\]]+)\]/g, '<mark class="todo" title="Толтурула элек — js/data.js">[$1]</mark>');
  }

  function isTodo(s) { return !s || /\[[^\]]+\]/.test(String(s)); }

  function icon(name, cls) {
    return '<svg class="i' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  // Image, or a clearly marked placeholder showing the expected file name.
  function media(src, hint, alt, ratioCls) {
    if (src) {
      return '<div class="media ' + (ratioCls || "") + '"><img src="' + esc(src) + '" alt="' + esc(alt || "") +
        '" loading="lazy" decoding="async"></div>';
    }
    return '<div class="media ph ' + (ratioCls || "") + '" role="img" aria-label="Сүрөт үчүн орун">' +
      icon("image") + '<span class="ph-label">Сүрөт үчүн орун</span>' +
      (hint ? '<code class="ph-file">' + esc(hint) + "</code>" : "") + "</div>";
  }

  // Small thumbnail that sits next to every converted image: name.webp -> name-sm.webp
  function sm(src) { return String(src).replace(/\.webp$/, "-sm.webp"); }

  function html(id, markup) { var el = document.getElementById(id); if (el) el.innerHTML = markup; return el; }

  /* ---------- simple bindings ---------- */
  $all("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (v != null && v !== "") el.innerHTML = fmt(v);
  });
  $all("[data-count]").forEach(function (el) {
    var v = get(el.getAttribute("data-count"));
    if (Array.isArray(v)) el.textContent = v.length;
  });
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = Math.max(new Date().getFullYear(), 2027);

  // CV button: real file if provided, otherwise the generated printable page.
  var cvBtn = $("#cvButton");
  if (cvBtn && D.site && D.site.cvFile) {
    cvBtn.href = D.site.cvFile;
    cvBtn.setAttribute("download", "");
  }

  /* ---------- About: profile facts ---------- */
  var edu = (D.education || [])[0] || {};
  var facts = [
    ["Аты-жөнү", D.fullName],
    ["Кызматы", D.professionalTitle],
    ["Адистиги", D.specialization],
    ["Билими", [edu.institution, edu.faculty, edu.years].filter(Boolean).join(" · ")],
    ["Квалификациясы", edu.qualification],
    ["Педагогикалык стажы", D.teachingExperience.years + " жыл (" + D.teachingExperience.since + "-жылдан бери)"],
    ["Иштеген мектеби", D.schoolOfficialName + " — " + D.schoolLocation + ", " + D.schoolRegion],
    ["Педагогикалык багыты", D.direction]
  ];
  html("profileFacts", facts.map(function (f) {
    return "<div><dt>" + esc(f[0]) + "</dt><dd>" + fmt(f[1] || "[толтуруңуз]") + "</dd></div>";
  }).join(""));

  /* ---------- Philosophy ---------- */
  html("principles", D.philosophy.principles.map(function (p, i) {
    return '<article class="principle reveal" style="--d:' + (i % 3) + '">' +
      '<span class="principle-num">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<div class="principle-icon">' + icon(p.icon) + "</div>" +
      "<h3>" + fmt(p.title) + "</h3><p>" + fmt(p.text) + "</p></article>";
  }).join(""));

  /* ---------- Journey ---------- */
  var typeLabels = { education: "Билим", career: "Эмгек жолу", training: "Курс", award: "Сыйлык", recognition: "Коомдук таануу" };
  html("timeline", D.journey.map(function (j) {
    return '<li class="tl-item tl--' + esc(j.type) + ' reveal">' +
      '<div class="tl-year">' + fmt(j.year) + "</div>" +
      '<div class="tl-marker" aria-hidden="true"></div>' +
      '<div class="tl-card"><span class="tl-type">' + esc(typeLabels[j.type] || "") + "</span>" +
      "<h3>" + fmt(j.title) + "</h3><p>" + fmt(j.text) + "</p></div></li>";
  }).join(""));

  /* ---------- Methods ---------- */
  var M = D.methods;
  html("methodGrid", M.featured.map(function (m, i) {
    return '<article class="method reveal' + (i === 0 ? " method--wide" : "") + '" style="--d:' + (i % 4) + '">' +
      '<div class="method-icon">' + icon(m.icon) + "</div>" +
      "<h3>" + fmt(m.title) + "</h3><p>" + fmt(m.text) + "</p>" +
      '<ul class="tags">' + m.examples.map(function (e) { return "<li>" + fmt(e) + "</li>"; }).join("") + "</ul></article>";
  }).join(""));
  html("algo", M.signature.steps.map(function (s, i) {
    return '<li><span class="algo-n">' + (i + 1) + "</span><b>" + fmt(s.title) + "</b><span>" + fmt(s.text) + "</span></li>";
  }).join(""));
  html("authorTech", M.authorTechniques.map(function (t, i) {
    return '<article class="tech reveal" style="--d:' + i + '"><h4>' + fmt(t.title) + "</h4><p>" + fmt(t.text) + "</p></article>";
  }).join(""));
  html("allMethods", M.allMethods.map(function (m) { return "<li>" + fmt(m) + "</li>"; }).join(""));

  /* ---------- Lightbox (shared by lessons, students, certificates) ---------- */
  var lb = $("#lightbox");
  var lbState = { items: [], index: 0, opener: null };

  function renderLightbox() {
    var it = lbState.items[lbState.index];
    if (!it) return;
    lb.classList.toggle("lb--photo", !!it.photo);
    $("#lbMedia").innerHTML = it.photo && it.image
      ? '<img src="' + esc(it.image) + '" alt="' + esc(it.alt || it.title) + '"' +
        (it.w ? ' width="' + it.w + '" height="' + it.h + '"' : "") + ' decoding="async">'
      : media(it.image, it.hint, it.title, "r-free");
    $("#lbEyebrow").innerHTML = fmt(it.eyebrow || "");
    $("#lbTitle").innerHTML = fmt(it.title);
    $("#lbMeta").innerHTML = fmt(it.meta || "");
    $("#lbText").innerHTML = fmt(it.text || "");
    $("#lbActions").innerHTML = (it.actions || []).map(function (a) {
      if (!a.href) {
        return '<span class="btn btn--disabled" aria-disabled="true">' + icon("external") + esc(a.label) +
          ' <small>— шилтеме кошула элек</small></span>';
      }
      return '<a class="btn' + (a.secondary ? " secondary" : "") + '" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + icon(a.icon || "external") + esc(a.label) + "</a>";
    }).join("");
    var many = lbState.items.length > 1;
    $(".lb-nav", lb).hidden = !many;
    $("#lbCount").textContent = (lbState.index + 1) + " / " + lbState.items.length;
  }

  function openLightbox(items, index, opener) {
    lbState = { items: items, index: index, opener: opener || document.activeElement };
    renderLightbox();
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    document.documentElement.classList.add("no-scroll");
    $(".lb-close", lb).focus();
  }
  function closeLightbox() {
    if (lb.open && typeof lb.close === "function") lb.close(); else lb.removeAttribute("open");
  }
  function stepLightbox(d) {
    var n = lbState.items.length;
    lbState.index = (lbState.index + d + n) % n;
    renderLightbox();
  }
  lb.addEventListener("close", function () {
    document.documentElement.classList.remove("no-scroll");
    if (lbState.opener && lbState.opener.focus) lbState.opener.focus();
  });
  lb.addEventListener("click", function (e) {
    if (e.target === lb) return closeLightbox(); // backdrop
    var b = e.target.closest("[data-lb]");
    if (!b) return;
    var a = b.getAttribute("data-lb");
    if (a === "close") closeLightbox();
    if (a === "prev") stepLightbox(-1);
    if (a === "next") stepLightbox(1);
  });
  lb.addEventListener("keydown", function (e) {
    if (lbState.items.length < 2) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
  });

  /* ---------- Filter helper ---------- */
  function buildFilters(containerId, values, onChange) {
    var el = document.getElementById(containerId);
    var all = ["Баары"].concat(values);
    el.innerHTML = all.map(function (v, i) {
      return '<button type="button" class="filter' + (i === 0 ? " is-active" : "") + '" aria-pressed="' + (i === 0) +
        '" data-value="' + esc(i === 0 ? "" : v) + '">' + esc(v) + "</button>";
    }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest(".filter");
      if (!b) return;
      $all(".filter", el).forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
      onChange(b.getAttribute("data-value"));
    });
  }
  function unique(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }

  /* ---------- Lessons ---------- */
  function lessonItem(l) {
    return {
      eyebrow: l.subject + " · " + l.grade, title: l.title, meta: l.type, text: l.description,
      image: l.image, hint: l.imageHint,
      actions: [{ href: l.link, label: l.linkLabel || "Материалды ачуу" }]
    };
  }
  function renderLessons(filter) {
    var list = D.lessons.filter(function (l) { return !filter || l.subject === filter; });
    html("lessonGrid", list.map(function (l, i) {
      return '<article class="lesson-card">' + media(l.image, l.imageHint, l.title, "r-16x10") +
        '<div class="lesson-body"><div class="lesson-meta"><span class="pill">' + fmt(l.subject) + "</span><span>" + fmt(l.grade) +
        "</span><span>" + fmt(l.type) + "</span></div>" +
        '<h3><button type="button" class="stretched" data-lesson="' + i + '" aria-haspopup="dialog">' + fmt(l.title) + "</button></h3>" +
        "<p>" + fmt(l.description) + "</p>" +
        '<span class="more">Толук көрүү ' + icon("arrow-right") + "</span></div></article>";
    }).join(""));
    $("#lessonGrid").onclick = function (e) {
      var b = e.target.closest("[data-lesson]");
      if (b) openLightbox(list.map(lessonItem), +b.getAttribute("data-lesson"), b);
    };
  }
  buildFilters("lessonFilters", unique(D.lessons.map(function (l) { return l.subject; })), renderLessons);
  renderLessons("");

  /* ---------- Students ---------- */
  html("graduates", D.students.graduates.map(function (g) {
    return "<li><b>" + fmt(g.name) + "</b><span>" + fmt(g.text) + "</span></li>";
  }).join(""));
  var studentItems = D.students.items.map(function (s) {
    return { eyebrow: s.category, title: s.title, text: s.text, image: s.image, hint: s.imageHint };
  });
  html("studentGrid", D.students.items.map(function (s, i) {
    return '<article class="student-card reveal' + (isTodo(s.title) ? " is-todo" : "") + '" style="--d:' + (i % 3) + '">' +
      media(s.image, s.imageHint, s.title, "r-3x2") +
      '<div class="student-body"><span class="tl-type">' + fmt(s.category) + "</span>" +
      '<h3><button type="button" class="stretched" data-student="' + i + '" aria-haspopup="dialog">' + fmt(s.title) + "</button></h3>" +
      "<p>" + fmt(s.text) + "</p></div></article>";
  }).join(""));
  $("#studentGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-student]");
    if (b) openLightbox(studentItems, +b.getAttribute("data-student"), b);
  });

  /* ---------- Digital ---------- */
  var G = D.digital;
  html("digitalStats", G.highlights.map(function (h) {
    return '<div class="dstat"><b>' + fmt(h.value) + "</b><span>" + fmt(h.label) + "</span></div>";
  }).join(""));
  html("digitalPractices", G.practices.map(function (p, i) {
    var link = p.link ? '<a class="more" href="' + esc(p.link) + '" target="_blank" rel="noopener">Ачуу ' + icon("external") + "</a>" : "";
    return '<article class="practice reveal" style="--d:' + i + '">' + media(p.image, p.imageHint, p.title, "r-16x10") +
      '<div class="practice-body"><div class="method-icon sm">' + icon(p.icon) + "</div><h3>" + fmt(p.title) + "</h3><p>" +
      fmt(p.text) + "</p>" + link + "</div></article>";
  }).join(""));
  html("subjectMap", G.subjectMap.map(function (r) {
    return '<tr><th scope="row">' + fmt(r.subject) + "</th><td>" + fmt(r.tools) + "</td></tr>";
  }).join(""));
  html("toolGroups", G.tools.map(function (g) {
    return '<div class="tool-group reveal"><h3 class="card-title">' + fmt(g.group) + "</h3><ul>" +
      g.items.map(function (t) {
        return '<li><a href="' + esc(t.url) + '" target="_blank" rel="noopener"><b>' + esc(t.name) + "</b><span>" +
          esc(t.use) + "</span>" + icon("external") + "</a></li>";
      }).join("") + "</ul></div>";
  }).join(""));

  /* ---------- Certificates ---------- */
  var certs = D.certificates.slice().sort(function (a, b) { return b.year - a.year; });
  function certItem(c) {
    var actions = [];
    if (c.image) actions.push({ href: c.image, label: "Толук өлчөмдө ачуу", icon: "external", secondary: true });
    if (c.file) actions.push({ href: c.file, label: "Түп нускасын ачуу", icon: "download" });
    return {
      eyebrow: c.category + " · " + c.year, title: c.title, meta: c.issuer,
      image: c.image, w: c.w, h: c.h, photo: !!c.image, alt: "Документ: " + c.title,
      hint: "images/certificates/…webp", actions: actions
    };
  }
  function renderCerts(filter) {
    var list = certs.filter(function (c) { return !filter || c.category === filter; });
    html("certGrid", list.map(function (c, i) {
      return '<article class="cert' + (c.image ? "" : " cert--noimg") + '">' +
        '<div class="cert-thumb">' + (c.image
          ? '<img src="' + esc(sm(c.image)) + '" alt="" loading="lazy" decoding="async"' + (c.w ? ' width="' + c.w + '" height="' + c.h + '"' : "") + ">"
          : '<div class="cert-ph" aria-hidden="true">' + icon("award") + "<span>Сүрөтү жок</span></div>") + "</div>" +
        '<div class="cert-body"><span class="cert-year">' + c.year + '</span><span class="cert-cat">' + fmt(c.category) + "</span>" +
        '<h4><button type="button" class="stretched" data-cert="' + i + '" aria-haspopup="dialog">' + fmt(c.title) + "</button></h4>" +
        '<p class="cert-issuer">' + fmt(c.issuer) + "</p></div></article>";
    }).join(""));
    $("#certGrid").onclick = function (e) {
      var b = e.target.closest("[data-cert]");
      if (b) openLightbox(list.map(certItem), +b.getAttribute("data-cert"), b);
    };
  }
  buildFilters("certFilters", unique(certs.map(function (c) { return c.category; })), renderCerts);
  renderCerts("");

  /* ---------- Photos: gallery, strips ---------- */
  var GAL = D.gallery || { groups: [], items: [] };
  var groupLabel = {};
  GAL.groups.forEach(function (g) { groupLabel[g.key] = g.label; });
  function photoItem(p) {
    return { photo: true, eyebrow: groupLabel[p.group] || "", title: p.caption, image: p.image, w: p.w, h: p.h };
  }
  function byGroup(key) { return GAL.items.filter(function (p) { return !key || p.group === key; }); }

  // Short previews inside lessons / students / awards.
  $all(".photo-strip[data-group]").forEach(function (strip) {
    var list = byGroup(strip.getAttribute("data-group"));
    strip.innerHTML = list.slice(0, 6).map(function (p, i) {
      return '<button type="button" class="strip-item" data-photo="' + i + '" aria-haspopup="dialog" aria-label="' +
        esc(p.caption) + ' — чоңойтуу"><img src="' + esc(sm(p.image)) + '" alt="" loading="lazy" decoding="async" width="' +
        p.w + '" height="' + p.h + '"></button>';
    }).join("");
    strip.addEventListener("click", function (e) {
      var b = e.target.closest("[data-photo]");
      if (b) openLightbox(list.map(photoItem), +b.getAttribute("data-photo"), b);
    });
  });

  // Gallery with sub-section tabs and paging.
  var PAGE = 12, galState = { key: "", shown: PAGE };
  var galTabs = $("#galleryTabs"), galGrid = $("#galleryGrid"), galMore = $("#galleryMore");
  if (galTabs) {
    galTabs.innerHTML = [{ key: "", label: "Баары" }].concat(GAL.groups).map(function (g) {
      var n = byGroup(g.key).length;
      return '<button type="button" class="filter' + (g.key === "" ? " is-active" : "") + '" aria-pressed="' + (g.key === "") +
        '" data-value="' + esc(g.key) + '">' + esc(g.label) + ' <span class="count">' + n + "</span></button>";
    }).join("");
    galTabs.addEventListener("click", function (e) {
      var b = e.target.closest(".filter");
      if (b) setGalleryTab(b.getAttribute("data-value"));
    });
  }
  function setGalleryTab(key) {
    $all(".filter", galTabs).forEach(function (x) {
      var on = x.getAttribute("data-value") === key;
      x.classList.toggle("is-active", on); x.setAttribute("aria-pressed", String(on));
    });
    galState = { key: key, shown: PAGE };
    renderGallery();
  }
  function renderGallery() {
    if (!galGrid) return;
    var list = byGroup(galState.key);
    galGrid.innerHTML = list.slice(0, galState.shown).map(function (p, i) {
      return '<figure class="g-item"><button type="button" class="g-btn" data-g="' + i + '" aria-haspopup="dialog">' +
        '<img src="' + esc(sm(p.image)) + '" alt="' + esc(p.caption) + '" loading="lazy" decoding="async" width="' + p.w +
        '" height="' + p.h + '"></button><figcaption>' + fmt(p.caption) + "</figcaption></figure>";
    }).join("");
    galMore.hidden = list.length <= galState.shown;
    galMore.textContent = "Дагы көрсөтүү (" + (list.length - galState.shown) + ")";
    galGrid.onclick = function (e) {
      var b = e.target.closest("[data-g]");
      if (b) openLightbox(list.map(photoItem), +b.getAttribute("data-g"), b);
    };
  }
  if (galMore) galMore.addEventListener("click", function () {
    var first = galState.shown;
    galState.shown += PAGE;
    renderGallery();
    var next = galGrid.querySelectorAll(".g-btn")[first];
    if (next) next.focus({ preventScroll: true });
  });
  renderGallery();
  $all("[data-gallery-tab]").forEach(function (a) {
    a.addEventListener("click", function () { setGalleryTab(a.getAttribute("data-gallery-tab")); });
  });

  /* ---------- YouTube videos ----------
     Cards show a thumbnail only; the player loads in a large dialog when clicked. */
  function videoUrl(v) {
    return v.kind === "short" ? "https://www.youtube.com/shorts/" + v.id : "https://www.youtube.com/watch?v=" + v.id;
  }
  function videoCard(v, i) {
    return '<article class="video video--' + (v.kind === "short" ? "short" : "wide") + '">' +
      '<button type="button" class="video-play" data-video="' + i + '" aria-haspopup="dialog" aria-label="Видеону ойнотуу: ' + esc(v.title) + '">' +
      '<span class="video-frame"><img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' +
      '<span class="play">' + icon("play") + "</span></span>" +
      '<span class="video-title">' + fmt(v.title) + "</span></button></article>";
  }
  var vm = $("#videoModal"), vmOpener = null;
  function openVideo(v, opener) {
    vmOpener = opener;
    vm.classList.toggle("vm--short", v.kind === "short");
    $("#vmFrame").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) +
      '?autoplay=1&rel=0&playsinline=1" title="' + esc(v.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    $("#vmTitle").innerHTML = fmt(v.title);
    $("#vmLink").href = videoUrl(v);
    if (typeof vm.showModal === "function") vm.showModal(); else vm.setAttribute("open", "");
    document.documentElement.classList.add("no-scroll");
    $(".lb-close", vm).focus();
  }
  vm.addEventListener("close", function () {
    $("#vmFrame").innerHTML = ""; // stops playback
    document.documentElement.classList.remove("no-scroll");
    if (vmOpener && vmOpener.focus) vmOpener.focus();
  });
  vm.addEventListener("click", function (e) {
    if (e.target === vm || e.target.closest("[data-vm=close]")) vm.close();
  });
  $all(".video-set[data-section]").forEach(function (box) {
    var list = (D.videos || []).filter(function (v) { return v.section === box.getAttribute("data-section"); });
    var wide = [], shorts = [];
    list.forEach(function (v, i) { (v.kind === "short" ? shorts : wide).push(videoCard(v, i)); });
    box.innerHTML = (wide.length ? '<div class="video-wide-grid">' + wide.join("") + "</div>" : "") +
      (shorts.length ? '<div class="video-row">' + shorts.join("") + "</div>" : "");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-video]");
      if (b) openVideo(list[+b.getAttribute("data-video")], b);
    });
  });

  /* ---------- Goals ---------- */
  html("goalList", D.professionalGoals.goals.map(function (g, i) {
    return '<li class="goal reveal" style="--d:' + (i % 3) + '"><span class="goal-n">' + String(i + 1).padStart(2, "0") +
      "</span><h3>" + fmt(g.title) + "</h3><p>" + fmt(g.text) + "</p></li>";
  }).join(""));
  html("horizons", D.professionalGoals.horizons.map(function (h, i) {
    return '<div class="horizon reveal" style="--d:' + i + '"><span class="horizon-bar"><i style="--w:' + (34 + i * 33) +
      '%"></i></span><b>' + fmt(h.term) + "</b><p>" + fmt(h.text) + "</p></div>";
  }).join(""));

  /* ---------- Contact ---------- */
  var C = D.contact;
  function contactRow(ic, label, value, href) {
    var val = isTodo(value) || !href ? '<span>' + fmt(value) + "</span>"
      : '<a href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(value) + "</a>";
    return '<li><span class="c-icon">' + icon(ic) + "</span><div><small>" + esc(label) + "</small>" + val + "</div></li>";
  }
  var rows = [
    contactRow("mail", "Электрондук почта", C.contactEmail, "mailto:" + C.contactEmail),
    contactRow("phone", "Телефон", C.phone, "tel:" + String(C.phone).replace(/[^\d+]/g, ""))
  ];
  (C.socialLinks || []).forEach(function (s) {
    rows.push(contactRow("share", s.label, s.url ? (s.handle && !isTodo(s.handle) ? s.handle : s.url) : s.handle, s.url));
  });
  rows.push(contactRow("school", "Мектеп", C.address, ""));
  html("contactList", rows.join(""));

  var form = $("#contactForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = $("#cfStatus");
    if (!form.checkValidity()) {
      status.textContent = "Бардык талааларды толтуруңуз.";
      var bad = form.querySelector(":invalid"); if (bad) bad.focus();
      return;
    }
    if (isTodo(C.contactEmail)) {
      status.textContent = "E-mail дареги али көрсөтүлө элек (js/data.js → contact.contactEmail).";
      return;
    }
    var f = new FormData(form);
    var body = f.get("message") + "\n\n— " + f.get("name");
    window.location.href = "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(f.get("subject")) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "Почта программасы ачылууда…";
  });

  /* ---------- QR code ---------- */
  var portfolioUrl = (D.site && D.site.portfolioUrl) || location.href.split("#")[0];
  var qrBox = $("#qrBox");
  function drawQr() {
    try {
      var qr = window.qrcode(0, "M");
      qr.addData(portfolioUrl);
      qr.make();
      var n = qr.getModuleCount(), m = 2, size = n + m * 2, d = "";
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += "M" + (c + m) + " " + (r + m) + "h1v1h-1z";
      qrBox.innerHTML = '<svg viewBox="0 0 ' + size + " " + size + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#2f3d1a"/></svg>';
    } catch (err) { qrFallback(); }
  }
  function qrFallback() { qrBox.innerHTML = '<span class="qr-fallback">' + esc(portfolioUrl) + "</span>"; }
  function loadQr() {
    if (window.qrcode) return drawQr();
    var s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
    s.async = true;
    s.onload = drawQr;
    s.onerror = qrFallback;
    document.head.appendChild(s);
  }
  if ("IntersectionObserver" in window) {
    var qrIo = new IntersectionObserver(function (en) {
      if (en.some(function (x) { return x.isIntersecting; })) { qrIo.disconnect(); loadQr(); }
    }, { rootMargin: "600px" });
    qrIo.observe(qrBox);
  } else loadQr();

  $("#shareBtn").addEventListener("click", function () {
    var btn = this;
    function done(msg) { var old = btn.lastChild.textContent; btn.lastChild.textContent = " " + msg; setTimeout(function () { btn.lastChild.textContent = old; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(portfolioUrl).then(function () { done("Көчүрүлдү!"); }, function () { done(portfolioUrl); });
    else done(portfolioUrl);
  });

  /* ---------- Navigation ---------- */
  var header = $("#siteHeader");
  var toggle = $(".menu-toggle");
  var menu = $("#mobileMenu");
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Менюну жабуу" : "Менюну ачуу");
    toggle.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
    header.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 1100 && !menu.hidden) setMenu(false); });

  var toTop = $("#toTop");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    toTop.hidden = y < 900;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    $(".logo").focus({ preventScroll: true });
  });

  // Highlight the nav link of the section in view.
  var navLinks = $all('.nav-desktop a, .mobile-menu a');
  if ("IntersectionObserver" in window) {
    var secIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = "#" + en.target.id;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $all("main section[id]").forEach(function (s) { secIo.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $all(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
