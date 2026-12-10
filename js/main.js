(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== "undefined";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Device tier ----------------
     "Lite" = low-end hardware, data saver, or reduced motion.
     Lite drops smooth-scroll hijacking, cursor, tilt, magnetic, mouse parallax
     and decorative looping animations; content reveals stay. */
  const conn = navigator.connection || {};
  const lite = reduce || conn.saveData === true ||
    (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const rich = !lite && finePointer; // pointer-driven effects only on capable desktops
  document.documentElement.classList.toggle("is-lite", lite);

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Render: posts ---------------- */
  const track = $("#workTrack");
  const isReel = (t) => t === "Reel";
  track.innerHTML = window.POSTS.map((p, i) => `
    <a class="post${rich ? " tilt" : ""}" href="${esc(p.url)}" target="_blank" rel="noopener" data-cat="${p.cat}" data-tone="${p.tone}" data-cursor="${isReel(p.type) ? "Watch" : "View"}">
      <div class="post__img"><img src="${esc(p.img)}" alt="" loading="lazy" decoding="async" onerror="this.remove()" /></div>
      <div class="post__top"><span class="post__type">${esc(p.type)}</span><span class="post__date">${esc(p.date)}</span></div>
      ${isReel(p.type) ? '<span class="post__play" aria-hidden="true">▶</span>' : ""}
      <div class="post__body">
        <span class="post__group">${String(i + 1).padStart(2, "0")} · ${esc(p.group)}</span>
        <h3>${esc(p.title)}</h3>
        <div class="post__tags">${p.tags.map(esc).join(" ")}</div>
        <span class="post__cta">View on Instagram ↗</span>
      </div>
    </a>`).join("") + `
    <div class="post post--end">
      <div>
        <h3>Want the full feed?</h3>
        <p>There's more on Instagram and LinkedIn.</p>
        <a class="btn btn--lime magnetic" href="https://www.instagram.com/evolveedge.co/" target="_blank" rel="noopener" data-cursor="Open">Instagram ↗</a>
        <div style="height:10px"></div>
        <a class="btn btn--ghost magnetic" href="https://www.linkedin.com/company/evolve-edge-technologies/posts/?feedView=all" target="_blank" rel="noopener" data-cursor="Open">LinkedIn ↗</a>
      </div>
    </div>`;

  $$(".filter").forEach((btn) => btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    $$(".post[data-cat]").forEach((el) => el.classList.toggle("is-dim", f !== "all" && el.dataset.cat !== f));
  }));

  /* ---------------- Render: cases ---------------- */
  const grid = $("#casesGrid");
  grid.innerHTML = window.CASES.map((c, i) => `
    <article class="case" data-cat="${c.cat}" data-i="${i}" tabindex="0" role="button" aria-label="Open ${esc(c.name)} case study" data-cursor="Open">
      ${rich ? '<span class="case__glow"></span>' : ""}
      <div class="case__img">
        <img src="${esc(c.img)}" alt="" loading="lazy" decoding="async" onerror="this.remove()" />
        <span class="case__cat">${esc(c.cat)}</span>
        <span class="case__open">↗</span>
      </div>
      <div class="case__body">
        <h3>${esc(c.name)}</h3>
        <span class="case__tagline">${esc(c.tagline)}</span>
        <p>${esc(c.summary)}</p>
        <div class="case__stats">${c.stats.slice(0, 2).map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
      </div>
    </article>`).join("");

  $$(".case-tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".case-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
    const cat = tab.dataset.cat;
    const cards = $$(".case");
    cards.forEach((el) => el.classList.toggle("is-hidden", cat !== "all" && el.dataset.cat !== cat));
    if (hasGSAP && !reduce) {
      gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: .6, stagger: .05, ease: "power3.out", clearProps: "opacity" });
    }
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* ---------------- Modal ---------------- */
  let lenis = null;
  const modal = $("#caseModal");
  const modalContent = $("#modalContent");
  let lastFocus = null;
  const openCase = (i) => {
    const c = window.CASES[i];
    modalContent.innerHTML = `
      <div class="modal__hero"><img src="${esc(c.img)}" alt="" decoding="async" onerror="this.remove()" /></div>
      <div class="modal__inner">
        <span class="tag tag--lime">${esc(c.cat)}</span>
        <h2 id="modalTitle">${esc(c.name)}</h2>
        <div class="modal__tagline">${esc(c.tagline)}</div>
        <p class="modal__summary">${esc(c.summary)}</p>
        <div class="modal__stats">${c.stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
        <h4>What gets built</h4>
        <ul class="modal__build">${c.build.map((b, k) => `<li><b>${String(k + 1).padStart(2, "0")}</b>${esc(b)}</li>`).join("")}</ul>
        <h4>Delivery timeline</h4>
        <div class="modal__timeline">${c.timeline.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join("")}</div>
        <h4>Stack</h4>
        <div class="tags">${c.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="modal__outcome"><small>Outcome</small>${esc(c.outcome)}</div>
        <blockquote>“${esc(c.quote)}”<cite>— Evolve Edge Technologies</cite></blockquote>
        <div class="modal__link"><a class="btn btn--lime" href="${esc(c.url)}" target="_blank" rel="noopener">Read on evolveedge.co ↗</a></div>
      </div>`;
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    $(".modal__panel").scrollTop = 0;
    if (lenis) lenis.stop(); else document.body.style.overflow = "hidden";
    setTimeout(() => $(".modal__close").focus(), 50);
  };
  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start(); else document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  };
  grid.addEventListener("click", (e) => { const c = e.target.closest(".case"); if (c) openCase(+c.dataset.i); });
  grid.addEventListener("keydown", (e) => { const c = e.target.closest(".case"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCase(+c.dataset.i); } });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal(); });
  $(".feature-case").addEventListener("click", () => window.open("https://evolveedge.co/", "_blank", "noopener"));

  /* ---------------- Clock (Lahore) — once a minute ---------------- */
  const clock = $(".clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" });
  const tick = () => { clock.textContent = fmt.format(new Date()) + " PKT"; };
  tick(); setInterval(tick, 60000);

  /* ---------------- Mobile menu ---------------- */
  const burger = $(".nav__burger"), menu = $(".menu");
  const toggleMenu = (open) => {
    burger.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
  };
  burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("is-open")));

  /* ---------------- Copy email ---------------- */
  const toast = $("#toast");
  $("#copyEmail").addEventListener("click", async (e) => {
    const email = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(email); } catch {
      const t = document.createElement("textarea"); t.value = email; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    $(".email-btn__state").textContent = "Copied ✓";
    toast.classList.add("is-show");
    setTimeout(() => { toast.classList.remove("is-show"); $(".email-btn__state").textContent = "Copy ⧉"; }, 2000);
  });

  /* ---------------- Pause looping CSS animations off-screen ---------------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.target.classList.toggle("is-offscreen", !en.isIntersecting));
    }, { rootMargin: "100px 0px" });
    $$(".hero, .marquee, .about, .work, .tools, .contact, .footer").forEach((el) => io.observe(el));
  }

  /* ---------------- Statement: wrap words ---------------- */
  const statement = $("#statement");
  const accents = ["stories", "stand", "out."];
  $$("span", statement).forEach((part) => {
    part.innerHTML = part.textContent.trim().split(/\s+/)
      .map((w) => `<span class="w${accents.includes(w) ? " accent" : ""}">${esc(w)}</span>`).join(" ");
  });

  /* ---------------- Split headings into chars (rich only; lite animates the whole line) ---------------- */
  if (!lite) {
    $$(".split-text").forEach((el) => {
      const walk = (node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
              const word = document.createElement("span");
              word.style.display = "inline-block"; word.style.whiteSpace = "nowrap";
              [...part].forEach((ch) => { const s = document.createElement("span"); s.className = "char"; s.textContent = ch; word.appendChild(s); });
              frag.appendChild(word);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1) walk(n);
        });
      };
      walk(el);
    });
  }

  /* =========================================================
     Without GSAP: show everything, stop here
     ========================================================= */
  const finishLoader = () => { document.body.classList.remove("is-loading"); $(".loader").style.display = "none"; };
  const showStatic = () => {
    $$(".statement__text .w").forEach((w) => w.classList.add("is-on"));
    $$(".stat__num").forEach((n) => (n.textContent = n.dataset.count));
  };
  if (!hasGSAP) { finishLoader(); showStatic(); return; }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.config({ force3D: true });

  /* ---------------- Lenis smooth scroll (capable desktops only) ---------------- */
  if (window.Lenis && !lite && finePointer) {
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Anchor links
  $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? 0 : $(id);
    if (target === null) return;
    e.preventDefault();
    toggleMenu(false);
    if (lenis) lenis.scrollTo(target, { duration: 1.3 });
    else window.scrollTo({ top: target === 0 ? 0 : target.getBoundingClientRect().top + scrollY, behavior: reduce ? "auto" : "smooth" });
  }));

  /* ---------------- Nav hide/show + progress + active (state changes only) ---------------- */
  const nav = $(".nav");
  const setProgress = gsap.quickSetter(".progress", "scaleX");
  let lastY = 0, navHidden = false;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => {
      const y = self.scroll();
      const hide = y > lastY && y > 300 && !menu.classList.contains("is-open");
      if (hide !== navHidden) { nav.classList.toggle("is-hidden", hide); navHidden = hide; }
      lastY = y;
      setProgress(self.progress);
    }
  });
  $$(".nav__links a").forEach((link) => {
    const sec = $(link.getAttribute("href"));
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: "top center", end: "bottom center", onToggle: (s) => link.classList.toggle("is-active", s.isActive) });
  });

  /* ---------------- Pointer effects (rich only) ---------------- */
  if (rich) {
    // Cursor — quickTo, passive listener
    const cur = $(".cursor"), dot = $(".cursor-dot"), label = $(".cursor__label");
    const xTo = gsap.quickTo(cur, "x", { duration: .45, ease: "power3" });
    const yTo = gsap.quickTo(cur, "y", { duration: .45, ease: "power3" });
    const dx = gsap.quickSetter(dot, "x", "px"), dy = gsap.quickSetter(dot, "y", "px");
    window.addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); dx(e.clientX); dy(e.clientY); }, { passive: true });
    let lastHover = null;
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor]") || e.target.closest("a, button");
      if (t === lastHover) return;
      lastHover = t;
      const labelled = t && t.dataset.cursor;
      cur.classList.toggle("is-hover", !!labelled);
      cur.classList.toggle("is-link", !!t && !labelled);
      label.textContent = labelled || "";
    }, { passive: true });

    // Magnetic — per-element, rect cached on enter (no global layout reads)
    $$(".magnetic").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: .5, ease: "power3" });
      const my = gsap.quickTo(el, "y", { duration: .5, ease: "power3" });
      let r;
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("pointermove", (e) => {
        if (!r) return;
        mx((e.clientX - r.left - r.width / 2) * .3);
        my((e.clientY - r.top - r.height / 2) * .35);
      }, { passive: true });
      el.addEventListener("pointerleave", () => { mx(0); my(0); r = null; }, { passive: true });
    });

    // Tilt + spotlight — one rect read per enter, quickTo per move
    const bindTilt = (el, max, spot) => {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, "rotateX", { duration: .5, ease: "power2" });
      const ry = gsap.quickTo(el, "rotateY", { duration: .5, ease: "power2" });
      let r;
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); }, { passive: true });
      el.addEventListener("pointermove", (e) => {
        if (!r) return;
        const x = e.clientX - r.left, y = e.clientY - r.top;
        if (max) { ry((x / r.width - .5) * max); rx(-(y / r.height - .5) * max); }
        if (spot) { el.style.setProperty("--mx", x + "px"); el.style.setProperty("--my", y + "px"); }
      }, { passive: true });
      el.addEventListener("pointerleave", () => { if (max) { rx(0); ry(0); } r = null; }, { passive: true });
    };
    $$(".service, .float-card").forEach((el) => bindTilt(el, 10, false));
    $$(".post.tilt").forEach((el) => bindTilt(el, 7, false));
    $$(".case").forEach((el) => bindTilt(el, 5, true));
    $$(".spot").forEach((el) => bindTilt(el, 0, true));

    // Hero mouse parallax — quickTo, only while hero is on screen
    const hero = $(".hero");
    const cards = $$(".float-card").map((c) => ({ d: +c.dataset.depth || 1, x: gsap.quickTo(c, "x", { duration: 1.2, ease: "power3" }), y: gsap.quickTo(c, "y", { duration: 1.2, ease: "power3" }) }));
    const bx = gsap.quickTo(".hero__blobs", "x", { duration: 2, ease: "power3" });
    const by = gsap.quickTo(".hero__blobs", "y", { duration: 2, ease: "power3" });
    hero.addEventListener("pointermove", (e) => {
      const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
      cards.forEach((c) => { c.x(px * 50 * c.d); c.y(py * 40 * c.d); });
      bx(px * -60); by(py * -40);
    }, { passive: true });
  } else {
    $$(".cursor, .cursor-dot").forEach((el) => el.remove());
  }

  /* ---------------- Loader → Hero intro ---------------- */
  document.body.classList.add("is-loading");
  const intro = gsap.timeline({ paused: true, onComplete: () => gsap.set(".hero__title .word", { clearProps: "transform" }) });
  intro
    .from(".hero__title .word", { yPercent: 115, duration: 1.1, stagger: .07, ease: "expo.out" })
    .from(".hero__badge", { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.6)" }, "-=.9")
    .from(".hero .reveal-up", { y: 30, opacity: 0, duration: .8, stagger: .1, ease: "power3.out" }, "-=.9")
    .from(".float-card", { y: 100, opacity: 0, duration: 1.1, stagger: .1, ease: "expo.out" }, "-=.8")
    .from(".nav", { yPercent: -150, duration: .9, ease: "expo.out" }, "-=1.1");

  if (reduce) {
    finishLoader(); intro.progress(1); showStatic(); return;
  }
  const counter = { v: 0 }, countEl = $(".loader__count"), barEl = $(".loader__bar span");
  gsap.timeline()
    .to(counter, {
      v: 100, duration: lite ? .7 : 1.3, ease: "power2.inOut",
      onUpdate: () => { countEl.textContent = Math.round(counter.v); barEl.style.transform = `scaleX(${counter.v / 100})`; }
    })
    .to(".loader__word", { yPercent: -30, opacity: 0, duration: .4, ease: "power2.in" })
    .to(".loader", { yPercent: -100, duration: .9, ease: "expo.inOut" }, "-=.15")
    .add(() => intro.play(), "-=.55")
    .add(finishLoader);

  /* ---------------- Reveals (transform + opacity only) ---------------- */
  ScrollTrigger.batch("section:not(.hero) .reveal-up", {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: .9, stagger: .08, ease: "power3.out" })
  });

  $$(".split-text").forEach((el) => {
    const chars = $$(".char", el);
    gsap.from(chars.length ? chars : el, {
      yPercent: chars.length ? 110 : 0, y: chars.length ? 0 : 40, opacity: 0, duration: .9, stagger: chars.length ? .015 : 0, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true }
    });
  });

  $$(".stat__num").forEach((n) => {
    const o = { v: 0 };
    gsap.to(o, { v: +n.dataset.count, duration: 1.8, ease: "power2.out", onUpdate: () => (n.textContent = Math.round(o.v)), scrollTrigger: { trigger: n, start: "top 90%", once: true } });
  });

  gsap.from(".service", { y: 60, opacity: 0, duration: 1, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: ".services", start: "top 85%", once: true } });

  if (!lite) {
    $$(".parallax-img img").forEach((img) => {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    const skewTo = gsap.quickTo(".marquee__track", "skewX", { duration: .4, ease: "power3" });
    let skewOn = false;
    ScrollTrigger.create({
      trigger: ".marquee", start: "top bottom", end: "bottom top",
      onToggle: (s) => { skewOn = s.isActive; if (!skewOn) skewTo(0); },
      onUpdate: (s) => { if (skewOn) skewTo(gsap.utils.clamp(-10, 10, s.getVelocity() / -300)); }
    });
  }

  /* ---------------- Horizontal work scroll (desktop) ---------------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const pin = $(".work__pin");
    const intro = $(".work__intro");
    const getDist = () => track.scrollWidth + intro.offsetWidth + 60 - innerWidth + parseFloat(getComputedStyle(pin).paddingLeft);
    const tween = gsap.to([intro, track], {
      x: () => -getDist(), ease: "none",
      scrollTrigger: { trigger: ".work", start: "top top", end: () => "+=" + getDist(), pin: true, scrub: lite ? true : .8, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    if (!lite) {
      $$(".post", track).forEach((p) => {
        gsap.from(p, { rotate: 5, y: 50, opacity: .4, ease: "none",
          scrollTrigger: { trigger: p, containerAnimation: tween, start: "left 100%", end: "left 65%", scrub: true } });
      });
    }
    return () => tween.kill();
  });

  /* ---------------- Cases ---------------- */
  gsap.from(".feature-case", { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".feature-case", start: "top 85%", once: true } });
  ScrollTrigger.batch(".case", {
    start: "top 90%", once: true,
    onEnter: (els) => gsap.from(els, { y: 60, opacity: 0, duration: .9, stagger: .07, ease: "expo.out" })
  });

  /* ---------------- Statement word scrub (only touches DOM when count changes) ---------------- */
  const words = $$(".statement__text .w");
  let lit = 0;
  ScrollTrigger.create({
    trigger: ".statement", start: "top 75%", end: "bottom 45%",
    onUpdate: (s) => {
      const n = Math.round(s.progress * words.length);
      if (n === lit) return;
      const [a, b] = n > lit ? [lit, n] : [n, lit];
      for (let i = a; i < b; i++) words[i].classList.toggle("is-on", n > lit);
      lit = n;
    }
  });

  /* ---------------- Bento / timeline / contact / footer ---------------- */
  gsap.from(".bento__card", { y: 50, opacity: 0, duration: .9, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: ".bento", start: "top 85%", once: true } });

  gsap.fromTo(".timeline__fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
  ScrollTrigger.batch(".job", {
    start: "top 88%", once: true,
    onEnter: (els) => gsap.from(els, { x: -30, opacity: 0, duration: .9, stagger: .1, ease: "expo.out" })
  });

  if (!lite) gsap.from(".contact", { scale: .94, ease: "none", scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 40%", scrub: true } });
  gsap.from(".contact__title span", { yPercent: 100, opacity: 0, duration: 1, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: ".contact__title", start: "top 85%", once: true } });

  gsap.from(".footer__big", { yPercent: 30, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 90%", once: true } });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
})();
