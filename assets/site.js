"use strict";
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ---------- 标题拆字 / 入场顺序 ----------
  $$(".split").forEach(el => {
    const t = el.textContent;
    el.setAttribute("aria-label", t);
    el.innerHTML = [...t].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`).join("");
  });
  $$(".ld").forEach((el, i) => el.style.setProperty("--k", i));

  // ---------- 幕布：入场与转场 ----------
  const curtainT = $(".curtain-t");
  const h1 = $("h1");
  if (curtainT) curtainT.textContent = h1 ? h1.getAttribute("aria-label") || h1.textContent : "";
  const enter = () => { root.classList.remove("loading", "leaving"); root.classList.add("ready"); };
  const first = !sessionStorage.getItem("seen");
  sessionStorage.setItem("seen", "1");
  const start = performance.now();
  const go = () => setTimeout(enter, Math.max(0, (first ? 1000 : 350) - (performance.now() - start)));
  if (document.readyState === "complete") go(); else addEventListener("load", go);
  setTimeout(enter, 3500);
  addEventListener("pageshow", e => { if (e.persisted) enter(); });

  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && location.protocol !== "file:") return;
    if (url.pathname === location.pathname) return; // 页内锚点
    if (!/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    const c = a.dataset.accent;
    if (c) root.style.setProperty("--to", c);
    const tt = a.querySelector("strong, .row-t"); if (curtainT) curtainT.textContent = tt ? tt.childNodes[0].textContent.trim() : (a.closest(".foot-links") ? a.textContent : "");
    root.classList.remove("ready");
    void root.offsetWidth;
    root.classList.add("leaving");
    setTimeout(() => { location.href = a.href; }, reduced ? 0 : 560);
  });

  // ---------- 指针 ----------
  if (fine && !reduced) {
    const cur = $(".cur"), lab = $("b", cur);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.remove("on"));
    document.addEventListener("pointerover", e => {
      const t = e.target.closest("[data-cursor], a, button");
      const text = t?.closest("[data-cursor]")?.dataset.cursor;
      cur.classList.toggle("hov", !!t && !text);
      cur.classList.toggle("lab", !!text);
      cur.classList.toggle("hide", t?.closest("[data-cursor]")?.dataset.cursor === "");
      lab.textContent = text || "";
    });
    (function loop() { x += (tx - x) * 0.22; y += (ty - y) * 0.22; cur.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(loop); })();

    $$(".mag").forEach(b => {
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`; });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
    $$(".spot").forEach(c => c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`); }));
  }

  // ---------- 滚动显现 ----------
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add("in");
    io.unobserve(el);
    $$("[data-count]", el).forEach(count);
    setTimeout(() => el.classList.remove("rv", "in"), 1600);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".rv").forEach(el => io.observe(el));

  function count(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const to = +el.dataset.count;
    if (reduced || !to) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1500;
    (function step(now) { const k = clamp((now - t0) / dur, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  setTimeout(() => $$(".hero-foot [data-count]").forEach(count), first ? 1500 : 800);

  // ---------- 逐字点亮 ----------
  const scrubs = $$(".scrub").map(el => {
    el.innerHTML = [...el.textContent].map(c => `<span>${c}</span>`).join("");
    return { el, spans: $$("span", el) };
  });

  // ---------- 滚动驱动 ----------
  const nav = $(".nav"), bar = $(".bar"), pars = $$("[data-par]"), heroIn = $(".hero-in, .whero-in");
  const tnav = $$(".think-nav a"), chaps = $$(".chap");
  let lastY = 0, tick = false;
  function onScroll() {
    const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("sc", y > 40);
    nav.classList.toggle("up", y > lastY && y > vh * 0.6);
    lastY = y;
    if (!reduced && y < vh * 1.2) {
      pars.forEach(p => { p.style.transform = `translate3d(0,${y * +p.dataset.par}px,0)`; });
      if (heroIn) { heroIn.style.transform = `translate3d(0,${y * -0.12}px,0)`; heroIn.style.opacity = clamp(1 - y / (vh * 0.75), 0, 1); }
    }
    scrubs.forEach(({ el, spans }) => {
      const r = el.getBoundingClientRect();
      const k = clamp((vh * 0.86 - r.top) / (r.height + vh * 0.42), 0, 1);
      const n = Math.round(k * spans.length);
      spans.forEach((s, i) => s.classList.toggle("lit", i < n));
    });
    let act = -1;
    chaps.forEach((c, i) => { if (c.getBoundingClientRect().top < vh * 0.45) act = i; });
    tnav.forEach((a, i) => a.classList.toggle("on", i === act));
    tick = false;
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  // ---------- 环境粒子（每部作品一种气质） ----------
  const AMB = {
    rune: { n: 34, glyphs: "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ", size: [14, 34], vy: [-0.25, -0.06], vx: 0.12, spin: 0.004, alpha: 0.5 },
    wisp: { n: 16, blob: true, size: [50, 150], vy: [-0.22, -0.05], vx: 0.25, alpha: 0.13 },
    pip: { n: 20, glyphs: "⚀⚁⚂⚃⚄⚅", size: [22, 52], vy: [-0.12, 0.12], vx: 0.14, spin: 0.01, alpha: 0.3 },
    rain: { n: 110, line: true, size: [10, 26], vy: [9, 16], vx: -2.2, alpha: 0.26 },
    ember: { n: 60, dot: true, size: [1, 3.2], vy: [-1.3, -0.3], vx: 0.5, alpha: 0.85, color: "255,150,70", flicker: true },
    dust: { n: 70, dot: true, size: [0.6, 2.2], vy: [-0.18, 0.1], vx: 0.2, alpha: 0.55, flicker: true },
    code: { n: 30, glyphs: "{}[]();=<>01+-*/", size: [13, 26], vy: [-0.2, -0.05], vx: 0.08, spin: 0, alpha: 0.32, mono: true },
  };
  $$(".amb").forEach(cv => {
    const cfg = AMB[cv.dataset.amb];
    if (!cfg) return;
    const ctx = cv.getContext("2d");
    const col = cfg.color || getComputedStyle(document.body).getPropertyValue("--accent-rgb").trim();
    const rnd = (a, b) => a + Math.random() * (b - a);
    let w, h, ps = [], seen = true, mx = -1e4, my = -1e4;
    const mk = any => ({ x: rnd(0, w), y: any ? rnd(0, h) : (cfg.vy[0] < 0 && cfg.vy[1] <= 0.2 ? h + 40 : -40), s: rnd(...cfg.size), vy: rnd(...cfg.vy), vx: cfg.line ? cfg.vx : rnd(-cfg.vx, cfg.vx),
      r: rnd(0, 6.28), vr: cfg.spin ? rnd(-cfg.spin, cfg.spin) : 0, p: rnd(0, 6.28), g: cfg.glyphs ? [...cfg.glyphs][(Math.random() * [...cfg.glyphs].length) | 0] : "" });
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); ps = Array.from({ length: Math.round(cfg.n * clamp(w / 1400, 0.45, 1.2)) }, () => mk(true)); };
    size(); addEventListener("resize", size);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(cv);
    cv.parentElement.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    cv.parentElement.addEventListener("pointerleave", () => { mx = my = -1e4; });
    (function draw(t) {
      if (seen) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          if (!reduced) {
            p.x += p.vx + (cfg.line ? 0 : Math.sin(t / 2400 + p.p) * 0.18); p.y += p.vy; p.r += p.vr;
            const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
            if (!cfg.line && d2 < 26000) { const f = (26000 - d2) / 26000 * 1.6, d = Math.sqrt(d2) + 1; p.x += dx / d * f; p.y += dy / d * f; }
            if (p.y < -60 || p.y > h + 60 || p.x < -60 || p.x > w + 60) ps[i] = mk(false);
          }
          const a = cfg.alpha * (cfg.flicker ? 0.45 + 0.55 * Math.abs(Math.sin(t / 420 + p.p)) : 0.6 + 0.4 * Math.sin(t / 1300 + p.p));
          if (cfg.blob) { const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(p.x - p.s, p.y - p.s, p.s * 2, p.s * 2); }
          else if (cfg.line) { ctx.strokeStyle = `rgba(200,225,235,${a})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * p.s / 8, p.y + p.s); ctx.stroke(); }
          else if (cfg.dot) { ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.283); ctx.fill(); }
          else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = `rgba(${col},${a})`; ctx.font = `${p.s}px ${cfg.mono ? "Consolas, monospace" : '"Segoe UI Historic", "Segoe UI Symbol", "Noto Sans Runic", sans-serif'}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(p.g, 0, 0); ctx.restore(); }
        }
      }
      if (!reduced) requestAnimationFrame(draw);
    })(0);
  });

  // ---------- 首页：咒语打字 ----------
  const la = $(".spell-la");
  if (la) {
    const zh = $(".spell-zh");
    const list = [["muta liber in ferrum", "把书变成铁"], ["leva arca super ego", "让箱子悬浮在我的上方"], ["muta aqua in gelidus", "把水面冻成冰"], ["iace sphaera ad hostis", "把球掷向对手"], ["muta aqua in fluens", "让死水流动起来"]];
    if (reduced) { la.textContent = list[0][0]; zh.textContent = list[0][1]; zh.classList.add("on"); }
    else {
      let i = 0;
      const type = () => {
        const [s, m] = list[i++ % list.length];
        let k = 0;
        zh.classList.remove("on");
        const add = () => { la.textContent = s.slice(0, ++k); if (k < s.length) setTimeout(add, 55 + Math.random() * 60); else { zh.textContent = m; zh.classList.add("on"); setTimeout(del, 2600); } };
        const del = () => { zh.classList.remove("on"); la.textContent = s.slice(0, --k); if (k > 0) setTimeout(del, 22); else setTimeout(type, 350); };
        add();
      };
      setTimeout(type, 1800);
    }
  }

  // ---------- 首页：作品预览跟随 ----------
  const peek = $(".peek");
  if (peek && fine && !reduced) {
    const img = $("img", peek);
    let x = 0, y = 0, tx = 0, ty = 0, vx = 0;
    $$(".row").forEach(r => {
      new Image().src = r.dataset.img;
      r.addEventListener("pointerenter", () => { img.src = r.dataset.img; img.classList.remove("sw"); void img.offsetWidth; img.classList.add("sw"); peek.classList.add("on"); });
      r.addEventListener("pointerleave", () => peek.classList.remove("on"));
    });
    addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      const px = x; x += (tx - x) * 0.12; y += (ty - y) * 0.12; vx += ((x - px) - vx) * 0.2;
      const pw = peek.offsetWidth, ph = peek.offsetHeight;
      const left = clamp(x + 36, 12, innerWidth - pw - 12), top = clamp(y - ph * 0.5, 12, innerHeight - ph - 12);
      peek.style.left = left + "px"; peek.style.top = top + "px"; peek.style.rotate = clamp(vx * 0.5, -9, 9) + "deg";
      requestAnimationFrame(loop);
    })();
  }

  // ---------- 作品页：词典 ----------
  const card = $(".lex-card");
  if (card) {
    const btns = $$(".lex-g button");
    const show = b => {
      btns.forEach(x => x.classList.toggle("on", x === b));
      card.style.setProperty("--c", getComputedStyle(b.closest(".lex-g")).getPropertyValue("--c"));
      $(".lex-pos", card).textContent = b.dataset.pos; $(".lex-w", card).textContent = b.textContent; $(".lex-zh", card).textContent = b.dataset.zh; $(".lex-note", card).textContent = b.dataset.note;
      card.classList.remove("sw"); void card.offsetWidth; card.classList.add("sw");
    };
    btns.forEach(b => { b.addEventListener("pointerenter", () => show(b)); b.addEventListener("focus", () => show(b)); b.addEventListener("click", () => show(b)); });
    show(btns[3]);
  }

  // ---------- 作品页：放大镜 ----------
  $$(".lens").forEach(box => {
    const img = $("img", box), glass = $(".lens-glass", box), z = +box.dataset.lens || 2;
    glass.style.backgroundImage = `url("${img.src}")`;
    box.addEventListener("pointermove", e => {
      const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, g = glass.offsetWidth / 2;
      glass.style.left = x + "px"; glass.style.top = y + "px";
      glass.style.backgroundSize = `${r.width * z}px ${r.height * z}px`;
      glass.style.backgroundPosition = `${-(x * z - g)}px ${-(y * z - g)}px`;
      box.classList.add("on");
    });
    box.addEventListener("pointerleave", () => box.classList.remove("on"));
  });

  // ---------- 作品页：对比滑块 ----------
  $$(".cmp").forEach(c => {
    const st = $(".cmp-stage", c), a = $(".cmp-a", c), la2 = $(".cmp-la", c);
    const set = x => { const r = st.getBoundingClientRect(); st.style.setProperty("--x", clamp((x - r.left) / r.width, 0.03, 0.97) * 100 + "%"); };
    let down = false;
    st.addEventListener("pointerdown", e => { down = true; st.setPointerCapture(e.pointerId); set(e.clientX); });
    st.addEventListener("pointermove", e => { if (down || (fine && e.pointerType === "mouse")) set(e.clientX); });
    st.addEventListener("pointerup", () => { down = false; });
    $$(".cmp-tabs button", c).forEach(b => b.addEventListener("click", () => { $$(".cmp-tabs button", c).forEach(x => x.classList.toggle("on", x === b)); a.src = b.dataset.src; la2.textContent = b.dataset.l; }));
  });

  // ---------- 作品页：昼夜 ----------
  $$(".cyc").forEach(c => {
    const flip = to => { c.dataset.mode = to || (c.dataset.mode === "day" ? "night" : "day"); };
    $(".cyc-sw", c).addEventListener("click", () => flip());
    $(".cyc-day", c).addEventListener("pointerenter", () => flip("day"));
    $(".cyc-night", c).addEventListener("pointerenter", () => flip("night"));
  });

  // ---------- 作品页：画廊拖动与灯箱 ----------
  const lb = $(".lb");
  $$("[data-drag]").forEach(tr => {
    let down = false, sx = 0, sl = 0, moved = 0, v = 0, last = 0, raf = 0;
    tr.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; sx = last = e.clientX; sl = tr.scrollLeft; moved = 0; v = 0; cancelAnimationFrame(raf); tr.classList.add("drag"); });
    addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); tr.scrollLeft = sl - dx; v = e.clientX - last; last = e.clientX; });
    addEventListener("pointerup", () => { if (!down) return; down = false; tr.classList.remove("drag"); (function glide() { if (Math.abs(v) < 0.4) return; tr.scrollLeft -= v; v *= 0.94; raf = requestAnimationFrame(glide); })(); });
    const figs = $$("figure", tr);
    let idx = 0;
    const open = i => { idx = (i + figs.length) % figs.length; const im = $("img", figs[idx]); $("img", lb).src = im.src; $("p", lb).textContent = `${idx + 1} / ${figs.length} · ${$("figcaption", figs[idx]).textContent}`; lb.classList.add("on"); lb.setAttribute("aria-hidden", "false"); };
    const close = () => { lb.classList.remove("on"); lb.setAttribute("aria-hidden", "true"); };
    figs.forEach((f, i) => f.addEventListener("click", () => { if (moved < 6) open(i); }));
    $(".lb-x", lb).addEventListener("click", close);
    $(".lb-p", lb).addEventListener("click", e => { e.stopPropagation(); open(idx - 1); });
    $(".lb-n", lb).addEventListener("click", e => { e.stopPropagation(); open(idx + 1); });
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") open(idx - 1); if (e.key === "ArrowRight") open(idx + 1); });
  });
})();
