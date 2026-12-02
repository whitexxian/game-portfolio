"use strict";
// 整页动态场景（每部作品一种）与作品页的自动演示模块
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const R = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[(Math.random() * a.length) | 0];
  const TAU = Math.PI * 2;

  const cv = $("#scene");
  const ctx = cv.getContext("2d");
  let w = 0, h = 0, mx = -1e4, my = -1e4, sp = 0, cur = null, curName = "", nextName = null, fade = 0;
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", () => { mx = my = -1e4; });
  const onScroll = () => { const m = document.documentElement.scrollHeight - innerHeight; sp = m > 0 ? clamp(scrollY / m, 0, 1) : 0; };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const near = (x, y, r) => { const d = Math.hypot(x - mx, y - my); return d < r ? 1 - d / r : 0; };
  const blob = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  const motes = (n, col, up) => { const ps = Array.from({ length: n }, () => ({ x: R(0, 1), y: R(0, 1), s: R(0.8, 2.8), v: R(0.01, 0.05), p: R(0, TAU) })); return t => { for (const p of ps) { const y = ((p.y + (up ? -1 : 1) * t * 0.00002 * p.v * 60) % 1 + 1) % 1; const x = p.x * w + Math.sin(t / 1800 + p.p) * 24; ctx.fillStyle = `rgba(${col},${0.25 + 0.6 * Math.abs(Math.sin(t / 500 + p.p))})`; ctx.beginPath(); ctx.arc(x, y * h, p.s, 0, TAU); ctx.fill(); } }; };

  const S = {};

  // —— 魔咒学：成行流动、依次被吟唱点亮的咒文，与旋转的法阵 ——
  S.chant = () => {
    const spells = ["muta liber in ferrum", "leva arca super ego", "muta aqua in gelidus", "iace sphaera ad hostis", "crea lapis gelidus ad ego", "trahe omnis non ferrum res", "muta omnis res prope hostis in ardens", "solve ego", "muta aqua in fluens", "leva omnis liber", "muta arca in rota", "trahe lucerna ad hic", "muta funis in ardens", "crea glacies cubus"];
    const runes = [..."ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ"];
    const rows = [];
    const n = Math.max(7, Math.round(h / 96));
    for (let i = 0; i < n; i++) {
      const size = i % 3 === 0 ? R(34, 58) : R(15, 28);
      ctx.font = `italic ${size}px Georgia, "Times New Roman", serif`;
      const words = []; let x = 0;
      while (x < w + 900) { for (const wd of pick(spells).split(" ")) { const ww = ctx.measureText(wd).width; words.push({ t: wd, x, w: ww }); x += ww + size * 0.42; } x += size * 1.6; }
      rows.push({ y: (i + 0.5) / n * h, size, words, total: x, dir: i % 2 ? 1 : -1, v: R(10, 30), amp: R(8, 26), k: R(0.002, 0.005), ph: R(0, TAU), cs: R(0.05, 0.11), a: size > 30 ? 0.2 : 0.14 });
    }
    const circle = (cx, cy, r, rot, a) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.strokeStyle = `rgba(244,196,82,${a})`; ctx.lineWidth = 1.2;
      for (const rr of [1, 0.86, 0.5]) { ctx.beginPath(); ctx.arc(0, 0, r * rr, 0, TAU); ctx.stroke(); }
      ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU, an2 = (i + 2) / 6 * TAU; ctx.moveTo(Math.cos(an) * r * 0.86, Math.sin(an) * r * 0.86); ctx.lineTo(Math.cos(an2) * r * 0.86, Math.sin(an2) * r * 0.86); } ctx.stroke();
      ctx.fillStyle = `rgba(244,196,82,${a * 1.6})`; ctx.font = `${r * 0.085}px "Segoe UI Historic","Segoe UI Symbol",sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let i = 0; i < 24; i++) { ctx.save(); ctx.rotate(i / 24 * TAU); ctx.fillText(runes[i], 0, -r * 0.93); ctx.restore(); }
      ctx.restore();
    };
    return t => {
      const s = t / 1000;
      circle(w * 0.84, h * 0.3 - sp * h * 0.3, Math.min(w, h) * 0.42, s * 0.05, 0.16);
      circle(w * 0.08, h * 0.92 - sp * h * 0.2, Math.min(w, h) * 0.3, -s * 0.07, 0.13);
      ctx.textAlign = "left"; ctx.textBaseline = "middle";
      for (const r of rows) {
        ctx.font = `italic ${r.size}px Georgia, "Times New Roman", serif`;
        const off = (s * r.v * r.dir) % r.total;
        const hx = ((s * r.cs + r.ph) % 1.3) * (w + 500) - 250; // 吟唱的光沿着这一行走
        for (const wd of r.words) {
          let x = ((wd.x + off) % r.total + r.total) % r.total - 300;
          if (x > w + 20 || x + wd.w < -20) continue;
          const cx = x + wd.w / 2, y = r.y + r.amp * Math.sin(cx * r.k + s * 0.5 + r.ph) - sp * 60 * (r.size / 30);
          const glow = Math.max(Math.exp(-(((cx - hx) / 170) ** 2)), near(cx, y, 220));
          const a = r.a + glow * 0.75;
          ctx.fillStyle = glow > 0.08 ? `rgba(${255},${214 + 30 * (1 - glow)},${150 + 80 * (1 - glow)},${a})` : `rgba(222,212,255,${a})`;
          if (glow > 0.45) { ctx.shadowColor = "rgba(255,205,100,.9)"; ctx.shadowBlur = 22 * glow; }
          ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan(r.amp * r.k * Math.cos(cx * r.k + s * 0.5 + r.ph))); ctx.fillText(wd.t, 0, 0); ctx.restore();
          ctx.shadowBlur = 0;
        }
      }
    };
  };

  // —— 闹鬼公寓：整面楼的房间，异常以彩色波纹在相邻房间之间传播 ——
  S.haunt = () => {
    const cols = ["127,233,240", "185,164,255", "255,214,107", "255,143,192", "255,240,184", "143,208,200", "159,208,255"];
    const cw = clamp(w / 7, 130, 250), ch = cw * 0.66, nx = Math.ceil(w / cw) + 1, ny = Math.ceil(h / ch) + 2;
    let pulses = [], last = -1e9;
    const wisps = Array.from({ length: 9 }, () => ({ x: R(0, 1), y: R(0, 1), r: R(60, 170), v: R(0.004, 0.012), p: R(0, TAU) }));
    return t => {
      if (t - last > 1500) { last = t; pulses.push({ x: (Math.random() * nx) | 0, y: (Math.random() * ny) | 0, t, c: pick(cols) }); pulses = pulses.filter(p => t - p.t < 5200); }
      const oy = -((sp * 260) % ch);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = i * cw + 6, y = j * ch + oy + 6, rw = cw - 12, rh = ch - 12;
        let best = 0, col = cols[0];
        for (const p of pulses) { const age = (t - p.t) / 1000, d = Math.abs(i - p.x) + Math.abs(j - p.y); const v = Math.max(0, 1 - Math.abs(d - age * 2.6) / 1.3) * Math.max(0, 1 - age / 5); if (v > best) { best = v; col = p.c; } }
        const hov = near(x + rw / 2, y + rh / 2, 230);
        if (best > 0.02) { ctx.fillStyle = `rgba(${col},${best * 0.26})`; ctx.fillRect(x, y, rw, rh); }
        ctx.strokeStyle = `rgba(190,245,245,${0.1 + best * 0.6 + hov * 0.35})`; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, rw, rh);
        ctx.strokeStyle = `rgba(190,245,245,${0.07 + best * 0.4 + hov * 0.25})`;
        ctx.strokeRect(x + rw * 0.12, y + rh * 0.2, rw * 0.2, rh * 0.38); ctx.strokeRect(x + rw * 0.72, y + rh * 0.42, rw * 0.15, rh * 0.58);
      }
      for (const g of wisps) { const y = ((g.y - t * 0.00001 * g.v * 100) % 1 + 1) % 1; blob(g.x * w + Math.sin(t / 2600 + g.p) * 90, y * (h + 300) - 150, g.r, "150,240,235", 0.1); }
    };
  };

  // —— 恶魔的骰局：烛光下漂浮翻滚的骰子 ——
  S.tavern = () => {
    const P = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    const dice = Array.from({ length: clamp(Math.round(w / 85), 8, 20) }, () => ({ x: R(0, w), y: R(0, h), s: R(26, 86), r: R(0, TAU), vr: R(-0.006, 0.006), vx: R(-0.25, 0.25), vy: R(-0.3, -0.05), v: 1 + ((Math.random() * 6) | 0) }));
    const candles = [[0.12, 0.2, 420], [0.9, 0.34, 520], [0.5, 1.02, 600]];
    return t => {
      for (const [cx, cy, r] of candles) blob(cx * w, cy * h, r * (0.9 + 0.1 * Math.sin(t / 130 + cx * 9) * Math.sin(t / 370)), "255,170,70", 0.2);
      for (const d of dice) {
        d.x += d.vx; d.y += d.vy; d.r += d.vr;
        const dx = d.x - mx, dy = d.y - my, dd = Math.hypot(dx, dy);
        if (dd < 190) { d.x += dx / dd * 2.2; d.y += dy / dd * 2.2; d.r += 0.03; }
        if (d.y < -110) { d.y = h + 100; d.x = R(0, w); d.v = 1 + ((Math.random() * 6) | 0); }
        if (d.x < -110) d.x = w + 100; if (d.x > w + 110) d.x = -100;
        const a = 0.1 + d.s / 86 * 0.26;
        ctx.save(); ctx.translate(d.x, d.y - sp * d.s * 4); ctx.rotate(d.r);
        ctx.fillStyle = `rgba(255,240,215,${a})`; ctx.beginPath(); ctx.roundRect(-d.s / 2, -d.s / 2, d.s, d.s, d.s * 0.18); ctx.fill();
        ctx.fillStyle = `rgba(70,20,12,${a * 2.6})`;
        for (const [px, py] of P[d.v]) { ctx.beginPath(); ctx.arc(px * d.s * 0.27, py * d.s * 0.27, d.s * 0.09, 0, TAU); ctx.fill(); }
        ctx.restore();
      }
    };
  };

  // —— 雾都商店：雾、雨，和缓慢扫过的灯塔光束 ——
  S.fog = () => {
    const fogs = Array.from({ length: 8 }, () => ({ x: R(0, 1), y: R(0.1, 1), r: R(260, 620), v: R(4, 16) * (Math.random() < 0.5 ? -1 : 1), p: R(0, TAU) }));
    const rain = Array.from({ length: clamp(Math.round(w / 12), 50, 150) }, () => ({ x: R(0, 1), y: R(0, 1), l: R(12, 30), v: R(0.5, 1) }));
    return t => {
      const ox = w * 0.9, oy = h * 0.1, ang = Math.PI * 0.78 + Math.sin(t / 3600) * 0.62, len = Math.hypot(w, h) * 1.1, sprd = 0.13;
      const g = ctx.createLinearGradient(ox, oy, ox + Math.cos(ang) * len, oy + Math.sin(ang) * len);
      g.addColorStop(0, "rgba(255,232,170,.42)"); g.addColorStop(1, "rgba(255,232,170,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(ang - sprd) * len, oy + Math.sin(ang - sprd) * len); ctx.lineTo(ox + Math.cos(ang + sprd) * len, oy + Math.sin(ang + sprd) * len); ctx.fill();
      blob(ox, oy, 150, "255,236,180", 0.75);
      for (const f of fogs) { const x = ((f.x * w + t / 1000 * f.v) % (w + 1200) + w + 1200) % (w + 1200) - 600; blob(x, f.y * h + Math.sin(t / 4000 + f.p) * 40 - sp * 120, f.r, "205,235,228", 0.11); }
      ctx.strokeStyle = "rgba(210,235,235,.3)"; ctx.lineWidth = 1; ctx.beginPath();
      for (const r of rain) { const y = ((r.y + t * 0.0009 * r.v) % 1) * (h + 60) - 30, x = ((r.x * w - y * 0.22) % w + w) % w; ctx.moveTo(x, y); ctx.lineTo(x - r.l * 0.22, y + r.l); }
      ctx.stroke();
    };
  };

  // —— Banquet：月亮、哥特拱廊的剪影、升起的余烬 ——
  S.gothic = () => {
    const em = motes(clamp(Math.round(w / 16), 40, 110), "255,150,80", true);
    const aw = clamp(w / 6, 150, 280);
    return t => {
      const mxp = w * 0.78, myp = h * 0.24 + sp * h * 0.2;
      blob(mxp, myp, Math.min(w, h) * 0.6, "220,190,255", 0.3);
      ctx.fillStyle = "rgba(246,236,255,.92)"; ctx.beginPath(); ctx.arc(mxp, myp, Math.min(w, h) * 0.085, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(190,170,220,.35)"; ctx.beginPath(); ctx.arc(mxp - 14, myp - 8, 9, 0, TAU); ctx.arc(mxp + 18, myp + 16, 6, 0, TAU); ctx.fill();
      const top = h * 0.4, ox = -((sp * 240) % aw) - aw * 0.5;
      const wall = ctx.createLinearGradient(0, top - 40, 0, top + 120); wall.addColorStop(0, "rgba(12,4,24,0)"); wall.addColorStop(1, "rgba(12,4,24,.62)"); ctx.fillStyle = wall; ctx.fillRect(0, top - 40, w, h - top + 40);
      ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "#000";
      for (let x = ox; x < w + aw; x += aw) { const l = x + aw * 0.14, r = x + aw * 0.86, sy = top + (h - top) * 0.42; ctx.beginPath(); ctx.moveTo(l, h + 2); ctx.lineTo(l, sy); ctx.quadraticCurveTo(l, top + 46, x + aw / 2, top + 16); ctx.quadraticCurveTo(r, top + 46, r, sy); ctx.lineTo(r, h + 2); ctx.fill(); }
      ctx.restore();
      em(t);
    };
  };

  // —— 地牢拾荒者：随滚动从白昼落入黑夜 ——
  S.daynight = () => {
    const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const K = [[[224, 140, 52], [150, 70, 28]], [[120, 52, 110], [196, 90, 50]], [[14, 20, 62], [34, 22, 82]]];
    const stars = Array.from({ length: 150 }, () => ({ x: R(0, 1), y: R(0, 0.8), s: R(0.5, 1.8), p: R(0, TAU) }));
    const dust = motes(60, "255,225,170", true);
    return t => {
      const p = sp, a = p < 0.5 ? 0 : 1, k = p < 0.5 ? p * 2 : (p - 0.5) * 2;
      const c1 = mix(K[a][0], K[a + 1][0], k), c2 = mix(K[a][1], K[a + 1][1], k);
      const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgb(${c1})`); g.addColorStop(1, `rgb(${c2})`); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const sa = clamp((p - 0.45) * 2.4, 0, 1);
      for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${sa * (0.4 + 0.6 * Math.abs(Math.sin(t / 900 + s.p)))})`; ctx.fillRect(s.x * w, s.y * h, s.s, s.s); }
      const sx = w * (0.82 - p * 0.5), sy = h * (0.2 + Math.pow(p, 1.4) * 1.5);
      blob(sx, sy, Math.min(w, h) * 0.7, "255,214,130", 0.5 * (1 - p)); ctx.fillStyle = `rgba(255,236,170,${clamp(1.2 - p * 1.6, 0, 1)})`; ctx.beginPath(); ctx.arc(sx, sy, Math.min(w, h) * 0.08, 0, TAU); ctx.fill();
      const mp = clamp((p - 0.4) / 0.6, 0, 1), mxp = w * 0.8, myp = h * (1.15 - mp * 0.92), mr = Math.min(w, h) * 0.07;
      blob(mxp, myp, mr * 6, "190,200,255", 0.35 * mp); ctx.fillStyle = "rgba(236,240,255,.95)"; ctx.beginPath(); ctx.arc(mxp, myp, mr, 0, TAU); ctx.fill();
      ctx.fillStyle = `rgb(${c1})`; ctx.beginPath(); ctx.arc(mxp + mr * 0.42, myp - mr * 0.2, mr * 0.86, 0, TAU); ctx.fill();
      dust(t);
    };
  };

  // —— Hot 100：随滚动逐格点亮的 100 格进度阵，与网格线 ——
  S.matrix = () => {
    const gl = [..."{}[]();=<>01+-*/"];
    const fl = Array.from({ length: 26 }, () => ({ x: R(0, 1), y: R(0, 1), s: R(14, 30), v: R(0.3, 1), g: pick(gl), p: R(0, TAU) }));
    return t => {
      ctx.strokeStyle = "rgba(170,210,255,.07)"; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 0.5; x < w; x += 56) { ctx.moveTo(x, 0); ctx.lineTo(x, h); } for (let y = 0.5 - (sp * 300) % 56; y < h; y += 56) { ctx.moveTo(0, y); ctx.lineTo(w, y); } ctx.stroke();
      const s = clamp(Math.min(w, h) * 0.058, 20, 54), gap = s * 0.3, tot = 10 * s + 9 * gap, ox = w * (w > 900 ? 0.7 : 0.5) - tot / 2, oy = h * 0.52 - tot / 2, done = Math.round(4 + sp * 96);
      for (let i = 0; i < 100; i++) {
        const x = ox + (i % 10) * (s + gap), y = oy + ((i / 10) | 0) * (s + gap), hv = near(x + s / 2, y + s / 2, 150);
        const on = i < done, head = i === done - 1;
        ctx.fillStyle = on ? `rgba(143,227,176,${0.2 + hv * 0.5 + (head ? 0.4 + 0.3 * Math.sin(t / 160) : 0)})` : `rgba(255,255,255,${0.05 + hv * 0.2})`;
        ctx.beginPath(); ctx.roundRect(x, y, s, s, s * 0.22); ctx.fill();
      }
      ctx.font = "16px Consolas, monospace"; ctx.textAlign = "center";
      for (const f of fl) { const y = ((f.y - t * 0.00002 * f.v) % 1 + 1) % 1; ctx.font = `${f.s}px Consolas, monospace`; ctx.fillStyle = `rgba(170,215,255,${0.14 + 0.1 * Math.sin(t / 900 + f.p)})`; ctx.fillText(f.g, f.x * w, y * h); }
    };
  };

  function resize() { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); if (curName) cur = S[curName](); }
  function setScene(n) { if (!S[n] || n === (nextName || curName)) return; if (!curName) { curName = n; cur = S[n](); fade = 0; return; } nextName = n; }
  resize(); addEventListener("resize", resize);
  setScene(document.body.dataset.scene);
  let shown = true; document.addEventListener("visibilitychange", () => { shown = !document.hidden; });
  (function frame(t) {
    if (shown) {
      if (nextName) { fade -= 0.07; if (fade <= 0) { curName = nextName; nextName = null; cur = S[curName](); } } else if (fade < 1) fade = Math.min(1, fade + 0.05);
      ctx.clearRect(0, 0, w, h); ctx.globalAlpha = clamp(fade, 0, 1);
      if (cur) cur(reduced ? 4000 : t);
      ctx.globalAlpha = 1;
    }
    if (!reduced || fade < 1 || nextName) requestAnimationFrame(frame);
  })(0);

  // —— 首页：指向哪部作品，整页就换成它的世界 ——
  const bgs = $$(".bg");
  if (bgs.length > 1) {
    const home = { t: bgs[0].dataset.t, s: document.body.dataset.scene };
    let timer = 0;
    const apply = (t, s) => { bgs.forEach(b => b.classList.toggle("on", b.dataset.t === t)); document.body.className = "t-" + t; setScene(s); };
    $$("[data-theme]").forEach(el => {
      el.addEventListener("pointerenter", () => { clearTimeout(timer); timer = setTimeout(() => apply(el.dataset.theme, el.dataset.scene), 90); });
      el.addEventListener("pointerleave", () => { clearTimeout(timer); timer = setTimeout(() => apply(home.t, home.s), 420); });
    });
  }

  // —— 首屏画面：跟随指针倾斜 ——
  if (fine && !reduced) $$("[data-tilt]").forEach(f => {
    const box = f.closest("section"), inn = $(".frame-in", f);
    box.addEventListener("pointermove", e => { const r = f.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width, -0.6, 1.6), y = clamp((e.clientY - r.top) / r.height, -0.6, 1.6); inn.style.setProperty("--ry", (x - 0.5) * 16 - 6 + "deg"); inn.style.setProperty("--rx", (0.5 - y) * 12 + "deg"); inn.style.setProperty("--mx", x * 100 + "%"); inn.style.setProperty("--my", y * 100 + "%"); });
    box.addEventListener("pointerleave", () => { inn.style.removeProperty("--ry"); inn.style.removeProperty("--rx"); });
  });

  const whenSeen = (el, fn) => new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: 0.3 }).observe(el);

  // —— 魔咒学：念出咒语，物体随之变化 ——
  $$("[data-stage]").forEach(st => {
    const lines = $$(".st-line", st), tabs = $$(".st-tabs button", st), zh = $(".st-zh", st);
    let i = -1, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const play = n => {
      timers.forEach(clearTimeout); timers = [];
      i = (n + lines.length) % lines.length;
      st.classList.add("swap"); zh.classList.remove("on");
      later(() => {
        const ln = lines[i], words = $$("span", ln);
        lines.forEach(l => { l.hidden = l !== ln; }); tabs.forEach((b, k) => b.classList.toggle("on", k === i));
        words.forEach(s => s.classList.remove("lit"));
        st.dataset.k = ln.dataset.k; st.dataset.ph = "pre"; st.classList.remove("swap");
        words.forEach((s, k) => later(() => s.classList.add("lit"), 500 + k * 420));
        const end = 500 + words.length * 420;
        later(() => { st.dataset.ph = "post"; zh.textContent = ln.dataset.zh; zh.classList.add("on"); }, end + 150);
        later(() => play(i + 1), end + 4200);
      }, 280);
    };
    tabs.forEach((b, k) => b.addEventListener("click", () => play(k)));
    whenSeen(st, () => play(0));
  });

  // —— 闹鬼公寓：一种属性从一间房扩散到整栋楼 ——
  $$("[data-bld]").forEach(b => {
    const rooms = $$(".room", b), btns = $$(".bld-leg button", b), ghost = $(".bld-ghost", b), src = [5, 2, 9, 0, 6, 11, 3];
    let i = -1, timer = 0;
    const play = n => {
      i = (n + btns.length) % btns.length;
      const s = src[i], sx = s % 4, sy = (s / 4) | 0, c = getComputedStyle(btns[i]).getPropertyValue("--c");
      btns.forEach((x, k) => x.classList.toggle("on", k === i));
      b.style.setProperty("--pc", c);
      rooms.forEach((r, k) => r.style.setProperty("--dist", Math.abs(k % 4 - sx) + Math.abs(((k / 4) | 0) - sy)));
      ghost.style.left = (sx + 0.5) * 25 + "%"; ghost.style.top = (sy + 0.62) / 3 * 100 + "%";
      b.classList.remove("go"); void b.offsetWidth; b.classList.add("go");
      clearTimeout(timer); timer = setTimeout(() => play(i + 1), 3600);
    };
    btns.forEach((x, k) => { x.addEventListener("pointerenter", () => play(k)); x.addEventListener("click", () => play(k)); });
    whenSeen(b, () => play(0));
  });

  // —— 恶魔的骰局：掷出，亮出计分的骰子 ——
  $$("[data-roll]").forEach(r => {
    const dice = $$(".die", r), res = $(".roll-res", r), name = $("span", res), num = $("b", res);
    const ROT = { 1: [0, 0], 6: [0, 180], 3: [0, -90], 4: [0, 90], 5: [-90, 0], 2: [90, 0] };
    const rolls = [[[1, 1, 1, 4, 2, 6], [0, 1, 2], "三个 1", 1000], [[2, 3, 4, 5, 6, 3], [0, 1, 2, 3, 4], "小顺 2–6", 750], [[5, 2, 5, 5, 3, 5], [0, 2, 3, 5], "四个 5", 1000], [[1, 2, 3, 4, 5, 6], [0, 1, 2, 3, 4, 5], "大顺 · 热骰", 1500], [[6, 1, 3, 5, 2, 4], [1, 3], "1 与 5", 150], [[4, 4, 2, 4, 6, 3], [0, 1, 3], "三个 4", 400]];
    const spin = dice.map(() => [0, 0]);
    let i = -1, timer = 0, raf = 0;
    const play = () => {
      i = (i + 1) % rolls.length;
      const [vals, hit, label, score] = rolls[i];
      res.classList.remove("on"); cancelAnimationFrame(raf); num.textContent = "0";
      dice.forEach((d, k) => {
        d.classList.remove("hit", "miss");
        const [rx, ry] = ROT[vals[k]];
        spin[k][0] += 720 + ((Math.random() * 2) | 0) * 360; spin[k][1] += 720 + ((Math.random() * 2) | 0) * 360;
        const cube = $(".cube", d); cube.style.transitionDelay = k * 70 + "ms";
        cube.style.transform = `rotateX(${spin[k][0] + rx}deg) rotateY(${spin[k][1] + ry}deg)`;
      });
      clearTimeout(timer);
      timer = setTimeout(() => {
        dice.forEach((d, k) => d.classList.add(hit.includes(k) ? "hit" : "miss"));
        name.textContent = label; res.classList.add("on");
        const t0 = performance.now();
        (function up(now) { const k = clamp((now - t0) / 900, 0, 1); num.textContent = Math.round(score * (1 - Math.pow(1 - k, 3))); if (k < 1) raf = requestAnimationFrame(up); })(t0);
        timer = setTimeout(play, 3400);
      }, reduced ? 50 : 2200);
    };
    r.addEventListener("click", play);
    whenSeen(r, play);
  });

  // —— Hot 100：写完、跑通、亮起 AC ——
  $$("[data-ide]").forEach(el => {
    $$(".ide-cases i", el).forEach((c, k) => c.style.setProperty("--n", k));
    const run = () => { el.classList.remove("run"); void el.offsetWidth; el.classList.add("run"); };
    whenSeen(el, () => { run(); if (!reduced) setInterval(run, 9000); });
  });
})();
