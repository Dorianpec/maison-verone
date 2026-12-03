/* Maison Vérone : la page d'accueil */
(function () {
  "use strict";

  /* ---------- Catalogue (catalogue.js) ---------- */
  var PIECES = window.MV.pieces.filter(function (p) { return p.id !== "veste-verone"; });
  var LABELS = { manteaux: "Manteau", hauts: "Maille & chemise", pantalons: "Pantalon", chaussures: "Chaussures & sac", fleurs: "Fleurs" };

  var grid = document.getElementById("grid");
  PIECES.forEach(function (p, i) {
    var isFleur = p.cat === "fleurs";
    var card = document.createElement("article");
    card.className = "card";
    card.dataset.cat = p.cat;
    card.style.transitionDelay = (i % 4) * 90 + "ms";
    card.innerHTML =
      '<div class="card-media">' +
        '<img src="images/collection/' + p.id + '.jpg" alt="' + p.nom + ' – ' + p.desc + '" loading="lazy">' +
        '<span class="card-tag">' + LABELS[p.cat] + "</span>" +
        '<a class="card-cta" href="reserver.html?piece=' + p.id + '" target="_blank" rel="noopener">' +
          (isFleur ? "Commander à la boutique" : "Mettre de côté 48 h") +
        "</a>" +
      "</div>" +
      '<div class="card-body"><div><h3>' + p.nom + "</h3><p>" + p.desc + '</p></div></div>';
    grid.appendChild(card);
  });

  /* ---------- Filtres ---------- */
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      var f = btn.dataset.f;
      grid.querySelectorAll(".card").forEach(function (c, i) {
        var show = f === "tout" || c.dataset.cat === f;
        c.classList.toggle("is-hidden", !show);
        if (show) {
          c.classList.remove("is-in");
          void c.offsetWidth;
          c.style.transitionDelay = "0ms";
          requestAnimationFrame(function () { c.classList.add("is-in"); });
        }
      });
    });
  });

  /* ---------- Révélations au défilement ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal, .card").forEach(function (el) { io.observe(el); });

  /* ---------- Moodboard ---------- */
  var moodImgs = PIECES.map(function (p) { return "images/collection/" + p.id + ".jpg"; });
  document.querySelectorAll(".mood-row").forEach(function (row, r) {
    var list = r === 0 ? moodImgs.slice(0, 8) : moodImgs.slice(8);
    list = list.concat(list);
    list.forEach(function (src) {
      var im = document.createElement("img");
      im.src = src; im.alt = ""; im.loading = "lazy";
      row.appendChild(im);
    });
  });

  /* ---------- Hero : la veste qui s'assemble ---------- */
  var hero = document.getElementById("veste");
  var media = document.getElementById("heroMedia");
  var intro = document.getElementById("heroIntro");
  var imgStart = document.getElementById("hmStart");
  var imgEnd = document.getElementById("hmEnd");
  var canvas = document.getElementById("hmCanvas");
  var ctx = canvas.getContext("2d");
  var steps = document.querySelectorAll("#heroSteps li");
  var finalBox = document.getElementById("heroFinal");
  var bar = document.getElementById("heroBar");
  var nav = document.getElementById("nav");
  var hasVideo = false;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function smooth(t) { return t * t * (3 - 2 * t); }

  // Animation de la veste : 61 images tirées de la vidéo Kling, dessinées selon le défilement.
  // Fonctionne aussi sur téléphone (pas de lecture vidéo nécessaire).
  var N = 61, frames = [], loaded = 0, lastDrawn = -1, wantFrame = 0;
  for (var k = 1; k <= N; k++) {
    (function (k) {
      var im = new Image();
      im.onload = function () {
        loaded++;
        if (k === 1 && !hasVideo) { hasVideo = true; hero.classList.add("has-video"); }
        if (k - 1 === wantFrame) { lastDrawn = -1; drawFrame(wantFrame); }
      };
      im.src = "images/veste/f" + String(k).padStart(3, "0") + ".jpg";
      frames[k - 1] = im;
    })(k);
  }
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); lastDrawn = -1;
    }
  }
  function drawFrame(i) {
    wantFrame = i;
    var im = frames[i];
    // si l'image voulue n'est pas encore chargée, prendre la plus proche déjà chargée
    if (!im || !im.complete || !im.naturalWidth) {
      for (var d = 1; d < N; d++) {
        var a1 = frames[i - d], b1 = frames[i + d];
        if (a1 && a1.complete && a1.naturalWidth) { im = a1; break; }
        if (b1 && b1.complete && b1.naturalWidth) { im = b1; break; }
      }
      if (!im || !im.naturalWidth) return;
    }
    if (im === frames[lastDrawn]) return;
    sizeCanvas();
    var cw = canvas.width, ch = canvas.height, iw = im.naturalWidth, ih = im.naturalHeight;
    var s = Math.max(cw / iw, ch / ih), dw = iw * s, dh = ih * s;
    ctx.fillStyle = "#EFE8DC"; ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    lastDrawn = frames.indexOf(im);
  }

  var parallaxEls = document.querySelectorAll(".parallax");
  var moodRows = document.querySelectorAll(".mood-row");

  function update() {
    var vh = window.innerHeight;
    var rect = hero.getBoundingClientRect();
    var total = hero.offsetHeight - vh;
    var p = clamp(-rect.top / total, 0, 1);

    // Introduction (logo) qui s'efface
    var io_ = clamp(1 - (p - 0.01) / 0.08, 0, 1);
    intro.style.opacity = io_;
    intro.style.transform = "scale(" + (1 + (1 - io_) * 0.12) + ")";
    intro.style.visibility = io_ <= 0 ? "hidden" : "visible";

    // Assemblage
    var a = clamp((p - 0.06) / 0.72, 0, 1);
    if (hasVideo) {
      drawFrame(Math.round(a * (N - 1)));
    } else {
      var s = smooth(a);
      imgStart.style.opacity = 1 - smooth(clamp((a - 0.35) / 0.5, 0, 1));
      imgStart.style.transform = "scale(" + (1 - s * 0.05) + ")";
      imgStart.style.filter = "blur(" + (smooth(clamp((a - 0.4) / 0.5, 0, 1)) * 6) + "px)";
      imgEnd.style.opacity = smooth(clamp((a - 0.3) / 0.55, 0, 1));
      imgEnd.style.transform = "scale(" + (1.08 - s * 0.08) + ")";
    }
    media.style.transform = "scale(" + (1.06 - p * 0.06) + ")";

    // Textes qui apparaissent
    steps.forEach(function (li) {
      var on = p >= parseFloat(li.dataset.from) && p < parseFloat(li.dataset.to);
      li.classList.toggle("is-on", on);
    });
    finalBox.classList.toggle("is-on", p >= 0.8);
    bar.style.width = (p * 100) + "%";

    nav.classList.toggle("is-solid", rect.bottom < vh * 0.6 || window.scrollY > hero.offsetHeight - vh);

    // Parallaxe
    parallaxEls.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = parseFloat(el.dataset.speed || 0.1);
      el.style.transform = "translateY(" + ((r.top + r.height / 2 - vh / 2) * -k) + "px)";
    });

    // Moodboard qui glisse avec le défilement
    moodRows.forEach(function (row) {
      var r = row.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var dir = parseFloat(row.dataset.dir);
      var x = (r.top - vh) * 0.35 * dir;
      row.style.transform = "translateX(" + (dir > 0 ? x - 200 : x - 600) + "px)";
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { lastDrawn = -1; onScroll(); });
  update();

  /* ---------- Chat de l'assistant (Crisp) ---------- */
  var toast = document.getElementById("toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove("is-on"); }, 4200);
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-chat]");
    if (!btn) return;
    e.preventDefault();
    var msg = btn.getAttribute("data-chat");
    window.$crisp = window.$crisp || [];
    window.$crisp.push(["set", "message:text", [msg]]);
    window.$crisp.push(["do", "chat:show"]);
    window.$crisp.push(["do", "chat:open"]);
    setTimeout(function () {
      if (!document.querySelector(".crisp-client")) {
        showToast("Le chat a besoin d'une connexion internet pour s'ouvrir.");
      }
    }, 2500);
  });
})();
