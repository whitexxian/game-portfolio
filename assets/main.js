"use strict";

// 安装包地址前缀。发布到线上后改成网盘/Release 地址即可，例如：
// "https://github.com/<用户名>/<仓库>/releases/download/v1/"
const DOWNLOAD_BASE = "https://github.com/whitexxian/game-portfolio/releases/download/v1/";

const REPOS = {
  haunted: "haunted-apartment", incantatio: "incantatio", dice: "devils-dice", fogcity: "fog-city-store",
  banquet: "banquet", dungeon: "dungeon-scavenger", hot100: "hot100-practice",
};

const PROJECTS = [
  {
    id: "haunted", title: "闹鬼公寓", en: "Haunted Apartment", color: "#53e0e8",
    genre: "公寓经营 · 系统涌现", date: "2026-11-27", size: "36.4 MB",
    file: "HauntedApartment-Win64-20261127.zip", img: "haunted.jpg",
    tags: ["Godot 4.7", "GDScript", "经营模拟"], cats: ["godot", "game"],
    short: "幽灵改变房间的时间、重力、复制与温度，相邻房间的异常彼此传播叠加。满足租客的奇特订单，同时别让公寓失控。",
    desc: "经营一栋闹鬼的旧公寓。七种环境属性——时间、重力、复制、折叠、光、声音、温度——沿房间连接传播并相互作用。没有任何指定的组合配方，所有连锁反应都由统一规则自然产生。",
    points: ["七种属性共用一套传播与实体规则", "复制会生成拥有身份与行为的独立实体", "后台线程持续预测布局后果，放置前即可预览", "手工定义像素资产，整数倍缩放"],
  },
  {
    id: "incantatio", title: "魔咒学", en: "Incantatio", color: "#ffcb4f",
    genre: "俯视角魔法冒险 · 语言解谜", date: "2026-12-02", size: "249.7 MB",
    file: "MoZhouXue-Win64-20261202.zip", img: "incantatio.jpg", version: "学院版",
    tags: ["Godot 4.7", "魔法语言", "像素冒险"], cats: ["godot", "game"],
    short: "扮演暹罗猫学徒，用一门可学习的魔法语言拼出咒语：词序决定每个词的角色，同一句咒语在不同场景里有新用途。",
    desc: "一款以“可学习的魔法语言”为核心的俯视角冒险。33 个词按词序组成动词、目标、结果与参照，解析器实时标注每个词的角色。课堂、探索与战斗共用同一套世界规律：质量、燃烧蔓延、冻结悬停、磁力吸引。",
    points: ["33 词魔法语言，语法角色由位置决定", "书写时实时预览目标、轨迹、法力与吟唱时间", "统一的材质与物理规则，一题多解", "对手 AI 也通过同一解析器念出真实咒语"],
  },
  {
    id: "dice", title: "恶魔的骰局", en: "Devil's Dice", color: "#ff6b6b",
    genre: "骰子肉鸽 · Farkle", date: "2026-11-20", size: "60.0 MB",
    file: "DevilsDice-Win64-20261120.zip", img: "dice.jpg",
    tags: ["Godot 4.7", "3D 物理", "Roguelike"], cats: ["godot", "game"],
    short: "《天国：拯救 2》骰子游戏的肉鸽同人。带上六颗骰子与一袋格罗申，在运气、胆量与灌铅骰子之间搏一把。",
    desc: "以 Farkle 骰子规则为基础的肉鸽冒险：真实 3D 物理掷骰，收集特殊骰子与遗物构筑流派，在一局局赌桌上权衡见好就收还是继续冒险。",
    points: ["实时 3D 物理骰子与桌面光影", "特殊骰子、遗物与彩蛋构筑", "全部骰子计分即“热骰”，可全部重掷", "手绘风中文字体与音效"],
  },
  {
    id: "fogcity", title: "雾都商店", en: "Fog City Store", color: "#6ee7a0",
    genre: "克苏鲁当铺经营", date: "2026-11-18", size: "71.7 MB",
    file: "FogCityStore-0.10.0-Win64.zip", img: "fogcity.jpg", version: "v0.10.0",
    tags: ["Python", "pygame-ce", "经营模拟"], cats: ["python", "game"],
    short: "在印斯茅斯渔村经营一间当铺：验货、鉴别真伪、讨价还价，在潮湿的夜里接待并不寻常的来客。",
    desc: "桌面单机当铺经营游戏。拖动实物跨柜台、库存与展示柜，用放大镜与工具验货，对照手册鉴别图样，与来客谈生意；夜晚外出探索，追寻七条结局路线。",
    points: ["311 件物品，各有独立基础图像", "16 类设备、38 位人物、16 位异常来客", "实物鉴别：拖动镜片对照手册再对质", "8 处夜间地点与 7 条结局"],
  },
  {
    id: "banquet", title: "Banquet", en: "盛宴", color: "#b79bff",
    genre: "哥特 · 克系动作探索", date: "2026-11-17", size: "134.0 MB",
    file: "Banquet-Win64-20261117.zip", img: "banquet.jpg", version: "教堂章节",
    tags: ["Godot 4.7", "动作", "哥特"], cats: ["godot", "game"],
    short: "哥特与克系风格的探索、猎杀、拆解与烹饪游戏。在月光下的废弃礼拜堂中，与腐化的野兽周旋。",
    desc: "横版动作探索原型：猎人在哥特教堂中移动、闪避、攻击与变形，猎杀怪物并将其拆解烹饪。此构建为教堂章节试玩版，目前正以三维参考 → 二维转绘管线重建美术。",
    points: ["教堂三层剖面关卡与手绘地图", "攻击、变形、持锯与处决动作", "三维参考转二维的人物制作管线", "便携版，无需安装"],
  },
  {
    id: "dungeon", title: "地牢拾荒者", en: "Dungeon Scavenger", color: "#ffa36b",
    genre: "背包构筑 · 生存肉鸽", date: "2026-11-10", size: "30.0 MB",
    file: "DungeonScavenger-Win64-v5.zip", img: "dungeon.jpg", version: "设置版 v5",
    tags: ["Python", "背包构筑", "Roguelike"], cats: ["python", "game"],
    short: "白天在地牢集市倒卖破烂，夜晚提着武器潜入黑暗。活过八个昼夜，击败地牢之主——或者成为它的一部分。",
    desc: "昼夜双循环的肉鸽：白天每个时辰挑选拾得物放进背包，利用种类、词条与相邻位置组合出高价值，日落集市按顺序出售触发连锁；夜晚购置装备，在地牢求生并挑战首领。",
    points: ["六大流派与位置联动的背包构筑", "8 天流程、两场首领战与无尽模式", "每个流派都有专属音效", "字体、音量与全键位重绑定设置"],
  },
  {
    id: "hot100", title: "Hot 100 刷题", en: "Hot100 Practice", color: "#7ab8ff",
    genre: "学习工具 · 桌面应用", date: "2026-09-29", size: "42.6 MB",
    file: "Hot100Practice-Win64.zip", img: "hot100.jpg",
    tags: ["Python", "桌面工具", "算法"], cats: ["python", "tool"],
    short: "离线的 LeetCode 热题 100 练习器：题目描述、Python 草稿、本地用例一键判定、每日计划与 24 座奖杯。",
    desc: "独立的 Windows 刷题工具。三栏可调宽布局，内置 100 道题的中文描述与本地用例，Python 编辑器带行号、高亮与自动缩进；记录笔记、收藏与每日计划，并用铜银金白金四级奖杯激励坚持。",
    points: ["100 题内置本地用例，一键运行判定", "代码草稿与笔记自动保存", "每日计划：题量、专题与难度", "24 座奖杯与解锁动画"],
  },
];

const TIMELINE = [
  { date: "2026.09", id: "hot100", text: "为准备算法面试做的离线刷题工具，也是第一次完整打包桌面应用。" },
  { date: "2026.10 – 11.10", id: "dungeon", text: "背包构筑 × 生存肉鸽，迭代到第五版：流派音效与完整设置界面。" },
  { date: "2026.11.10 – 11.18", id: "fogcity", text: "数百件实物与鉴别系统的当铺经营，发布 0.10.0。" },
  { date: "2026.11.16 – 11.17", id: "banquet", text: "哥特教堂章节的动作探索原型与美术管线验证。" },
  { date: "2026.11.20", id: "dice", text: "3D 物理骰子的 Farkle 肉鸽，v2.0。" },
  { date: "2026.11.23 – 12.02", id: "incantatio", text: "魔法语言解析与统一世界规律，完成学院章节：室内实景版，并于 12.02 发布学院版。" },
  { date: "2026.11.27", id: "haunted", text: "七属性统一规则驱动的涌现式公寓经营。" },
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

// ---------- 渲染 ----------
function renderGrid() {
  const grid = $("#grid");
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="card reveal" data-id="${p.id}" data-cats="${p.cats.join(" ")}" style="--c:${p.color};--d:${(i % 3) * 0.08}s" tabindex="0" aria-label="${p.title} 详情">
      <div class="card-inner">
        <div class="card-media">
          <span class="badge">${p.version || p.date.slice(5).replace("-", ".")}</span>
          <img src="assets/shots/${p.img}" alt="${p.title} 游戏画面" loading="lazy">
        </div>
        <div class="card-body">
          <h3>${p.title}<small>${p.en}</small></h3>
          <div class="genre">${p.genre}</div>
          <p>${p.short}</p>
          <div class="card-foot">
            <span class="more">了解更多</span>
            <a class="btn primary small" href="${DOWNLOAD_BASE}${p.file}" download data-stop><span>${p.size}</span></a>
          </div>
        </div>
      </div>
    </article>`).join("");
}

function renderTimeline() {
  $("#tl").innerHTML = TIMELINE.map(t => {
    const p = byId[t.id];
    return `<li class="tl-item reveal" style="--c:${p.color}">
      <div class="tl-date">${t.date}</div>
      <h4>${p.title} <span style="color:var(--dim);font-weight:500;font-size:14px">${p.en}</span></h4>
      <p>${t.text}</p>
    </li>`;
  }).join("");
}

// ---------- 弹窗 ----------
const modal = $("#modal");
let lastFocus = null;
function openModal(id) {
  const p = byId[id];
  if (!p) return;
  lastFocus = document.activeElement;
  $("#m-img").src = `assets/shots/${p.img}`;
  $("#m-img").alt = `${p.title} 游戏画面`;
  $("#m-tags").innerHTML = p.tags.map(t => `<span>${t}</span>`).join("");
  $("#m-title").textContent = `${p.title} · ${p.en}`;
  $("#m-sub").textContent = p.genre;
  $("#m-sub").style.color = p.color;
  $("#m-desc").textContent = p.desc;
  $("#m-points").innerHTML = p.points.map(t => `<li>${t}</li>`).join("");
  $("#m-dl").href = DOWNLOAD_BASE + p.file;
  $("#m-src").href = `https://github.com/whitexxian/${REPOS[p.id]}`;
  $("#m-meta").textContent = `${p.version ? p.version + " · " : ""}${p.date} · ${p.size} · Windows 64 位`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  $(".modal-close").focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  if (lastFocus) lastFocus.focus();
}

// ---------- 交互 ----------
function bindCards() {
  $$(".card").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest("[data-stop]")) return;
      openModal(card.dataset.id);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(card.dataset.id); }
    });
    if (!finePointer || reduced) return;
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
  $(".featured").addEventListener("click", e => {
    if (e.target.closest("a")) return;
    if (e.target.closest(".featured-media")) openModal("haunted");
  });
  $$("[data-close]").forEach(el => el.addEventListener("click", closeModal));
  addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
}

function bindTilt() {
  if (!finePointer || reduced) return;
  $$(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

function bindFilters() {
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(c => c.classList.toggle("active", c === chip));
    const f = chip.dataset.filter;
    $$(".card").forEach(card => {
      const show = f === "all" || card.dataset.cats.split(" ").includes(f);
      if (show) {
        card.classList.remove("hidden");
        card.animate?.([{ opacity: 0, transform: "translateY(20px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: reduced ? 1 : 450, easing: "cubic-bezier(.2,.8,.2,1)" });
      } else {
        card.classList.add("hidden");
      }
    });
  }));
}

function bindMagnetic() {
  if (!finePointer || reduced) return;
  $$(".magnetic").forEach(btn => {
    btn.addEventListener("pointermove", e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

function bindScroll() {
  const nav = $(".nav"), bar = $(".progress");
  const links = $$(".nav nav a");
  const sections = links.map(a => $(a.getAttribute("href")));
  let ticking = false;
  const update = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
    if (!reduced) {
      const k = Math.min(y / innerHeight, 1);
      $(".hero-stack").style.transform = `translateY(${k * 80}px)`;
      $(".hero-text").style.transform = `translateY(${k * 40}px)`;
      $(".hero-text").style.opacity = String(1 - k * 0.9);
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function bindReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    if (el.closest(".hero")) el.style.setProperty("--d", `${0.1 + i * 0.12}s`);
    io.observe(el);
  });
  requestAnimationFrame(() => $$(".reveal").forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add("in");
  }));
}

function countUp() {
  $$("[data-count]").forEach(el => {
    const target = +el.dataset.count;
    if (reduced) { el.textContent = target; return; }
    const t0 = performance.now() + 500, dur = 1400;
    const step = now => {
      const k = Math.min(Math.max((now - t0) / dur, 0), 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function cursorGlow() {
  if (!finePointer || reduced) return;
  const g = $(".cursor-glow");
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; g.style.opacity = "1"; });
  document.addEventListener("pointerleave", () => { g.style.opacity = "0"; });
  const loop = () => {
    x += (tx - x) * 0.12; y += (ty - y) * 0.12;
    g.style.transform = `translate(${x - 260}px, ${y - 260}px)`;
    requestAnimationFrame(loop);
  };
  loop();
}

// ---------- 星空粒子 ----------
function sky() {
  const c = $("#sky"), ctx = c.getContext("2d");
  const colors = ["83,224,232", "139,108,255", "255,111,174", "255,203,79"];
  let w, h, dpr, pts = [], mouse = { x: -9999, y: -9999 }, visible = true;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, (w * h) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.4, c: colors[(Math.random() * colors.length) | 0], p: Math.random() * 6.28,
    }));
  };
  resize();
  addEventListener("resize", resize);
  c.parentElement.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  c.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(c);
  const draw = t => {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (!reduced) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 22000) { const f = (22000 - d2) / 22000 * 0.6; p.x += dx / Math.sqrt(d2 + 1) * f; p.y += dy / Math.sqrt(d2 + 1) * f; }
          p.x += p.vx; p.y += p.vy;
          if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
          if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        }
        const a = 0.45 + 0.4 * Math.sin(t / 900 + p.p);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(${p.c},${a})`; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < 13000) {
          ctx.strokeStyle = `rgba(${a.c},${(1 - d2 / 13000) * 0.18})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    if (!reduced) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

renderGrid();
renderTimeline();
$$("[data-file]").forEach(a => { a.href = DOWNLOAD_BASE + a.dataset.file; });
bindCards();
bindTilt();
bindFilters();
bindMagnetic();
bindScroll();
bindReveal();
countUp();
cursorGlow();
sky();
