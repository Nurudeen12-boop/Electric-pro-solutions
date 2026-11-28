/* Electric Pro Solutions: page behaviour (no build step, no dependencies) */
(function () {
  "use strict";

  /* ---------- Contact details (edit here if they ever change) ---------- */
  var WHATSAPP_NUMBER = "2349017375769"; // 09017375769 in international format, no "+"
  var BUSINESS = "Electric Pro Solutions";

  /* ---------- WhatsApp links ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var topic = a.getAttribute("data-topic");
    var text = "Hello " + BUSINESS + ", I'd like to ask about " + (topic || "your electrical services") + ".";
    a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Header: shadow on scroll + mobile menu ---------- */
  var header = document.querySelector(".site-header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Services tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".svc-tabs [role=tab]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".svc-panel"));
  tabs.forEach(function (t, i) {
    t.id = "tab-" + i;
    t.setAttribute("aria-controls", "panel-" + i);
    panels[i].id = "panel-" + i;
    panels[i].setAttribute("aria-labelledby", t.id);
  });
  function selectTab(i, focus) {
    tabs.forEach(function (t, k) {
      t.setAttribute("aria-selected", String(k === i));
      t.tabIndex = k === i ? 0 : -1;
      panels[k].hidden = k !== i;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(i); });
    t.addEventListener("keydown", function (e) {
      var n = tabs.length;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); selectTab((i + 1) % n, true); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); selectTab((i + n - 1) % n, true); }
    });
  });
  selectTab(0);

  /* ---------- Work photos ---------- */
  var PHOTOS = [
    { src: "images/layered-ceiling-led-lighting.jpg", t: "Layered ceiling with LED strip lighting", alt: "Layered ceiling with warm and white LED strip lighting" },
    { src: "images/three-ring-led-chandelier.jpg", t: "Three-ring LED chandelier", alt: "Three-ring LED chandelier with cove lighting and track spotlights" },
    { src: "images/house-exterior-lighting.jpg", t: "Exterior and wall lighting", alt: "House exterior at night with wall lights" },
    { src: "images/corridor-cove-and-pendant-lighting.jpg", t: "Corridor cove and pendant lighting", alt: "Corridor with blue cove lighting and pendant lamps" },
    { src: "images/arched-ceiling-cove-lighting.jpg", t: "Arched ceiling with cove lighting", alt: "Arched ceiling with coloured cove lighting and a ring pendant light" },
    { src: "images/crystal-crown-chandelier.jpg", t: "Crystal crown chandelier", alt: "Crystal crown chandelier with LED strip lighting" },
    { src: "images/blue-ring-light-ceiling.jpg", t: "Ring light and downlights", alt: "Ceiling ring light with downlights and a crystal chandelier" },
    { src: "images/rgb-cove-ring-light-ceiling.jpg", t: "Ring light with colour cove lighting", alt: "Ceiling with a ring light, downlights and colour cove lighting" },
    { src: "images/installing-crystal-chandelier.jpg", t: "Crystal chandelier installation", alt: "Electrician installing a crystal chandelier" },
    { src: "images/installing-ring-chandelier.jpg", t: "Ring chandelier installation", alt: "Electrician hanging a ring chandelier from the ceiling" },
    { src: "images/inverter-and-distribution-board.jpg", t: "Inverter and distribution board", alt: "Inverter installed next to a distribution board" }
  ];

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function photoFace(p, side, onTurn) {
    var f = el("button", "face " + side,
      '<img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" decoding="async"><span class="cap">' + p.t + "</span>");
    f.type = "button";
    f.setAttribute("aria-label", side === "front" ? "Turn to the next page" : "Turn back a page");
    f.addEventListener("click", onTurn);
    return f;
  }

  /* ---------- Page-turning book (tablet / desktop) ---------- */
  var bookEl = document.getElementById("book");
  var label = document.getElementById("bookLabel");
  var prevBtn = document.getElementById("bookPrev");
  var nextBtn = document.getElementById("bookNext");
  var sheets = [];
  var bookPos = 0;

  // Each sheet has a front (right-hand page) and a back (left-hand page once turned)
  var plan = [
    { front: "cover", back: "intro" },
    { front: PHOTOS[0], back: PHOTOS[1] },
    { front: PHOTOS[2], back: PHOTOS[3] },
    { front: PHOTOS[4], back: PHOTOS[5] },
    { front: PHOTOS[6], back: PHOTOS[7] },
    { front: PHOTOS[8], back: PHOTOS[9] },
    { front: PHOTOS[10], back: "cta" }
  ];
  var N = plan.length;

  function coverFace(onTurn) {
    var f = el("button", "face front cover",
      '<div class="page-text"><div class="logo-card"><img src="images/logo.png" alt="Electric Pro Solutions logo" style="position:static;height:auto"></div>' +
      "<h3>Our Work</h3><p>Tap to open the book</p></div>");
    f.type = "button";
    f.setAttribute("aria-label", "Open the book");
    f.addEventListener("click", onTurn);
    return f;
  }
  function introFace(onTurn) {
    var f = el("button", "face back",
      '<div class="page-text"><h3>Recent projects</h3><p>Lighting, inverter and installation work by Electric Pro Solutions. Tap a page to turn it.</p></div>');
    f.type = "button";
    f.setAttribute("aria-label", "Turn back to the cover");
    f.addEventListener("click", onTurn);
    return f;
  }
  function ctaFace() {
    var f = el("div", "face back cta",
      '<div class="page-text"><h3>Have a project in mind?</h3><p>Tell us what you need. We’re available 8:00 AM – 7:00 PM.</p>' +
      '<a class="btn btn-gold btn-sm" data-wa data-topic="a project" href="#contact">Chat on WhatsApp</a>' +
      '<a class="btn btn-line btn-sm" href="mailto:Aduajamiu97@gmail.com?subject=Enquiry%20for%20Electric%20Pro%20Solutions">Send an email</a></div>');
    var wa = f.querySelector("[data-wa]");
    wa.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hello " + BUSINESS + ", I'd like to ask about a project.");
    wa.target = "_blank"; wa.rel = "noopener";
    return f;
  }

  bookEl.appendChild(el("div", "book-back",
    '<div class="logo-card"><img src="images/logo.png" alt="" style="width:100%"></div><strong>Electric Pro Solutions</strong><span>Wiring · Installations · Lighting · Inverters</span>'));
  plan.forEach(function (pg, i) {
    var sheet = el("div", "sheet");
    var turnForward = function () { setBook(i + 1); };
    var turnBack = function () { setBook(i); };
    var front = pg.front === "cover" ? coverFace(turnForward) : photoFace(pg.front, "front", turnForward);
    var back = pg.back === "intro" ? introFace(turnBack) : pg.back === "cta" ? ctaFace() : photoFace(pg.back, "back", turnBack);
    sheet.appendChild(front);
    sheet.appendChild(back);
    bookEl.appendChild(sheet);
    sheets.push({ sheet: sheet, front: front, back: back });
  });

  function setBook(n) {
    bookPos = Math.max(0, Math.min(N, n));
    sheets.forEach(function (s, i) {
      var flipped = i < bookPos;
      s.sheet.classList.toggle("flipped", flipped);
      s.sheet.style.zIndex = flipped ? i + 1 : N - i;
      // Only the faces you can currently see take part in keyboard focus
      s.front.inert = flipped || i !== bookPos;
      s.back.inert = !flipped || i !== bookPos - 1;
    });
    bookEl.setAttribute("data-open", bookPos === 0 ? "0" : "1");
    label.textContent = bookPos === 0 ? "Cover" : bookPos === N ? "The end" : "Spread " + bookPos + " of " + (N - 1);
    prevBtn.disabled = bookPos === 0;
    nextBtn.disabled = bookPos === N;
  }
  prevBtn.addEventListener("click", function () { setBook(bookPos - 1); });
  nextBtn.addEventListener("click", function () { setBook(bookPos + 1); });
  document.querySelector(".book-stage").addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") setBook(bookPos + 1);
    if (e.key === "ArrowLeft") setBook(bookPos - 1);
  });
  setBook(0);

  /* ---------- Photo slider (phones) ---------- */
  var slideImg = document.getElementById("slideImg");
  var slideCap = document.getElementById("slideCap");
  var slideCount = document.getElementById("slideCount");
  var thumbs = document.getElementById("thumbs");
  var cur = 0;
  var thumbBtns = PHOTOS.map(function (p, i) {
    var b = el("button", "", '<img src="' + p.src + '" alt="" loading="lazy">');
    b.type = "button";
    b.setAttribute("aria-label", "Show photo " + (i + 1) + ": " + p.t);
    b.addEventListener("click", function () { showSlide(i); });
    thumbs.appendChild(b);
    return b;
  });
  function showSlide(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    var p = PHOTOS[cur];
    slideImg.src = p.src;
    slideImg.alt = p.alt;
    slideCap.textContent = p.t;
    slideCount.textContent = (cur + 1) + " / " + PHOTOS.length;
    thumbBtns.forEach(function (b, k) { b.setAttribute("aria-current", String(k === cur)); });
    var active = thumbBtns[cur];
    thumbs.scrollTo({ left: active.offsetLeft - thumbs.clientWidth / 2 + active.clientWidth / 2, behavior: "smooth" });
  }
  document.getElementById("slidePrev").addEventListener("click", function () { showSlide(cur - 1); });
  document.getElementById("slideNext").addEventListener("click", function () { showSlide(cur + 1); });
  var startX = null;
  var slideBox = document.querySelector(".slide");
  slideBox.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  slideBox.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) showSlide(cur + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });
  showSlide(0);
})();
