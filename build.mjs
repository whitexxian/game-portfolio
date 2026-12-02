// 站点生成器：node build.mjs  →  index.html + works/*.html
import { writeFileSync, mkdirSync } from "node:fs";

const DL = "https://github.com/whitexxian/game-portfolio/releases/download/v1/";
const GH = "https://github.com/whitexxian/";
const V = "20261202c";

// thinking: [标题, 一句话结论, 一行说明]
const WORKS = [
  {
    id: "incantatio", repo: "incantatio", title: "魔咒学", en: "Incantatio", color: "#f4c452", scene: "chant",
    genre: "HD-2D 魔法冒险", date: "2026.12.02", version: "学院版 · 测试构建", size: "249.7 MB",
    file: "MoZhouXue-Win64-20261202.zip", engine: "Godot 4.7", hero: "inc-hero.jpg",
    tagline: "用一门学得会的语言施法",
    stats: [[37, "", "个词"], [12, "", "节课"], [3, "", "场决斗"], [8, "", "间水工库房间"]],
    features: [["词序即语法", "位置决定角色"], ["一套世界规律", "燃烧 · 冻结 · 磁力 · 重量"], ["HD-2D", "三维学院 · 像素角色"], ["四个咒印槽", "研究 · 命名 · 装备"]],
    special: "stage",
    thinking: [
      ["语言就是玩法", "学会一个词，得到一整族咒语。", "37 个词，一条句式，解析器按位置标注角色。"],
      ["一套规律管所有场合", "关卡只描述终点。", "课堂、探索、决斗和对手共用同一套规则。"],
      ["从横版到 HD-2D", "镜头固定，空间才读得准。", "三维建筑 + 像素角色，固定 55° 正交镜头。"],
      ["水带来四个新词", "新词越少，旧词越值钱。", "aqua · fluens · rota · funis"],
    ],
    shots: [["inc-hero.jpg", "旧水工库 · 主机房"], ["inc-2.jpg", "西入口"], ["inc-3.jpg", "回廊"], ["inc-4.jpg", "南岸"], ["inc-5.jpg", "进阶课教室"], ["incantatio.jpg", "标题界面"]],
    controls: [["WASD", "移动"], ["左键", "施法"], ["1 – 4", "咒印"], ["Enter", "研究"], ["Tab", "魔典"], ["Q", "空手"], ["E", "交互"], ["Esc", "菜单"]],
    req: "Windows 10 / 11 · Vulkan",
  },
  {
    id: "haunted", repo: "haunted-apartment", title: "闹鬼公寓", en: "Haunted Apartment", color: "#6fe6e2", scene: "haunt",
    genre: "公寓经营 · 系统涌现", date: "2026.11.27", version: "原型", size: "36.4 MB",
    file: "HauntedApartment-Win64-20261127.zip", engine: "Godot 4.7", hero: "haunted.jpg",
    tagline: "把超自然异常当作资源来经营",
    stats: [[7, "", "种属性"], [7, "", "只幽灵"], [0, "", "条配方"], [10, " 秒", "前瞻预测"]],
    features: [["没有配方", "只有共同规则"], ["复制即实体", "副本占空间、会发热"], ["先看见后果", "悬停即预测"], ["手工像素", "整数倍率 · 像素对齐"]],
    special: "bld",
    thinking: [
      ["没有配方，只有规则", "组合的数量由布局决定。", "每只鬼只改变所在房间的一种属性。"],
      ["复制的是实体", "每个副本都有真实的重量。", "副本有身份、位置、材料与行为。"],
      ["让涌现读得懂", "看得见后果，才敢大胆布局。", "预测在独立线程上持续计算。"],
      ["像素必须对齐", "世界用像素，文字用屏幕。", "房间 128×96 · 幽灵 48×64 · 住客 32×48"],
    ],
    shots: [["haunted.jpg", "房间检视"], ["haunted-2.jpg", "整栋公寓 · 4K"]],
    controls: [["左键", "选择 / 放置"], ["右键", "取消"], ["空格", "暂停"], ["1 2 3", "倍速"], ["滚轮", "缩放"], ["中键", "平移"], ["F", "传播箭头"], ["R", "手册"]],
    req: "Windows 10 / 11 · OpenGL 3.3",
  },
  {
    id: "dice", repo: "devils-dice", title: "恶魔的骰局", en: "Devil's Dice", color: "#ffc35c", scene: "tavern",
    genre: "骰子肉鸽 · Farkle", date: "2026.11.20", version: "v2.0", size: "60.0 MB",
    file: "DevilsDice-Win64-20261120.zip", engine: "Godot 4.7 · 3D", hero: "dice.jpg",
    tagline: "六颗骰子，一袋格罗申，一个恶魔",
    stats: [[6, "", "颗骰子"], [120, "", "次物理计算 / 秒"], [20, "", "点最高骰面"], [4, "", "种遗物阵型"]],
    features: [["真的在滚", "三维刚体掷骰"], ["恶魔头", "万能面"], ["遗物", "改写计分"], ["热骰", "全中即重掷"]],
    special: "roll",
    thinking: [
      ["先忠于规则", "规则是地基，遗物是加建。", "Farkle 原规则始终成立。"],
      ["骰子必须真的滚", "悬念发生在骰子停下之前。", "每秒 120 次物理计算。"],
      ["引擎找最优解", "玩家做取舍，引擎做算术。", "枚举全部拆分，记忆化搜索最高分。"],
      ["一张有温度的赌桌", "桌子本身就是界面。", "灯光 · 杯盏 · 手写字体 · 酒馆配乐"],
    ],
    shots: [["dice.jpg", "酒馆赌桌"]],
    controls: [["鼠标", "选骰 · 掷骰 · 收分"]],
    req: "Windows 10 / 11 · Vulkan",
  },
  {
    id: "fogcity", repo: "fog-city-store", title: "雾都商店", en: "Fog City Store", color: "#e6bd72", scene: "fog",
    genre: "克苏鲁当铺经营", date: "2026.11.18", version: "v0.10.0", size: "71.7 MB",
    file: "FogCityStore-0.10.0-Win64.zip", engine: "Python · pygame-ce", hero: "fogcity.jpg",
    tagline: "潮湿渔村里的一间当铺",
    stats: [[311, "", "件物品"], [54, "", "位人物"], [8, "", "处夜间地点"], [7, "", "条结局"]],
    features: [["一切是实物", "纸张也占格"], ["放大镜鉴别", "观察 · 对照 · 对质"], ["作坊", "16 类设备 · 40 配方"], ["夜晚的渔村", "外出 · 走访 · 结局"]],
    special: "lens",
    thinking: [
      ["界面就是店铺", "玩家整理的是一间店。", "日历、电话、炉子、账本都是场景里的入口。"],
      ["鉴别依靠观察", "判断必须有依据。", "放大镜 → 手册 → 勾选 → 对质。"],
      ["三百件货，一种画风", "一致性本身就是品质。", "像素粒度 · 平视目光 · 黄铜与灰绿"],
      ["审查驱动迭代", "先写下差距，再动手。", "差距审查 → 改进方案 → 实现复核"],
    ],
    shots: [["fogcity.jpg", "柜台"], ["fog-2.jpg", "作坊"], ["fog-3.jpg", "旧港码头"], ["fog-4.jpg", "灵视"], ["fog-5.jpg", "旧镜"]],
    controls: [["拖动", "移动物品"], ["Q E F", "旋转 · 翻面"], ["双击", "查看 / 交易"], ["H V", "说明 · 手记"], ["F5 F9", "存 · 读"]],
    req: "Windows 10 / 11",
  },
  {
    id: "banquet", repo: "banquet", title: "Banquet", en: "余烬与盛宴", color: "#ffb38a", scene: "gothic",
    genre: "哥特 · 克系动作探索", date: "2026.11.17", version: "教堂章节试玩", size: "134.0 MB",
    file: "Banquet-Win64-20261117.zip", engine: "Godot 4.7 · Blender", hero: "banquet.jpg",
    tagline: "猎杀，拆解，烹饪",
    stats: [[3, "", "道工序"], [20, "", "帧一组动作"], [500, " Hz", "动作逻辑"], [4, "", "条验证线"]],
    features: [["探索与返航", "带着收获撤离"], ["三维转二维", "骨骼 → 烘焙 → 转绘"], ["先做小样", "通过才铺量"], ["接触即结算", "每 120 毫秒"]],
    special: "compare",
    thinking: [
      ["一条完整的循环", "所有压力压在同一个决定上。", "探索 → 捕猎 → 返航 → 烹饪"],
      ["三维参考，二维转绘", "骨骼管准确，画笔管好看。", "骨骼与武器 → 烘焙参考帧 → 逐帧转绘"],
      ["先验证，再量产", "小样通过，才有资格铺量。", "动作 · 柱拱 · 楼梯 · 教堂局部"],
      ["手感写在逻辑层", "手感是时序问题。", "500 Hz 逻辑，命中与画面解耦。"],
    ],
    shots: [["banquet.jpg", "月下遭遇"], ["bq-3.jpg", "动作验证"], ["bq-2.jpg", "教堂小样"]],
    controls: [["Play.cmd", "启动"], ["键盘", "移动 · 攻击 · 变形"]],
    req: "Windows 10 / 11 · 自带运行环境",
  },
  {
    id: "dungeon", repo: "dungeon-scavenger", title: "地牢拾荒者", en: "Dungeon Scavenger", color: "#ffd27a", scene: "daynight",
    genre: "背包构筑 · 生存肉鸽", date: "2026.11.10", version: "设置版 v5", size: "30.0 MB",
    file: "DungeonScavenger-Win64-v5.zip", engine: "Python · pygame", hero: "dungeon.jpg",
    tagline: "白天倒卖破烂，夜晚提刀下地牢",
    stats: [[8, "", "个昼夜"], [6, "", "大流派"], [21, "", "把新武器"], [2, "", "场首领战"]],
    features: [["背包即构筑", "种类 · 词条 · 相邻"], ["出售顺序", "先卖哪件决定连锁"], ["夜晚地牢", "自动攻击 · 你管走位"], ["彩蛋孤品", "8 件致敬传说"]],
    special: "cycle",
    thinking: [
      ["一个背包，两种读法", "白天算钱，夜里算命。", "同一批物品，白天是估价，夜晚是装备。"],
      ["位置与顺序都有分量", "放在哪、何时卖，和拿什么一样重要。", "相邻加成 · 出售连锁"],
      ["流派听得出来", "构筑成型的反馈交给耳朵。", "锤击 · 数钱 · 牛叫 · 下锅"],
      ["设置也是设计", "让玩家用自己的方式玩。", "字体 · 音量 · 全键位重绑定"],
    ],
    shots: [["dungeon.jpg", "标题界面"]],
    controls: [["拖动", "摆放"], ["R", "旋转"], ["X · E", "丢弃 · 卖出"], ["空格", "结束时辰"], ["WASD", "夜晚移动"], ["Tab", "行囊"]],
    req: "Windows 10 / 11",
  },
  {
    id: "hot100", repo: "hot100-practice", title: "Hot 100", en: "刷题工具", color: "#8fe3b0", scene: "matrix",
    genre: "学习工具 · 桌面应用", date: "2026.09.29", version: "桌面版", size: "42.6 MB",
    file: "Hot100Practice-Win64.zip", engine: "Python", hero: "hot100.jpg",
    tagline: "离线刷完热题 100",
    stats: [[100, "", "道题"], [24, "", "座奖杯"], [5, " 秒", "执行时限"], [3, "", "栏布局"]],
    features: [["一键判定", "AC 或 WA"], ["为代码让路", "三栏可调"], ["每日计划", "题量 · 专题 · 难度"], ["奖杯", "铜 · 银 · 金 · 白金"]],
    special: "ide",
    thinking: [
      ["离线优先", "打开窗口，就只剩题目。", "题目、草稿、笔记、进度全在本机。"],
      ["判定立刻发生", "反馈越快，越愿意再试一次。", "内置用例，限时 5 秒。"],
      ["把坚持做成收藏", "里程碑要看得见、拿得到。", "24 座奖杯，四个等级。"],
      ["每一栏都有分工", "视线不离开窗口。", "题单 · 题干 · 代码"],
    ],
    shots: [["hot100.jpg", "主界面"]],
    controls: [["运行并判定", "检查代码"], ["Tab", "四空格缩进"], ["拖拽分栏", "调整宽度"]],
    req: "Windows 10 / 11",
  },
];

// 魔咒学词典（scripts/magic/lex.gd）
const LEX = [
  ["动词", "#ff8176", [["leva", "悬浮"], ["trahe", "牵引"], ["iace", "猛掷"], ["muta", "变化"], ["crea", "创造"], ["solve", "解咒"]]],
  ["形体", "#74ecc9", [["res", "物"], ["liber", "书"], ["arca", "箱"], ["sphaera", "球"], ["lucerna", "灯"], ["cubus", "方块"], ["rota", "水轮"], ["funis", "绳"]]],
  ["材质", "#ffb066", [["charta", "纸"], ["lignum", "木"], ["glacies", "冰"], ["lapis", "石"], ["aqua", "水"], ["ferrum", "铁"]]],
  ["性质", "#d3a8ff", [["ardens", "燃烧"], ["gelidus", "冻结"], ["magnes", "磁性"], ["gravis", "沉重"], ["levis", "轻盈"], ["fluens", "流动"]]],
  ["代词", "#ffe07a", [["ego", "我"], ["hostis", "对手"], ["hic", "此处"]]],
  ["功能词", "#c3cce6", [["omnis", "所有"], ["non", "非"], ["et", "和"], ["prope", "靠近"], ["in", "成为"], ["ad", "向"], ["ab", "离"], ["super", "之上"]]],
];
const STAGE = [
  ["iron", [["muta", "动词"], ["liber", "目标"], ["in", ""], ["ferrum", "结果"]], "把书变成铁"],
  ["lift", [["leva", "动词"], ["arca", "目标"]], "让箱子悬浮"],
  ["ice", [["muta", "动词"], ["aqua", "目标"], ["in", ""], ["gelidus", "结果"]], "把水冻成冰"],
  ["fire", [["muta", "动词"], ["arca", "目标"], ["in", ""], ["ardens", "结果"]], "点燃箱子"],
];
const CAST = [["时间", "钟摆婆婆", "#7fe9f0"], ["重力", "倒悬客", "#b9a4ff"], ["复制", "镜中人", "#ffd66b"], ["折叠", "无门侍者", "#ff8fc0"], ["光", "守夜灯", "#fff0b8"], ["声音", "末班播音员", "#8fd0c8"], ["温度", "霜衣客", "#9fd0ff"]];
const SCORE = [["1", "单颗 1", "100"], ["5", "单颗 5", "50"], ["222", "三条", "×100"], ["111", "三个 1", "1000"], ["3333", "每多一颗", "×2"], ["12345", "小顺", "500"], ["23456", "小顺", "750"], ["123456", "大顺", "1500"]];
const TROPHY = [["铜", "#d99a68"], ["银", "#d5dde8"], ["金", "#f6cf58"], ["白金", "#c8eeff"]];
const TIMELINE = [["09", "hot100"], ["10 — 11.10", "dungeon"], ["11.10 — 11.18", "fogcity"], ["11.16 — 11.17", "banquet"], ["11.20", "dice"], ["11.27", "haunted"], ["11.23 — 12.02", "incantatio"]];

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const byId = Object.fromEntries(WORKS.map(w => [w.id, w]));
const no = i => String(i + 1).padStart(2, "0");
const pips = s => [...s].map(d => `<i class="pf p${d}">${"<b></b>".repeat(+d)}</i>`).join("");

const head = (title, desc, root, w, bgs) => `<!DOCTYPE html>
<html lang="zh-CN" class="loading">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://whitexxian.github.io/game-portfolio/assets/shots/${w.hero}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231b1250'/%3E%3Cpath d='M16 5l2.8 8.2L27 16l-8.2 2.8L16 27l-2.8-8.2L5 16l8.2-2.8z' fill='%23f4c452'/%3E%3C/svg%3E">
<script>document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="${root}assets/site.css?v=${V}">
<link rel="stylesheet" href="${root}assets/theme.css?v=${V}">
<noscript><style>.curtain{display:none}</style></noscript>
</head>
<body class="t-${w.id}" data-scene="${w.scene}">
${bgs.map((b, i) => `<div class="bg t-${b.id}${i === 0 ? " on" : ""}" data-t="${b.id}"></div>`).join("")}
<canvas id="scene" aria-hidden="true"></canvas>
<div class="curtain" aria-hidden="true"><span class="curtain-t"></span><i></i></div>
<div class="bar" aria-hidden="true"></div>
<div class="cur" aria-hidden="true"><b></b></div>
<header class="nav">
  <a class="logo" href="${root}index.html" data-accent="#f4c452"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3.2 9.8L29 16l-9.8 3.2L16 29l-3.2-9.8L3 16l9.8-3.2z" fill="currentColor"/></svg><span>游戏作品集</span></a>
  <nav><a href="${root}index.html#works" data-accent="#f4c452">作品</a><a href="${root}index.html#timeline" data-accent="#f4c452">历程</a><a href="${GH}" target="_blank" rel="noopener">GitHub</a></nav>
</header>
`;

const foot = root => `<footer class="foot">
  <div class="foot-links rv">${WORKS.map(w => `<a href="${root}works/${w.id}.html" data-accent="${w.color}">${w.title}</a>`).join("")}</div>
  <div class="foot-bot"><span>© 2026</span><a href="${GH}" target="_blank" rel="noopener">github.com/whitexxian</a><a href="#top" class="totop">↑</a></div>
</footer>
<script src="${root}assets/site.js?v=${V}"></script>
<script src="${root}assets/scene.js?v=${V}"></script>
</body>
</html>
`;

const dlBtn = (w, cls = "solid") => `<a class="btn ${cls} mag" href="${DL}${w.file}" download data-cursor="下载"><span>下载</span><em>${w.size}</em></a>`;
const frame = (root, w, alt) => `<div class="frame ld" data-tilt><div class="frame-in"><img src="${root}assets/shots/${w.hero}" alt="${esc(alt)}" fetchpriority="high"><i></i></div></div>`;

// ---------- 首页 ----------
function home() {
  const f = WORKS[0];
  return head("游戏作品集", "魔咒学、闹鬼公寓、恶魔的骰局、雾都商店、Banquet、地牢拾荒者、Hot 100。每部作品一页，附 Windows 版下载。", "", f, WORKS) + `
<main id="top">
<section class="hero">
  <div class="hero-in">
    <p class="kicker ld">最新作品<i></i>${f.date}</p>
    <h1 class="mega split">${f.title}</h1>
    <p class="mega-en ld">${f.en}</p>
    <div class="spell ld" aria-hidden="true"><span class="spell-la"></span><b></b><span class="spell-zh"></span></div>
    <div class="cta ld">
      <a class="btn solid mag" href="works/${f.id}.html" data-accent="${f.color}" data-cursor="进入"><span>进入</span><em>→</em></a>
      ${dlBtn(f, "line")}
    </div>
  </div>
  <a class="frame-link" href="works/${f.id}.html" data-accent="${f.color}" data-cursor="进入">${frame("", f, "魔咒学：暹罗猫学徒在旧水工库的主机房")}</a>
  <a class="scroll ld" href="#works" aria-label="向下滚动"><i></i></a>
</section>

<section class="sec works" id="works">
  <div class="rows">
    ${WORKS.map((w, i) => `<a class="row rv" href="works/${w.id}.html" data-img="assets/shots/${w.hero}" data-accent="${w.color}" data-theme="${w.id}" data-scene="${w.scene}" data-cursor="查看" style="--c:${w.color}">
      <span class="row-n">${no(i)}</span>
      <span class="row-t">${w.title}<em>${w.en}</em></span>
      <span class="row-g">${w.genre}</span>
      <span class="row-a" aria-hidden="true">↗</span>
      <img class="row-thumb" src="assets/shots/${w.hero}" alt="" loading="lazy">
    </a>`).join("\n    ")}
  </div>
  <div class="peek" aria-hidden="true"><img alt=""></div>
</section>

<section class="sec creed" id="creed">
  <p class="scrub">少量规则，生长出无数结果。</p>
  <div class="creed-grid">
    <article class="spot rv"><span>01</span><b>规则先于内容</b></article>
    <article class="spot rv"><span>02</span><b>涌现要读得懂</b></article>
    <article class="spot rv"><span>03</span><b>手里要有实物</b></article>
  </div>
</section>

<section class="sec tl" id="timeline">
  <ol class="tl-row">
    ${TIMELINE.map(t => { const w = byId[t[1]]; return `<li class="rv" style="--c:${w.color}"><a href="works/${w.id}.html" data-accent="${w.color}" data-theme="${w.id}" data-scene="${w.scene}" data-cursor="查看"><time>${t[0]}</time><i></i><strong>${w.title}</strong></a></li>`; }).join("\n    ")}
  </ol>
</section>
</main>
` + foot("");
}

// ---------- 专属模块 ----------
function special(w) {
  if (w.special === "stage") return `<section class="sec sp">
  <div class="stage rv" data-stage>
    <div class="stage-view"><div class="st-obj"></div><div class="st-ground"></div></div>
    <div class="stage-say">
      ${STAGE.map((s, i) => `<p class="st-line" data-k="${s[0]}" data-zh="${s[2]}"${i ? " hidden" : ""}>${s[1].map(t => `<span${t[1] ? ` data-r="${t[1]}"` : ""}>${t[0]}</span>`).join(" ")}</p>`).join("\n      ")}
      <p class="st-zh"></p>
      <div class="st-tabs">${STAGE.map((s, i) => `<button type="button" aria-label="${s[2]}"${i ? "" : ' class="on"'}></button>`).join("")}</div>
    </div>
  </div>
  <div class="lex rv">
    ${LEX.map(g => `<div class="lex-g" style="--c:${g[1]}"><h3>${g[0]}</h3><div>${g[2].map(x => `<button type="button" data-zh="${x[1]}"><span>${x[0]}</span></button>`).join("")}</div></div>`).join("\n    ")}
  </div>
</section>`;
  if (w.special === "bld") return `<section class="sec sp">
  <div class="bld rv" data-bld>
    <div class="bld-grid">${Array.from({ length: 12 }, (_, i) => `<div class="room" data-i="${i}"><i></i></div>`).join("")}<div class="bld-ghost"></div></div>
    <div class="bld-leg">${CAST.map((c, i) => `<button type="button" style="--c:${c[2]}"${i ? "" : ' class="on"'}><b>${c[0]}</b><span>${c[1]}</span></button>`).join("")}</div>
  </div>
</section>`;
  if (w.special === "roll") return `<section class="sec sp">
  <div class="roll rv" data-roll data-cursor="掷">
    <div class="roll-dice">${Array.from({ length: 6 }, () => `<div class="die"><div class="cube">${[1, 6, 3, 4, 5, 2].map(v => `<i class="pf p${v} f${v}">${"<b></b>".repeat(v)}</i>`).join("")}</div></div>`).join("")}</div>
    <p class="roll-res"><span></span><b>0</b></p>
  </div>
  <div class="score">${SCORE.map((c, i) => `<div class="spot rv" style="--d:${(i % 4) * 0.06}s"><p>${pips(c[0])}</p><span>${c[1]}</span><b>${c[2]}</b></div>`).join("")}</div>
</section>`;
  if (w.special === "lens") return `<section class="sec sp">
  <div class="lens rv" data-lens="2.4" data-cursor=""><img src="../assets/shots/fogcity.jpg" alt="雾都商店柜台全景" loading="lazy"><div class="lens-glass"></div></div>
</section>`;
  if (w.special === "compare") return `<section class="sec sp">
  <div class="cmp rv" data-cursor="拖动">
    <div class="cmp-stage">
      <img class="cmp-a" src="../assets/shots/bq-rig.jpg" alt="三维骨骼与武器">
      <img class="cmp-b" src="../assets/shots/bq-final.jpg" alt="完整人物转绘">
      <div class="cmp-h"><i></i></div>
      <span class="cmp-la">三维骨骼</span><span class="cmp-lb">完整转绘</span>
    </div>
    <div class="cmp-tabs"><button type="button" class="on" data-src="../assets/shots/bq-rig.jpg" data-l="三维骨骼">01 骨骼</button><button type="button" data-src="../assets/shots/bq-bake.jpg" data-l="二维烘焙">02 烘焙</button><span>03 转绘</span></div>
  </div>
</section>`;
  if (w.special === "cycle") return `<section class="sec sp">
  <div class="cyc rv" data-mode="day">
    <button type="button" class="cyc-sw" aria-label="切换昼夜" data-cursor="切换"><i></i></button>
    <div class="cyc-p cyc-day"><span>白天</span><b>挑选 · 摆放 · 出售</b><div class="bag">${Array.from({ length: 12 }, (_, i) => `<i${[1, 2, 5, 6, 9].includes(i) ? ' class="it"' : ""}></i>`).join("")}</div></div>
    <div class="cyc-p cyc-night"><span>夜晚</span><b>购置 · 整理 · 求生</b><div class="bag">${Array.from({ length: 12 }, (_, i) => `<i${[1, 2, 5, 6, 9].includes(i) ? ' class="it"' : ""}></i>`).join("")}</div></div>
  </div>
</section>`;
  if (w.special === "ide") return `<section class="sec sp">
  <div class="ide rv" data-ide>
    <div class="ide-bar"><i></i><i></i><i></i><span>two_sum.py</span><b>AC</b></div>
    <pre class="ide-code"><code><span><em class="k">def</em> <em class="f">two_sum</em>(nums, target):</span>
<span>    seen = {}</span>
<span>    <em class="k">for</em> i, x <em class="k">in</em> <em class="f">enumerate</em>(nums):</span>
<span>        <em class="k">if</em> target - x <em class="k">in</em> seen:</span>
<span>            <em class="k">return</em> [seen[target - x], i]</span>
<span>        seen[x] = i</span></code></pre>
    <div class="ide-cases">${"<i></i>".repeat(8)}</div>
  </div>
  <div class="trophy">${TROPHY.map((t, i) => `<article class="rv" style="--c:${t[1]};--d:${i * 0.08}s"><i><svg viewBox="0 0 64 64"><path d="M20 10h24v14a12 12 0 0 1-24 0zM20 14h-8v4a8 8 0 0 0 8 8M44 14h8v4a8 8 0 0 1-8 8M32 36v10M22 54h20M26 46h12v8H26z" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></i><b>${t[0]}</b></article>`).join("")}</div>
</section>`;
  return "";
}

// ---------- 作品页 ----------
function work(w, i) {
  const next = WORKS[(i + 1) % WORKS.length];
  return head(`${w.title} · ${w.en}`, `${w.tagline}。${w.genre}，Windows 版下载。`, "../", w, [w]) + `
<main id="top" class="wp">
<section class="whero">
  <div class="whero-in">
    <a class="back ld" href="../index.html#works" data-accent="#f4c452" data-cursor="返回">←</a>
    <p class="kicker ld">${no(i)} / ${no(WORKS.length - 1)}<i></i>${w.genre}</p>
    <h1 class="mega split${[...w.title].length > 4 ? " sm" : ""}">${w.title}</h1>
    <p class="mega-en ld">${w.en}</p>
    <p class="tagline ld">${w.tagline}</p>
    <div class="cta ld">${dlBtn(w)}<a class="btn line mag" href="${GH}${w.repo}" target="_blank" rel="noopener" data-cursor="源码"><span>源码</span><em>↗</em></a></div>
  </div>
  ${frame("../", w, w.title + " 游戏画面")}
  <dl class="meta ld"><div><dt>版本</dt><dd>${w.version}</dd></div><div><dt>日期</dt><dd>${w.date}</dd></div><div><dt>技术</dt><dd>${w.engine}</dd></div><div><dt>体积</dt><dd>${w.size}</dd></div></dl>
</section>

<section class="sec nums">
  <div class="stats">${w.stats.map(s => `<div class="rv"><b><span data-count="${s[0]}">0</span>${s[1]}</b><span>${s[2]}</span></div>`).join("")}</div>
</section>

${special(w)}

<section class="sec">
  <div class="feat">
    ${w.features.map((f, k) => `<article class="spot rv" style="--d:${k * 0.07}s"><span>${no(k)}</span><b>${f[0]}</b><p>${f[1]}</p></article>`).join("\n    ")}
  </div>
</section>

<section class="sec think">
  <header class="sec-h rv"><h2>开发思路</h2></header>
  <div class="think-body">
    ${w.thinking.map((t, k) => `<article class="chap" style="--i:${k}">
      <header><span class="chap-n">${no(k)}</span><h3>${t[0]}</h3></header>
      <blockquote>${t[1]}</blockquote>
      <p>${t[2]}</p>
    </article>`).join("\n    ")}
  </div>
</section>

${w.shots.length > 1 ? `<section class="sec gal">
  <div class="gal-track" data-drag data-cursor="拖动">
    ${w.shots.map(s => `<figure class="rv"><img src="../assets/shots/${s[0]}" alt="${esc(w.title)} · ${esc(s[1])}" loading="lazy" draggable="false"><figcaption>${s[1]}</figcaption></figure>`).join("\n    ")}
  </div>
</section>` : ""}

<section class="sec play">
  <div class="keys rv">${w.controls.map(c => `<div><kbd>${c[0]}</kbd><span>${c[1]}</span></div>`).join("")}</div>
  <div class="get rv">${dlBtn(w)}<p class="req">${w.req} · 解压即玩</p></div>
</section>

<a class="next t-${next.id}" href="${next.id}.html" data-accent="${next.color}" data-cursor="下一部" style="--c:${next.color}">
  <img src="../assets/shots/${next.hero}" alt="" loading="lazy">
  <span>下一部</span>
  <strong>${next.title}<em>${next.en}</em></strong>
</a>
</main>
<div class="lb" aria-hidden="true"><button type="button" class="lb-x" aria-label="关闭">×</button><button type="button" class="lb-p" aria-label="上一张">←</button><img alt=""><button type="button" class="lb-n" aria-label="下一张">→</button><p></p></div>
` + foot("../");
}

mkdirSync("works", { recursive: true });
writeFileSync("index.html", home());
WORKS.forEach((w, i) => writeFileSync(`works/${w.id}.html`, work(w, i)));
console.log("built index.html +", WORKS.length, "work pages");
