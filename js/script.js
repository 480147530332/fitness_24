/**
 * FITNESS CLUB — SURESH MORE
 * Main interactive frontend controller (Vanilla ES6, zero heavy dependencies)
 */
(function () {
  "use strict";

  const CONFIG = window.SITE_CONFIG || {};
  const PROGRAMS = window.PROGRAMS_DATA || [];
  const CLIENTS = window.CLIENTS_DATA || [];
  const GALLERY = window.GALLERY_ITEMS || [];
  const VIDEOS = window.GALLERY_VIDEOS || [];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Utilities ---------- */
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const waLink = (message) => {
    const num = CONFIG.whatsappNumber || "919167633007";
    const msg = message || CONFIG.whatsappDefaultMessage || "Hello Suresh Sir, I am interested in personal fitness training.";
    return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  };

  /* ---------- Inline Crisp SVG Icons ---------- */
  const ICONS = {
    dumbbell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22c4.4 0 7.5-3.2 7.5-7.4 0-3.7-2.6-6.2-4.6-8.4-.4 2.1-1.6 3.2-2.9 3.6 0-3.5-1.7-6-4-7.8 0 3.7-3.5 6.7-3.5 12.6C4.5 18.8 7.6 22 12 22z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4M8 21h8M12 17v4M6 3h12v6a6 6 0 0 1-12 0V3z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l8 4v6c0 5-3.5 9.3-8 10-4.5-.7-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.05 24l6.33-1.66a11.85 11.85 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.8 11.8 0 0 0-3.44-8.41zM12.06 21.78h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
  };

  /* ---------- Optional GA4 Loader ---------- */
  function initAnalytics() {
    const id = CONFIG.analytics && CONFIG.analytics.ga4MeasurementId;
    if (!id) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  /* ---------- Page Loader ---------- */
  function initLoader() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;
    const hide = () => loader.classList.add("is-hidden");
    if (document.readyState === "complete") {
      setTimeout(hide, 120);
    } else {
      window.addEventListener("load", () => setTimeout(hide, 120), { once: true });
      setTimeout(hide, 1600); // fail-safe so loader never lingers
    }
  }

  /* ---------- Subtle Cursor Glow ---------- */
  function initCursorGlow() {
    if (!finePointer || reducedMotion) return;
    const glow = document.getElementById("cursor-glow");
    if (!glow) return;
    let rafId = null;
    let tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.style.opacity = "1";
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          glow.style.left = `${tx}px`;
          glow.style.top = `${ty}px`;
          rafId = null;
        });
      }
    }, { passive: true });
    document.addEventListener("mouseleave", () => {
      glow.style.opacity = "0";
    });
  }

  /* ---------- Hero Ambient Particles & Mouse Parallax ---------- */
  function initHeroEffects() {
    if (reducedMotion) return;
    const container = document.getElementById("hero-particles");
    if (container) {
      const count = window.innerWidth < 768 ? 8 : 16;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "hero-particle";
        const size = 2 + Math.random() * 4;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${Math.random() * 100}%`;
        dot.style.setProperty("--dur", `${6 + Math.random() * 8}s`);
        dot.style.animationDelay = `${-Math.random() * 8}s`;
        frag.appendChild(dot);
      }
      container.appendChild(frag);
    }

    if (finePointer) {
      const hero = document.getElementById("home");
      const frame = document.getElementById("hero-portrait-frame");
      if (hero && frame) {
        hero.addEventListener("mousemove", (e) => {
          const rect = hero.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          frame.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${y * -5}deg) translate3d(${x * 10}px, ${y * 8}px, 0)`;
        }, { passive: true });
        hero.addEventListener("mouseleave", () => {
          frame.style.transform = "";
        });
      }
    }
  }

  /* ---------- Sticky Header, Scrollspy & Back-to-Top ---------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const backTop = document.getElementById("back-top-btn");
    const hamburger = document.getElementById("hamburger-btn");
    const drawer = document.getElementById("mobile-drawer");
    const drawerClose = document.getElementById("drawer-close-btn");
    const allNavLinks = document.querySelectorAll(".nav-link, .drawer-links a");
    const sections = document.querySelectorAll("main section[id]");

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (backTop) backTop.classList.toggle("is-visible", y > 480);

      let current = "home";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 150;
        if (y >= top) current = sec.id;
      });
      allNavLinks.forEach((link) => {
        const match = link.getAttribute("href") === `#${current}`;
        link.classList.toggle("is-active", match);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setDrawer = (open) => {
      if (!drawer || !hamburger) return;
      drawer.classList.toggle("is-open", open);
      hamburger.classList.toggle("is-open", open);
      hamburger.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    hamburger?.addEventListener("click", () => {
      setDrawer(!drawer.classList.contains("is-open"));
    });
    drawerClose?.addEventListener("click", () => setDrawer(false));
    drawer?.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    drawer?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
        setDrawer(false);
      }
    });
  }

  /* ---------- Scroll Reveal & Animated Counters ---------- */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reducedMotion) {
      const revObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => revObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const counters = document.querySelectorAll("[data-counter]");
    const animateCounter = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.suffix || "";
      if (reducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const cntObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45 }
      );
      counters.forEach((el) => cntObs.observe(el));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------- 3D Card Tilt (desktop fine pointer only) ---------- */
  function attachTilt(cards) {
    if (!finePointer || reducedMotion) return;
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${y * -6}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Modal Manager ---------- */
  const activeModal = { el: null };
  function openModal(el) {
    if (!el) return;
    if (activeModal.el && activeModal.el !== el) closeModal(activeModal.el);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    activeModal.el = el;
    const focusable = el.querySelector("button, [href], video");
    focusable?.focus({ preventScroll: true });
  }
  function closeModal(el) {
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const video = el.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    if (activeModal.el === el) activeModal.el = null;
  }
  document.addEventListener("click", (e) => {
    const closeTrigger = e.target.closest("[data-modal-close]");
    if (closeTrigger) {
      closeModal(closeTrigger.closest(".modal"));
    } else if (e.target.classList.contains("modal")) {
      closeModal(e.target);
    }
  });

  /* ---------- Render Training Programs ---------- */
  function renderPrograms() {
    const grid = document.getElementById("programs-grid");
    const modal = document.getElementById("program-modal");
    const modalBody = document.getElementById("program-modal-body");
    if (!grid || !PROGRAMS.length) return;

    grid.innerHTML = PROGRAMS.map((p, idx) => `
      <article class="program-card reveal" style="--r-delay:${(idx % 4) * 0.06}s">
        <div class="program-media">
          <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="420" height="260" loading="lazy">
          <span class="program-cat">${esc(p.category)}</span>
          <div class="program-icon">${ICONS[p.icon] || ICONS.dumbbell}</div>
        </div>
        <div class="program-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.shortDesc)}</p>
          <div class="program-actions">
            <button type="button" class="btn-ghost-accent" data-program-id="${esc(p.id)}">
              Learn More ${ICONS.arrowRight}
            </button>
            <a class="program-wa-btn" href="${esc(waLink(p.whatsappMsg))}" target="_blank" rel="noopener noreferrer" aria-label="Enquire about ${esc(p.title)} on WhatsApp">
              ${ICONS.whatsapp} Enquire
            </a>
          </div>
        </div>
      </article>
    `).join("");

    attachTilt(grid.querySelectorAll(".program-card"));

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-program-id]");
      if (!btn || !modal || !modalBody) return;
      const prog = PROGRAMS.find((item) => item.id === btn.dataset.programId);
      if (!prog) return;
      modalBody.innerHTML = `
        <img class="modal-program-img" src="${esc(prog.image)}" alt="${esc(prog.imageAlt)}" width="600" height="338">
        <span class="badge-duration">${esc(prog.category)}</span>
        <h3 style="font-size:1.5rem;margin-top:0.65rem;margin-bottom:0.55rem;">${esc(prog.title)}</h3>
        <p style="color:#B7BBC3;margin-bottom:0.85rem;">${esc(prog.fullDesc)}</p>
        <p style="font-size:0.88rem;color:#FF8A3D;font-weight:600;margin-bottom:0.4rem;">Key Focus Areas</p>
        <ul class="modal-list">
          ${prog.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
        <p style="font-size:0.88rem;color:#B7BBC3;margin-bottom:1.25rem;"><strong style="color:#fff;">Best suited for:</strong> ${esc(prog.idealFor)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="${esc(waLink(prog.whatsappMsg))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
            ${ICONS.whatsapp} Enquire on WhatsApp
          </a>
          <a href="#contact" class="btn btn-outline" data-modal-close>Book Consultation</a>
        </div>
      `;
      openModal(modal);
    });
  }

  /* ---------- Render Client Success Stories (Real Gallery Photos + Slider + Modal) ---------- */
  function clientPhotoMarkup(c, extraClass = "") {
    if (c.photo) {
      return `
        <div class="client-photo ${extraClass}">
          <img src="${esc(c.photo)}" alt="${esc(c.photoAlt || `${c.name} with personal trainer Suresh More`)}" width="600" height="450" loading="lazy">
        </div>`;
    }
    return `<div class="client-avatar ${extraClass}" aria-hidden="true">${esc(c.initials || c.name.slice(0, 2).toUpperCase())}</div>`;
  }

  function clientMetaBadges(c) {
    return [
      c.durationLabel ? `<span class="badge-duration">${ICONS.clock} ${esc(c.durationLabel)}</span>` : "",
      c.locationLabel ? `<span class="badge-duration">${esc(c.locationLabel)}</span>` : "",
      c.category ? `<span class="badge-cat">${esc(c.category)}</span>` : "",
      c.isDemo ? '<span class="badge-demo">Demo</span>' : ""
    ].filter(Boolean).join("");
  }

  function renderClients() {
    const track = document.getElementById("story-slider-track");
    const dotsWrap = document.getElementById("slider-dots");
    const grid = document.getElementById("clients-grid");
    const modal = document.getElementById("client-modal");
    const modalBody = document.getElementById("client-modal-body");
    if (!CLIENTS.length || !grid) return;

    const featured = CLIENTS;
    if (track && dotsWrap) {
      track.innerHTML = featured.map((c) => `
        <article class="story-slide">
          ${clientPhotoMarkup(c, "client-photo--slider")}
          <div>
            <div class="story-slide-meta">
              ${clientMetaBadges(c)}
            </div>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.fullText)}</p>
            <button type="button" class="btn-ghost-accent" data-client-id="${esc(c.id)}">
              Read Full Story ${ICONS.arrowRight}
            </button>
          </div>
        </article>
      `).join("");

      dotsWrap.innerHTML = featured.map((_, i) => `
        <button type="button" class="slider-dot${i === 0 ? " is-active" : ""}" data-slide="${i}" aria-label="Go to client profile ${i + 1}"></button>
      `).join("");

      let currentSlide = 0;
      const dots = dotsWrap.querySelectorAll(".slider-dot");
      const goTo = (index) => {
        currentSlide = (index + featured.length) % featured.length;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
      };

      document.getElementById("slider-prev")?.addEventListener("click", () => goTo(currentSlide - 1));
      document.getElementById("slider-next")?.addEventListener("click", () => goTo(currentSlide + 1));
      dotsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-slide]");
        if (btn) goTo(Number(btn.dataset.slide));
      });

      let timer = null;
      const startAuto = () => {
        if (reducedMotion || featured.length <= 1) return;
        clearInterval(timer);
        timer = setInterval(() => goTo(currentSlide + 1), 6500);
      };
      const sliderWrap = document.getElementById("story-slider-wrap");
      sliderWrap?.addEventListener("mouseenter", () => clearInterval(timer));
      sliderWrap?.addEventListener("mouseleave", startAuto);
      startAuto();
    }

    // Balanced Photo Grid of Real Client Moments from Gallery
    grid.innerHTML = CLIENTS.map((c, idx) => `
      <article class="client-card client-card--photo reveal" style="--r-delay:${(idx % 2) * 0.08}s">
        ${clientPhotoMarkup(c, "client-photo--card")}
        <div class="client-card-body">
          <div class="client-card-badges">
            ${clientMetaBadges(c)}
          </div>
          <h3>${esc(c.name)}</h3>
          <p class="client-card-text">${esc(c.shortText)}</p>
          <div class="client-card-footer">
            <span class="client-tag">${esc(c.locationLabel || c.category)}</span>
            <button type="button" class="btn-ghost-accent" data-client-id="${esc(c.id)}">
              Read More ${ICONS.arrowRight}
            </button>
          </div>
        </div>
      </article>
    `).join("");

    // Shared Read More modal handler
    const openClient = (id) => {
      const c = CLIENTS.find((item) => item.id === id);
      if (!c || !modal || !modalBody) return;
      modalBody.innerHTML = `
        ${c.photo ? `<img class="modal-program-img" style="object-position:center 18%;" src="${esc(c.photo)}" alt="${esc(c.photoAlt || c.name)}" width="640" height="480">` : ""}
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.65rem;">
          ${clientMetaBadges(c)}
        </div>
        <h3 style="font-size:1.5rem;margin-bottom:0.55rem;">${esc(c.name)}</h3>
        <p style="color:#E2E5EB;font-size:0.98rem;line-height:1.72;margin-bottom:1.1rem;">${esc(c.fullText)}</p>
        <p style="font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#FF8A3D;margin-bottom:0.5rem;">Coaching Focus</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.25rem;">
          ${(c.focusAreas || []).map((f) => `<span class="badge-cat">${esc(f)}</span>`).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
          <a href="${esc(waLink(`Hello Suresh Sir, I saw your client coaching gallery (${c.name}) and am interested in personal training.`))}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
            ${ICONS.whatsapp} Start Training
          </a>
          <a href="#contact" class="btn btn-outline btn-sm" data-modal-close>Book Consultation</a>
        </div>
      `;
      openModal(modal);
    };

    document.getElementById("clients")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-client-id]");
      if (btn) openClient(btn.dataset.clientId);
    });
  }

  /* ---------- Render Gallery + Filter + Lightbox + Videos ---------- */
  function renderGallery() {
    const grid = document.getElementById("masonry-gallery");
    const filterBar = document.getElementById("gallery-filters");
    const lightbox = document.getElementById("lightbox-modal");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    if (!grid || !GALLERY.length) return;

    let visibleList = [...GALLERY];
    let currentIndex = 0;

    const drawGrid = (cat) => {
      visibleList = cat === "all" ? [...GALLERY] : GALLERY.filter((i) => i.category === cat);
      grid.innerHTML = visibleList.map((item, idx) => `
        <button type="button" class="gallery-card" data-g-idx="${idx}" aria-label="View photo: ${esc(item.title)}">
          <img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy">
          <span class="gallery-cat-badge">${esc(item.categoryLabel)}</span>
          <span class="gallery-zoom-badge" aria-hidden="true">${ICONS.zoom}</span>
          <span class="gallery-overlay">
            <span class="gallery-overlay-title">${esc(item.title)}</span>
            <span class="gallery-overlay-caption">${esc(item.caption)}</span>
          </span>
        </button>
      `).join("");
    };

    drawGrid("all");

    filterBar?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      drawGrid(btn.dataset.filter);
    });

    const showLightbox = (idx) => {
      currentIndex = (idx + visibleList.length) % visibleList.length;
      const item = visibleList[currentIndex];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbTitle) lbTitle.textContent = `${item.title} (${currentIndex + 1}/${visibleList.length})`;
      if (lbCaption) lbCaption.textContent = item.caption;
      openModal(lightbox);
    };

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-g-idx]");
      if (card) showLightbox(Number(card.dataset.gIdx));
    });

    lbPrev?.addEventListener("click", (e) => {
      e.stopPropagation();
      showLightbox(currentIndex - 1);
    });
    lbNext?.addEventListener("click", (e) => {
      e.stopPropagation();
      showLightbox(currentIndex + 1);
    });

    // Touch swipe in lightbox
    let touchStartX = 0;
    lightbox?.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightbox?.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) {
        showLightbox(diff > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    }, { passive: true });

    // Keyboard controls for lightbox & all modals
    document.addEventListener("keydown", (e) => {
      if (!activeModal.el) return;
      if (e.key === "Escape") closeModal(activeModal.el);
      if (activeModal.el === lightbox) {
        if (e.key === "ArrowLeft") showLightbox(currentIndex - 1);
        if (e.key === "ArrowRight") showLightbox(currentIndex + 1);
      }
    });

    // Training Videos (click-to-play, zero autoplay bandwidth waste!)
    const videosGrid = document.getElementById("videos-grid");
    const videoModal = document.getElementById("video-modal");
    const videoPlayer = document.getElementById("modal-video-player");
    const videoTitle = document.getElementById("modal-video-title");

    if (videosGrid && VIDEOS.length) {
      videosGrid.innerHTML = VIDEOS.map((v, idx) => `
        <button type="button" class="video-card" data-v-idx="${idx}" aria-label="Play training video: ${esc(v.title)}">
          <div class="video-thumb">
            <img src="${esc(v.poster)}" alt="${esc(v.title)} preview thumbnail" width="420" height="260" loading="lazy">
            <span class="play-btn-overlay">
              <span class="play-circle">${ICONS.play}</span>
            </span>
          </div>
          <div class="video-info">
            <span>${esc(v.category)}</span>
            <h3>${esc(v.title)}</h3>
            <p>${esc(v.desc)}</p>
          </div>
        </button>
      `).join("");

      videosGrid.addEventListener("click", (e) => {
        const card = e.target.closest("[data-v-idx]");
        if (!card || !videoModal || !videoPlayer) return;
        const vid = VIDEOS[Number(card.dataset.vIdx)];
        if (!vid) return;
        videoPlayer.src = vid.src;
        if (videoTitle) videoTitle.textContent = vid.title;
        openModal(videoModal);
        videoPlayer.play().catch(() => {});
      });
    }
  }

  /* ---------- Contact Form (Real Working Submission — Zero Fake Alerts) ---------- */
  function initContactForm() {
    const form = document.getElementById("enquiry-form");
    const status = document.getElementById("form-status");
    const waDirectBtn = document.getElementById("send-whatsapp-btn");
    const emailDirectBtn = document.getElementById("send-email-btn");
    const submitBtn = document.getElementById("form-submit-btn");
    const helper = document.getElementById("form-helper");
    if (!form || !status) return;

    const backend = CONFIG.formBackend || {};
    const hasRemoteBackend = Boolean(backend.formspreeEndpoint || backend.web3formsKey);

    if (hasRemoteBackend && submitBtn && helper) {
      submitBtn.hidden = false;
      helper.textContent = "Your enquiry will be sent directly to Suresh More, or you can message instantly on WhatsApp.";
    }

    const setStatus = (type, text) => {
      status.className = `form-status is-visible is-${type}`;
      status.textContent = text;
    };

    const validateAndRead = () => {
      const nameEl = form.querySelector("#enq-name");
      const phoneEl = form.querySelector("#enq-phone");
      const emailEl = form.querySelector("#enq-email");
      const typeEl = form.querySelector("#enq-type");
      const locEl = form.querySelector("#enq-location");
      const msgEl = form.querySelector("#enq-message");

      const errors = {
        name: "",
        phone: "",
        email: ""
      };

      const name = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      const email = emailEl.value.trim();
      const type = typeEl.value;
      const location = locEl.value;
      const message = msgEl.value.trim();

      if (name.length < 2) errors.name = "Please enter your full name.";
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) {
        errors.phone = "Please enter a valid 10-digit phone number.";
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Please enter a valid email address.";
      }

      form.querySelector('[data-err="name"]').textContent = errors.name;
      form.querySelector('[data-err="phone"]').textContent = errors.phone;
      form.querySelector('[data-err="email"]').textContent = errors.email;

      nameEl.classList.toggle("is-invalid", Boolean(errors.name));
      phoneEl.classList.toggle("is-invalid", Boolean(errors.phone));
      emailEl.classList.toggle("is-invalid", Boolean(errors.email));

      if (errors.name || errors.phone || errors.email) {
        setStatus("error", "Please fix the highlighted fields before sending your enquiry.");
        return null;
      }

      return { name, phone, email, type, location, message };
    };

    const buildText = (d) =>
      [
        "Hello Suresh Sir, I am interested in personal fitness training.",
        `Name: ${d.name}`,
        `Phone: ${d.phone}`,
        d.email ? `Email: ${d.email}` : null,
        `Preferred Training: ${d.type}`,
        `Preferred Location: ${d.location}`,
        d.message ? `Message: ${d.message}` : null
      ]
        .filter(Boolean)
        .join("\n");

    waDirectBtn?.addEventListener("click", () => {
      const data = validateAndRead();
      if (!data) return;
      const url = waLink(buildText(data));
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("info", "WhatsApp opened with your enquiry details pre-filled. Please tap Send in WhatsApp to complete.");
    });

    emailDirectBtn?.addEventListener("click", () => {
      const data = validateAndRead();
      if (!data) return;
      const subject = `Personal Training Enquiry — ${data.name} (${data.location})`;
      const href = `mailto:${CONFIG.email || "sureshmore24@gmail.com"}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText(data))}`;
      window.location.href = href;
      setStatus("info", "Your email app opened with your enquiry pre-filled. Please press Send to deliver your message.");
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = validateAndRead();
      if (!data) return;

      if (!hasRemoteBackend) {
        // Default honest action when no server endpoint is configured yet
        const url = waLink(buildText(data));
        window.open(url, "_blank", "noopener,noreferrer");
        setStatus("info", "WhatsApp opened with your enquiry pre-filled. Tap Send inside WhatsApp to reach Suresh More directly.");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      try {
        let res;
        if (backend.formspreeEndpoint) {
          res = await fetch(backend.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
        } else {
          res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: backend.web3formsKey,
              subject: `New Fitness Enquiry from ${data.name}`,
              ...data
            })
          });
        }

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus("success", "Thank you! Your enquiry was submitted successfully. Suresh More will contact you shortly.");
        form.reset();
      } catch (err) {
        setStatus("error", "Could not deliver the form right now. Please tap 'Send via WhatsApp' or call +91 9167633007 directly.");
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Enquiry";
        }
      }
    });
  }

  /* ---------- Dynamic Year & WhatsApp Link Hydration ---------- */
  function hydrateGlobals() {
    const yr = document.getElementById("current-year");
    if (yr) yr.textContent = String(new Date().getFullYear());

    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.setAttribute("href", waLink(el.dataset.waMsg || CONFIG.whatsappDefaultMessage));
    });
  }

  /* ---------- Boot ---------- */
  initLoader();
  initAnalytics();
  hydrateGlobals();
  renderPrograms();
  renderClients();
  renderGallery();
  initNavigation();
  initHeroEffects();
  initCursorGlow();
  initRevealsAndCounters();
  initContactForm();
})();
