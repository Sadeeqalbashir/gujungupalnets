/* Gujungu Planet Resources Global — interactions (vanilla JS) */
(function () {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- header scroll state ---------- */
  const header = $(".site-header");
  const progress = $(".scroll-progress");
  const toTop = $(".to-top");
  const heroBg = $(".hero-bg");

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 24);
    if (toTop) toTop.classList.toggle("show", y > 500);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    }
    if (heroBg && !reduce) {
      const p = Math.min(y / (window.innerHeight || 1), 1);
      heroBg.style.transform = "translateY(" + p * 18 + "%) scale(" + (1.08 + p * 0.12) + ")";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const toggle = $(".menu-toggle");
  const mobileNav = $(".nav-mobile");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
  }

  /* ---------- scroll reveal + stagger ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add("in");
        if (el.hasAttribute("data-stagger")) {
          Array.from(el.children).forEach((c, i) => {
            c.style.transitionDelay = i * 0.08 + "s";
          });
        }
        io.unobserve(el);
      });
    },
    { rootMargin: "-60px 0px", threshold: 0.05 }
  );
  $$("[data-reveal], [data-stagger]").forEach((el) => {
    const d = el.getAttribute("data-delay");
    if (d) el.style.transitionDelay = d + "s";
    io.observe(el);
  });

  /* ---------- count up ---------- */
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const to = parseInt(el.getAttribute("data-to"), 10) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const dur = 1600;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / dur, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    },
    { rootMargin: "-40px" }
  );
  $$("[data-count]").forEach((el) => cio.observe(el));

  /* ---------- 3D tilt cards ---------- */
  if (!reduce) {
    $$(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateX(" + (-py * 8).toFixed(2) + "deg) rotateY(" + (px * 8).toFixed(2) + "deg) translateZ(0)";
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
      });
    });

    /* ---------- magnetic buttons ---------- */
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform =
          "translate(" + ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(2) + "px," +
          ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(2) + "px)";
      });
      el.addEventListener("pointerleave", () => (el.style.transform = "translate(0,0)"));
    });
  }

  /* ---------- interactive hero showcase ---------- */
  const showcase = $(".showcase");
  if (showcase) {
    const inner = $(".showcase-inner", showcase);
    const spot = $(".showcase-spot", showcase);
    const slides = $$(".showcase-stage img", showcase);
    const tabs = $$(".showcase-tabs button", showcase);
    const capTitle = $(".showcase-cap p:first-child", showcase);
    const capNote = $(".showcase-cap p:last-child", showcase);

    function select(idx) {
      slides.forEach((s, i) => s.classList.toggle("active", i === idx));
      tabs.forEach((t, i) => t.classList.toggle("active", i === idx));
      const t = tabs[idx];
      capTitle.textContent = t.getAttribute("data-title");
      capNote.textContent = t.getAttribute("data-note");
      const cap = $(".showcase-cap", showcase);
      cap.classList.remove("rise");
      void cap.offsetWidth;
      cap.classList.add("rise");
    }
    tabs.forEach((t, i) => {
      t.addEventListener("mouseenter", () => select(i));
      t.addEventListener("focus", () => select(i));
      t.addEventListener("click", () => select(i));
    });

    if (!reduce) {
      showcase.addEventListener("pointermove", (e) => {
        const r = showcase.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width;
        const my = (e.clientY - r.top) / r.height;
        inner.style.transform =
          "rotateX(" + ((0.5 - my) * 20).toFixed(2) + "deg) rotateY(" + ((mx - 0.5) * 24).toFixed(2) + "deg)";
        spot.style.transform = "translate(" + ((mx - 0.5) * 36).toFixed(1) + "px," + ((my - 0.5) * 28).toFixed(1) + "px)";
        slides.forEach((s) => {
          if (s.classList.contains("active"))
            s.style.translate = ((mx - 0.5) * 36).toFixed(1) + "px " + ((my - 0.5) * 28).toFixed(1) + "px";
        });
      });
      showcase.addEventListener("pointerleave", () => {
        inner.style.transform = "rotateX(0) rotateY(0)";
        spot.style.transform = "translate(0,0)";
        slides.forEach((s) => (s.style.translate = "0px 0px"));
      });
    }
  }

  /* ---------- CEO portrait parallax ---------- */
  const ceoImg = $(".ceo-photo img");
  if (ceoImg && !reduce) {
    window.addEventListener(
      "scroll",
      () => {
        const r = ceoImg.getBoundingClientRect();
        const p = 1 - (r.top + r.height / 2) / (window.innerHeight || 1);
        ceoImg.style.objectPosition = "center " + (30 + p * 20).toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  /* ---------- back to top ---------- */
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- footer year ---------- */
  const yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
