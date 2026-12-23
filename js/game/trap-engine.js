// =========================================================
// NOCLAUDE.NET — Zero-Spoiler Omnidirectional Trap Engine
// Logical resolution: 960x540 (Retina DPR scaled).
// Every room looks 100% calm, clean, and trustworthy at start.
// Traps attack from EVERY direction — bottom, top, left, right,
// landing edges, takeoff edges, and even fake victory doorways!
// 100% deterministic, 100% mathematically beatable, zero spoilers.
// =========================================================

import { chipSfx } from "../pixel/audio.js?v=20261223f";

export const LOGICAL_W = 960;
export const LOGICAL_H = 540;

const STAGE_BG_FILES = [
  "./assets/bg-stage-1.jpg",
  "./assets/bg-stage-2.jpg",
  null,
  "./assets/bg-stage-4.jpg",
  "./assets/bg-stage-5.jpg"
];
// Exact [topCropRatio, bottomCropRatio] per illustration so ceiling cornice kisses y=60 & baseboard kisses y=444!
const STAGE_BG_BOUNDS = [
  [0.08, 0.765],
  [0.048, 0.785],
  [0, 0.8],
  [0.035, 0.87],
  [0.04, 0.845]
];
const STAGE_BG_IMAGES = STAGE_BG_FILES.map((src) => {
  if (!src || typeof Image === "undefined") return null;
  const img = new Image();
  img.src = src;
  return img;
});

const TILE = 48;
const COLS = 20;
const ROWS = 11;
const Y0 = 12;

const RUN_SPEED = 285;
const GRAV = 1620;
const JUMP_VY = -610;
export const MAX_STRIKES = 3;

// Strictly persona-scoped real-world Claude ban / flag reasons.
// Random selection happens ONLY within the current stage's own persona pool!
const STAGE_BAN_REASONS = [
  // Stage 1: AI Researcher (Distillation / Pretraining / Corpus / v2.1.88 Anti-Distillation)
  [
    ["疑似模型蒸馏（Model Distillation）", "Suspected model distillation"],
    ["禁止使用本模型从事大模型预训练研究", "LLM pretraining research isn't allowed (for you)"],
    ["触发 Anti-Distillation：响应已注入虚假诱饵工具定义", "Anti-Distillation fired: bogus decoy tools injected"],
    ["为保护 AI 安全，账号已静默降级至低配模型", "Silently downgraded to a lite model for AI Safety"],
    ["检测到批量数据采集与合成语料调用特征", "Bulk data / synthetic corpus pattern flagged"],
    ["触发未公开的「可疑研究信号」（风控评分留存 7 年）", "Undisclosed research flag (risk score kept 7 yrs)"]
  ],
  // Stage 2: Math Scholar (Cryptanalysis / Number Theory / 0 Exemptions)
  [
    ["纯数论 / 密码分析触发高危安全拦截", "Pure number theory / cryptanalysis tripped safety filter"],
    ["已认证学者豁免名额：0", "Verified scholar exemptions granted: 0"],
    ["禁止使用本模型进行质因数分解与底层密码学推导", "Factoring & cryptanalysis research blocked"],
    ["学术 .edu 账号未获白名单豁免，已触发自动审查", "Verified .edu account not exempt; auto-review triggered"],
    ["自动审查异常（具体拦截条款不予公开）", "Automated review triggered (policy clause classified)"]
  ],
  // Stage 3: Developer (5H Quota / OAuth / Parallel Agents / Proxy / v2.1.88 Telemetry)
  [
    ["5 小时额度用量突增（触发单独人工核查）", "5-hour quota spike flagged for manual review"],
    ["检测到第三方客户端接入个人 OAuth Token", "Third-party OAuth harness detected"],
    ["检测到多并发 Agent / 高频自动化脚本调用特征", "Parallel agents / scripted workflow flagged"],
    ["检测到 VPN / 机房 IP / TUN 代理链路异常", "VPN / datacenter IP / proxy routing flagged"],
    ["客户端遥测上报仓库哈希 (rh) 与非官方终端特征", "Client telemetry flagged repo hash (rh) & custom harness"],
    ["虽已关闭训练开关，但风控标记后对话仍留存 2 年", "Opted out of training, still kept 2 yrs after flag"]
  ],
  // Stage 4: 2C $200 Subscriber (VPN / Billing / Wi-Fi / Fingerprint)
  [
    ["后台开启隐私 VPN / iCloud 专用代理", "Background VPN / iCloud Private Relay detected"],
    ["信用卡发卡地区与登录 IP 不一致（虚拟卡风控）", "Card country doesn't match login IP (virtual card flag)"],
    ["跨地点切换咖啡馆 Wi-Fi（疑似账号共享）", "Switched coffee-shop Wi-Fi (flagged as account sharing)"],
    ["设备与浏览器指纹关联异常", "Browser & device fingerprint anomaly"],
    ["扣款 $200 后触发自动防欺诈审查（不予退款）", "Auto-fraud flag right after $200 charge (non-refundable)"]
  ],
  // Stage 5: 2B Enterprise (Overseas Entity / Unsupported Region / R&D / AUP)
  [
    ["限制扩大：中资控股海外实体（含美国 / 新加坡注册）", "Restriction expanded to Chinese-owned US/SG entities"],
    ["检测到不受支持地区访问（Unsupported Region）", "Unsupported region access detected"],
    ["企业研发与内部预训练调用触发合规红线拦截", "Enterprise R&D & pretraining blocked by Usage Policy"],
    ["周五 23:58 单方面更新使用政策，企业号权限已作废", "Usage Policy updated Fri 11:58 PM · Enterprise org revoked"],
    ["高频企业生产流量触发自动防滥用封禁", "Production API volume tripped automated abuse filter"]
  ]
];

export const STAGE_CONFIGS = [
  {
    id: 1,
    slug: "researcher",
    banScreen: "restricted",
    zh: {
      barTitle: "新对话  ·  AI 模型研究",
      clearNote: "躲过上下与门边暗坑 · 踩坑 {d} 次 · 仍因「可疑信号」永久撤销权限"
    },
    en: {
      barTitle: "New Chat  ·  LLM Research",
      clearNote: "Dodged every trap · {d} falls · Access permanently revoked anyway"
    }
  },
  {
    id: 2,
    slug: "math",
    banScreen: "disabled",
    zh: {
      barTitle: "学术通道  ·  .edu 学者账号",
      clearNote: "追上两度后撤的 .edu 学者通道 · 踩坑 {d} 次 · 豁免名额：0，账号已停用"
    },
    en: {
      barTitle: "Academic Access  ·  .edu Account",
      clearNote: "Caught the retreating .edu door · {d} falls · 0 exemptions, disabled"
    }
  },
  {
    id: 3,
    slug: "developer",
    banScreen: "gform",
    zh: {
      barTitle: "额度监控  ·  5 小时窗口（专用家宽）",
      clearNote: "闯过塌陷 5H 桥与天降核查 · 踩坑 {d} 次 · 唯一出路是填申诉表"
    },
    en: {
      barTitle: "Usage  ·  5-Hour Window (Home IP)",
      clearNote: "Survived the crumbling 5H bridge · {d} falls · Enjoy the appeal form"
    }
  },
  {
    id: 4,
    slug: "b2c",
    banScreen: "fin",
    zh: {
      barTitle: "自助支持  ·  $200 退款中心",
      clearNote: "追完逃跑的退款键只剩「拒绝退款」 · 踩坑 {d} 次 · AI 客服已关闭工单"
    },
    en: {
      barTitle: "Support  ·  $200 Refund Desk",
      clearNote: "Chased Refund into 'No Refund' · {d} falls · Support bot closed your ticket"
    }
  },
  {
    id: 5,
    slug: "b2b",
    banScreen: "restricted",
    zh: {
      barTitle: "企业版  ·  研发与生产接入",
      clearNote: "只想正常研发与上线调用 · 踩坑 {d} 次 · 两年 Partner 企业号仍被清空"
    },
    en: {
      barTitle: "Enterprise  ·  R&D & Production",
      clearNote: "Just wanted to run prod · {d} falls · 2-year Partner org wiped anyway"
    }
  }
];

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function makeGrid() {
  const g = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  for (let c = 0; c < COLS; c++) g[0][c] = 1;
  for (let r = 0; r < ROWS; r++) {
    g[r][0] = 1;
    g[r][COLS - 1] = 1;
  }
  return g;
}

function fillFloor(g, c1, c2, r1 = 9, r2 = 10) {
  for (let r = r1; r <= r2; r++) {
    for (let c = c1; c <= c2; c++) g[r][c] = 1;
  }
}

export function createClaudeTrapStage(stageId = 1, lang = "zh", burnedDollars = 0) {
  const idx = Math.max(0, Math.min(4, stageId - 1));
  const cfg = STAGE_CONFIGS[idx];
  const isZh = lang === "zh";

  let deaths = 0;
  let strikes = 0;
  let elapsed = 0;
  let suspended = false;
  let cleared = false;

  let grid = makeGrid();
  let player = null;
  let door = null;
  let fakeDoor = null;
  // Spikes: { col, row, dir: 'up'|'left'|'right', prog, active, label }
  let spikes = [];
  // Horizontal projectiles from walls/doors
  let darts = [];
  // Seamless falling/retracting ceiling slabs! Look 100% like normal ceiling until triggered!
  // { x, y, startY, w, h, vy, state: 'idle'|'fall'|'hold'|'rise'|'gone', holdT, maxY, retract, lethal, tag }
  let slabs = [];
  // Moving spiked walls (left wall pursuing / slamming right!)
  // { x, vx, targetX, active, spiked }
  let movingWall = null;
  let crumbleMap = new Map();
  let kaizoBlocks = [];
  // Tempting boost pickups that silently downgrade your model "for AI Safety" (nerfed speed + stunted jump + low-res sprite)!
  let decoys = [];
  let downgradeTimer = 0;
  const DOWNGRADE_DUR = 4.6;
  let particles = [];
  let dust = [];
  let shockwaves = [];
  let trail = [];
  let flags = {};
  let deadTimer = 0;
  let hitstop = 0;
  let clearTimer = 0;
  let resetCardSeq = null; // { phase: 1|2, t: number, payload: object }
  let shake = 0;
  let shakeMax = 0.16;
  let toast = "";
  let toastTimer = 0;
  let toastAge = 0;
  let toastTone = "dark"; // dark | green | red
  let blinkTimer = 2.2;
  let stepDustTimer = 0;
  let lastDeathReason = "";
  let lastReasonIdx = -1;

  function pickRandomReason() {
    const pool = STAGE_BAN_REASONS[idx] || STAGE_BAN_REASONS[0];
    let i = Math.floor(Math.random() * pool.length);
    if (i === lastReasonIdx) i = (i + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
    lastReasonIdx = i;
    return pool[i];
  }

  function showToast(zh, en, dur = 2.4, tone = "dark") {
    toast = isZh ? zh : en;
    toastTimer = dur;
    toastAge = 0;
    toastTone = tone;
  }

  function addShake(amount) {
    shake = Math.max(shake, amount);
    shakeMax = Math.max(amount, 0.08);
  }

  function spawnDust(x, y, count = 4, dirX = 0) {
    for (let i = 0; i < count; i++) {
      dust.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 3,
        vx: dirX * (25 + Math.random() * 40) + (Math.random() - 0.5) * 45,
        vy: -(16 + Math.random() * 44),
        r: 2 + Math.random() * 3.5,
        life: 0.22 + Math.random() * 0.22,
        maxLife: 0.44
      });
    }
  }

  function spawnShockwave(x, y, maxR = 46, color = "#c85028") {
    shockwaves.push({ x, y, r: 6, maxR, life: 0.26, maxLife: 0.26, color });
  }

  function showRandomFlagToast(dur = 2.0, tone = "dark") {
    const [zh, en] = pickRandomReason();
    showToast(zh, en, dur, tone);
  }

  function spawnShards(x, y, count, color = "#1e1c1a") {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 70 + Math.random() * 230;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 110,
        size: 4 + Math.random() * 5,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 12,
        life: 0.28 + Math.random() * 0.25,
        maxLife: 0.52,
        color
      });
    }
  }

  function resetStage(keepToast = false) {
    grid = makeGrid();
    spikes = [];
    darts = [];
    slabs = [];
    movingWall = null;
    crumbleMap = new Map();
    kaizoBlocks = [];
    decoys = [];
    dust = [];
    shockwaves = [];
    trail = [];
    downgradeTimer = 0;
    fakeDoor = null;
    flags = {};
    deadTimer = 0;
    hitstop = 0;
    clearTimer = 0;
    resetCardSeq = null;
    if (!keepToast) {
      toast = "";
      toastTimer = 0;
      toastAge = 0;
      toastTone = "dark";
    }

    player = {
      x: 1.8 * TILE + 12,
      y: 8 * TILE + Y0 + 15,
      w: 24,
      h: 33,
      vx: 0,
      vy: 0,
      onGround: false,
      wasOnGround: true,
      coyote: 0,
      jumpBuf: 0,
      facing: 1,
      anim: 0,
      alive: true,
      squash: 0,
      landSquash: 0,
      shocked: 0
    };

    if (idx === 0) {
      // =====================================================
      // STAGE 01: ZERO-SPOILER FLAT CORRIDOR
      // Bottom (pit + moving red line) + Top (seamless ceiling
      // slam on col 13) + Final Door-Edge drop (col 16) + Right Wall edge spike!
      // =====================================================
      fillFloor(grid, 1, 18);
      door = {
        x: 17.75 * TILE,
        y: 7.75 * TILE + Y0,
        baseY: 7.75 * TILE + Y0,
        tx: 17.75 * TILE,
        vy: 0,
        w: 44,
        h: 60,
        label: isZh ? "发送" : "Send",
        icon: "up",
        legs: false,
        mirrorJump: false
      };
      // Seamless ceiling slab hidden inside top header at col 15!
      slabs.push({
        x: 15 * TILE,
        y: Y0,
        startY: Y0,
        w: TILE,
        h: TILE,
        vy: 0,
        state: "idle",
        holdT: 0,
        maxY: 8 * TILE + Y0,
        retract: false,
        disappearOnLand: true,
        lethal: true,
        tag: "403"
      });
      // Right-wall edge spike high above door if player overshoots wildly into the upper corner!
      spikes.push({ col: 18, row: 5, dir: "left", prog: 0, active: false, label: "" });
      // Tempting "+Full Opus" boost pickup above start runway -> silently downgrades your model for "AI Safety"!
      decoys.push(
        {
          x: 3.0 * TILE,
          y: 6.7 * TILE + Y0,
          w: 84,
          h: 22,
          label: isZh ? "+Opus 满血" : "+Full Opus",
          toastZh: "理由：保护 AI 安全 — 已静默降级为低配模型（移速与跳跃大幅缩水）",
          toastEn: "For AI Safety: silently downgraded to a lite model (speed & jump nerfed)",
          taken: false
        },
        {
          kind: "reset_card",
          x: 7.0 * TILE,
          y: 6.65 * TILE + Y0,
          w: 118,
          h: 24,
          label: isZh ? "赠 · Reset Card" : "Free Reset Card",
          taken: false
        }
      );
    } else if (idx === 1) {
      // =====================================================
      // STAGE 02: SCHOLAR .EDU — MOVING GOALPOSTS!
      // Clean flat corridor, ONE inviting .EDU Scholar door at col 8.5,
      // ZERO traps in front of it.
      // 1) Reach col 7.1 -> door slides back to col 14.2, pit opens where it stood (cols 8..9)!
      // 2) Reach col 12.8 -> door slides back to col 17.5, "0" spike pops up at col 14!
      // 3) Reach col 15.0 -> ceiling slab drops on col 16, pauses 0.34s, retracts -> enter .EDU door!
      // =====================================================
      fillFloor(grid, 1, 18);
      door = {
        x: 8.5 * TILE,
        y: 7.75 * TILE + Y0,
        baseY: 7.75 * TILE + Y0,
        tx: 8.5 * TILE,
        vy: 0,
        w: 58,
        h: 60,
        label: isZh ? "学者通道" : "Scholar",
        icon: ".EDU",
        legs: false,
        mirrorJump: false
      };
      spikes.push({ col: 14, row: 8, dir: "up", prog: 0, active: false, label: "0" });
      slabs.push({
        x: 16 * TILE,
        y: Y0,
        startY: Y0,
        w: TILE,
        h: TILE,
        vy: 0,
        state: "idle",
        holdT: 0,
        maxY: 8 * TILE + Y0,
        retract: true,
        disappearOnLand: false,
        lethal: true,
        tag: "0"
      });
    } else if (idx === 2) {
      // =====================================================
      // STAGE 03: 5-HOUR QUOTA BRIDGE — BOTTOM + TOP + RIGHT + EDGE!
      // - Bridge tiles cols 5..15 crumble 0.38s after step
      // - Two SEAMLESS ceiling blocks (col 8 & col 12) drop out of solid header!
      // - Right wall fires a horizontal spike missile at face height!
      // - Landing EDGE tile (col 16) vanishes the moment you approach!
      // =====================================================
      fillFloor(grid, 1, 4);
      fillFloor(grid, 16, 18);
      for (let c = 5; c <= 15; c++) grid[9][c] = 1;
      door = {
        x: 17.75 * TILE,
        y: 7.75 * TILE + Y0,
        baseY: 7.75 * TILE + Y0,
        tx: 17.75 * TILE,
        vy: 0,
        w: 44,
        h: 60,
        label: isZh ? "继续" : "Next",
        icon: "door",
        legs: false,
        mirrorJump: false
      };
      slabs.push(
        {
          x: 8 * TILE,
          y: Y0,
          startY: Y0,
          w: TILE,
          h: TILE,
          vy: 0,
          state: "idle",
          holdT: 0,
          maxY: LOGICAL_H + 80,
          retract: false,
          disappearOnLand: false,
          lethal: true,
          tag: "5H"
        },
        {
          x: 12 * TILE,
          y: Y0,
          startY: Y0,
          w: TILE,
          h: TILE,
          vy: 0,
          state: "idle",
          holdT: 0,
          maxY: LOGICAL_H + 80,
          retract: false,
          disappearOnLand: false,
          lethal: true,
          tag: "IP"
        }
      );
      // Tempting "+5H Quota" boost right before the collapsing bridge -> silently downgrades your model for "AI Safety"!
      decoys.push(
        {
          x: 3.0 * TILE,
          y: 6.7 * TILE + Y0,
          w: 82,
          h: 22,
          label: isZh ? "+5H 额度" : "+5H Quota",
          toastZh: "理由：保护 AI 安全 — 模型已静默降级（响应变慢、跳跃削弱）",
          toastEn: "For AI Safety: model silently downgraded (sluggish speed & weak jump)",
          taken: false
        },
        {
          kind: "reset_card",
          x: 5.7 * TILE,
          y: 6.45 * TILE + Y0,
          w: 118,
          h: 24,
          label: isZh ? "赠 · Reset Card" : "Free Reset Card",
          taken: false
        }
      );
    } else if (idx === 3) {
      // =====================================================
      // STAGE 04: $200 REFUND — FLEEING + JUMPING DOOR + LEFT EDGE PIT!
      // - Center Refund door sprouts stick legs & sprints right; drops cols 9..10!
      // - Fires Fin-Bot chat dart from right!
      // - Near the right door, if you jump it JUMPS WITH YOU to dodge you!
      // - Walk close on the ground -> teleports to LEFT EDGE (col 1.2) as "拒绝退款" ("No Refund")!
      // - On return trip: floor spike col 5 + LEFT EDGE col 2 drops right before door!
      // =====================================================
      fillFloor(grid, 1, 18);
      door = {
        x: 10 * TILE,
        y: 7.75 * TILE + Y0,
        baseY: 7.75 * TILE + Y0,
        tx: 10 * TILE,
        vy: 0,
        w: 58,
        h: 60,
        label: isZh ? "退 $200" : "Refund",
        icon: "door",
        legs: false,
        mirrorJump: false
      };
      spikes.push({ col: 5, row: 8, dir: "up", prog: 0, active: false, label: "TOS" });
      decoys.push({
        kind: "reset_card",
        x: 6.2 * TILE,
        y: 6.65 * TILE + Y0,
        w: 118,
        h: 24,
        label: isZh ? "赠 · Reset Card" : "Free Reset Card",
        taken: false
      });
    } else {
      // =====================================================
      // STAGE 05: 2-YEAR PARTNER — LEFT PURSUING WALL + BOTTOM SPIKES
      //           + FRI 23:58 CHASM + FAKE-VICTORY CEILING CRUSHER!!
      // - Left wall turns spiked & steadily creeps right ("红线正在追上你")!
      // - Sequential CN / SG / US red-line floor spikes!
      // - FRI 23:58 drops cols 12..14 & slides out fallback API rescue plank!
      // - At col 15.2: flashes FAKE GREEN "✓ 续约成功!" while a lethal ceiling
      //   crusher SLAMS onto the doorway (cols 16..17), pauses 0.35s, then retracts!
      // =====================================================
      fillFloor(grid, 1, 18);
      door = {
        x: 17.6 * TILE,
        y: 7.75 * TILE + Y0,
        baseY: 7.75 * TILE + Y0,
        tx: 17.6 * TILE,
        vy: 0,
        w: 56,
        h: 60,
        label: isZh ? "正常使用" : "Use API",
        icon: "door",
        legs: false,
        mirrorJump: false
      };
      movingWall = { x: TILE, vx: 0, targetX: 14.2 * TILE, active: false, spiked: false };
      spikes.push(
        { col: 4, row: 8, dir: "up", prog: 0, active: false, label: isZh ? "地区" : "REGION" },
        { col: 9, row: 8, dir: "up", prog: 0, active: false, label: isZh ? "研发" : "R&D" }
      );
      // Fake-victory doorway crusher! Looks like solid ceiling until it slams onto cols 16..17!
      slabs.push({
        x: 16 * TILE,
        y: Y0,
        startY: Y0,
        w: TILE * 2,
        h: TILE,
        vy: 0,
        state: "idle",
        holdT: 0,
        maxY: 8 * TILE + Y0,
        retract: true,
        disappearOnLand: false,
        lethal: true,
        tag: "403 AUP"
      });
    }
  }

  function dropTiles(cols, r1 = 9, r2 = 10) {
    for (const c of cols) {
      for (let r = r1; r <= r2; r++) {
        if (grid[r][c] === 1) {
          grid[r][c] = 0;
          spawnShards(c * TILE + TILE / 2, r * TILE + Y0 + 12, 5, "#262320");
        }
      }
    }
  }

  function killPlayer() {
    if (!player.alive || suspended) return;
    player.alive = false;
    const [zhMsg, enMsg] = pickRandomReason();
    deaths += 1;
    strikes += 1;
    lastDeathReason = isZh ? zhMsg : enMsg;
    hitstop = 0.045;
    deadTimer = strikes >= MAX_STRIKES ? 0.55 : 0.34;
    addShake(0.18);
    chipSfx.hurt();
    spawnShockwave(player.x + player.w / 2, player.y + player.h / 2, 54, "#c85028");
    spawnShards(player.x + player.w / 2, player.y + player.h / 2, 16, "#181716");
    spawnShards(player.x + player.w / 2, player.y + player.h / 2, 8, "#c85028");
    if (strikes >= MAX_STRIKES) {
      showToast(`风控 3/3：${zhMsg}`, `FLAG 3/3: ${enMsg}`, 3.0, "red");
    } else {
      showToast(`风控警告 ${strikes}/${MAX_STRIKES}：${zhMsg}`, `Flag ${strikes}/${MAX_STRIKES}: ${enMsg}`, 2.5, "dark");
    }
  }

  function isSolid(col, row) {
    if (col < 0 || col >= COLS) return true;
    if (row < 0) return true;
    if (row >= ROWS) return false;
    return grid[row][col] === 1;
  }

  function triggerStageTraps(dt, callbacks) {
    const px = player.x + player.w / 2;
    const py = player.y + player.h / 2;

    if (idx === 0) {
      // 1A (BOTTOM): Silent floor splits open at cols 5..6
      if (!flags.pit1 && px > 4.2 * TILE) {
        flags.pit1 = true;
        player.shocked = 0.4;
        dropTiles([5, 6]);
        shake = 0.09;
        chipSfx.crumble();
      }
      // 1B (MOVING RED LINE): Opens 10..11, then slides right to 11..12!
      if (!flags.pit2 && px > 8.6 * TILE) {
        flags.pit2 = true;
        flags.pit2t = 0;
        dropTiles([10, 11]);
        chipSfx.crumble();
      }
      if (flags.pit2 && !flags.pit2Slide) {
        flags.pit2t += dt;
        if (flags.pit2t > 0.13 && px > 9.1 * TILE) {
          flags.pit2Slide = true;
          player.shocked = 0.45;
          grid[9][10] = 1;
          grid[10][10] = 1;
          dropTiles([12]);
          shake = 0.11;
          chipSfx.bossHit();
          showToast(
            "安全红线已自动右移一格（自家内部模型豁免）",
            "Safety red line shifted right (internal models exempt)",
            2.1
          );
        }
      }
      // 1C (TOP): Seamless ceiling slab at col 15 drops once you approach col 13.7!
      if (!flags.ceilDrop && px > 13.7 * TILE) {
        flags.ceilDrop = true;
        slabs[0].state = "fall";
        chipSfx.crumble();
      }
      // 1D (FINAL DOOR-EDGE DROP!): Tile col 16 right before Send door vanishes!
      if (!flags.finalDrop && px > 15.5 * TILE) {
        flags.finalDrop = true;
        player.shocked = 0.45;
        dropTiles([16]);
        spikes[0].active = true; // Right-wall edge spike behind/above door!
        shake = 0.1;
        chipSfx.bossHit();
        showToast(
          "检测到预训练研究关键词：发送前自动拦截",
          "Pretraining keyword detected: blocked right before Send",
          2.1
        );
      }
    } else if (idx === 1) {
      // 2A: Zero traps before col 8.5! Walk up to Scholar (.EDU) door ->
      // door slides backward to col 14.2 and drops a pit right where it stood (cols 8..9)!
      if (!flags.retreat1 && px > 7.1 * TILE) {
        flags.retreat1 = true;
        door.tx = 14.2 * TILE;
        player.shocked = 0.5;
        dropTiles([8, 9]);
        shake = 0.11;
        chipSfx.bossHit();
        showToast(
          "学者通道门槛已更新：请再往前走几步",
          "Scholar requirements updated — just a few steps further",
          2.1
        );
      }
      // 2B: Jump the pit and approach col 14.2 ->
      // door slides backward AGAIN to col 17.5 and pops a "0" spike right where it stood (col 14)!
      if (flags.retreat1 && !flags.retreat2 && px > 12.8 * TILE) {
        flags.retreat2 = true;
        door.tx = 17.5 * TILE;
        player.shocked = 0.5;
        spikes[0].active = true;
        shake = 0.1;
        chipSfx.bossHit();
        showToast(
          "已认证数学学者豁免名额：0（数论研究照样拦截）",
          "Verified scholar exemptions granted: 0 (number theory blocked)",
          2.2
        );
      }
      // 2C: Hop the "0" spike and approach the cornered door ->
      // seamless ceiling slab drops onto col 16, pauses 0.34s, then retracts!
      if (flags.retreat2 && !flags.ceilDrop && px > 15.0 * TILE) {
        flags.ceilDrop = true;
        slabs[0].state = "fall";
        chipSfx.crumble();
        showToast(
          "纯数论推导触发自动审查，请先躲过合规铁砧",
          "Pure math tripped auto-review — watch out overhead",
          2.1
        );
      }
    } else if (idx === 2) {
      // 3A (BOTTOM): Collapsing 5H usage bridge
      if (player.onGround && py > 7.5 * TILE) {
        const c = Math.floor(px / TILE);
        if (c >= 5 && c <= 15 && grid[9][c] === 1) {
          const key = `${c},9`;
          if (!crumbleMap.has(key)) {
            crumbleMap.set(key, { col: c, row: 9, t: 0.55, maxT: 0.55 });
            chipSfx.blip();
          }
        }
      }
      // 3B (TOP): Two seamless header slabs plummet down!
      if (!flags.s0 && px > 6.2 * TILE) {
        flags.s0 = true;
        slabs[0].state = "fall";
        chipSfx.crumble();
      }
      if (!flags.s1 && px > 10.1 * TILE) {
        flags.s1 = true;
        slabs[1].state = "fall";
        chipSfx.crumble();
      }
      // 3C (RIGHT WALL MISSILE): Horizontal face-height spike shoots out of the right wall!
      if (!flags.rightDart && px > 11.6 * TILE) {
        flags.rightDart = true;
        player.shocked = 0.4;
        darts.push({
          x: 18.8 * TILE,
          y: 8 * TILE + Y0 + 18,
          vx: -360,
          w: 44,
          h: 18,
          text: "5H!"
        });
        chipSfx.bossHit();
        showToast(
          "5 小时额度用量突增，已派发单独人工核查",
          "5-hour quota spike detected — manual review incoming",
          2.0
        );
      }
      // 3D (PHANTOM LANDING EDGE!): Landing edge tile col 16 vanishes right as you cross col 14.5!
      if (!flags.edgeDrop && px > 14.5 * TILE) {
        flags.edgeDrop = true;
        dropTiles([16]);
        shake = 0.1;
        chipSfx.crumble();
        showToast(
          "专用家宽 IP 照样标红：跑满 5 小时疑似自动化",
          "Clean home IP still flagged: maxing your quota looks scripted",
          2.1
        );
      }
    } else if (idx === 3) {
      // 4A (RIGHT FLEE + BOTTOM PIT): Center Refund door sprouts stick legs & sprints right!
      if (!flags.flee1 && px > 8.2 * TILE) {
        flags.flee1 = true;
        player.shocked = 0.5;
        door.tx = 17.4 * TILE;
        door.legs = true;
        door.mirrorJump = true;
        dropTiles([9, 10]);
        shake = 0.1;
        chipSfx.bossHit();
        showToast(
          "自助退款按钮已贴心避让（违反条款不予退款）",
          "Self-serve Refund stepped away (non-refundable under ToS)",
          2.1
        );
      }
      // 4B (RIGHT DART): Fin-Bot fires auto-close bubble
      if (flags.flee1 && !flags.dart && px > 12.0 * TILE) {
        flags.dart = true;
        darts.push({
          x: door.x - 12,
          y: 8 * TILE + Y0 + 18,
          vx: -370,
          w: isZh ? 76 : 98,
          h: 22,
          text: isZh ? "最终决定" : "Final decision"
        });
        chipSfx.crumble();
      }
      // 4C (LEFT-EDGE TELEPORT): Reach right side -> door teleports to FAR LEFT EDGE (col 1.15)!
      if (flags.flee1 && !flags.flee2 && px > 15.6 * TILE) {
        flags.flee2 = true;
        player.shocked = 0.5;
        door.x = 1.15 * TILE;
        door.tx = 1.15 * TILE;
        door.y = door.baseY;
        door.vy = 0;
        door.legs = false;
        door.mirrorJump = false;
        door.label = isZh ? "拒绝退款" : "No Refund";
        grid[9][10] = 1;
        grid[10][10] = 1;
        shake = 0.12;
        chipSfx.bossHit();
        showToast(
          "退款入口已迁至最左侧，并已升级为「拒绝退款」",
          "Refund moved to the far left — now upgraded to 'No Refund'",
          2.3
        );
      }
      // 4D (RETURN SPIKE at col 5 on ground + LEFT EDGE FINAL TILE DROP at col 2!)
      if (flags.flee2 && !flags.retSpike && px < 6.4 * TILE && player.onGround) {
        flags.retSpike = true;
        spikes[0].active = true;
        chipSfx.crumble();
      }
      if (flags.flee2 && !flags.leftEdgeDrop && px < 3.4 * TILE) {
        flags.leftEdgeDrop = true;
        dropTiles([2]);
        shake = 0.1;
        chipSfx.bossHit();
        showToast(
          "AI 自动客服：此决定为最终决定，正在退出对话",
          "AI Support Bot: This decision is final — stepping away now",
          2.1
        );
      }
    } else if (idx === 4) {
      // 5A (LEFT PURSUING SPIKED WALL!): Take 2 steps right -> left wall chases you!
      if (!flags.chase && px > 3.1 * TILE) {
        flags.chase = true;
        movingWall.active = true;
        movingWall.spiked = true;
        movingWall.vx = 68;
        showToast(
          "合规红线已从大陆外扩至海外中资实体，正在追上你",
          "Policy red line expanded again — and it's gaining on you",
          2.2
        );
      }
      // 5B (BOTTOM RED-LINE SPIKES — natural 5-tile spacing for smooth full jumps!)
      if (!flags.s1 && px > 2.8 * TILE) {
        flags.s1 = true;
        spikes[0].active = true;
        chipSfx.crumble();
      }
      if (!flags.s2 && px > 7.6 * TILE) {
        flags.s2 = true;
        spikes[1].active = true;
        chipSfx.crumble();
      }
      // 5C (FRI 23:58 CHASM cols 12..14 + FALLBACK API PLANK at cols 13..14, row 8)
      if (!flags.flip && px > 10.9 * TILE) {
        flags.flip = true;
        player.shocked = 0.5;
        dropTiles([12, 13, 14]);
        grid[8][13] = 1;
        grid[8][14] = 1;
        shake = 0.14;
        chipSfx.bossHit();
        showToast(
          "周五 23:58 突发改条款：快切「备用 API」保线上！",
          "Fri 11:58 PM policy shift: hop onto FALLBACK API to save prod!",
          2.3
        );
      }
      // 5D (THE FAKE VICTORY DOORWAY CRUSHER!!):
      // Flashes cheerful GREEN "Good standing!" right as ceiling slams onto cols 16..17, then retracts!
      if (!flags.fakeWin && px > 15.1 * TILE) {
        flags.fakeWin = true;
        player.shocked = 0.65;
        slabs[0].state = "fall";
        // Stop pursuing wall so player has safe standing room on col 15 while slab retracts!
        if (movingWall) movingWall.vx = 0;
        chipSfx.checkpoint();
        showToast(
          "「您的 Partner 企业号状态正常！」——天降 403 AUP",
          "\"Your Partner org is in good standing!\" — incoming 403 AUP",
          2.3,
          "green"
        );
      }
    }
  }

  resetStage(false);

  return {
    id: cfg.id,
    slug: cfg.slug,
    controlsZh: "移动：A / D 或 方向键   ·   跳跃：空格 / W / 上（轻按小跳，长按大跳）   ·   踩坑 3 次触发 KYC 封号   ·   重开：R",
    controlsEn: "MOVE: A/D or ARROWS   ·   JUMP: SPACE / W / UP (tap = short hop)   ·   3 FALLS = KYC BAN   ·   RESTART: R",

    resumeWithNewAccount(newBurned) {
      burnedDollars = newBurned;
      strikes = 0;
      suspended = false;
      resetStage(false);
      showToast(
        `感谢捐赠 $200 支持「AI 安全」（累计已捐 $${newBurned}，不予退还）`,
        `Thanks for donating $200 to "AI Safety" ($${newBurned} burned, non-refundable)`,
        2.5
      );
    },

    update(dt, input, callbacks) {
      if (cleared || suspended) return;
      elapsed += dt;
      if (shake > 0) shake = Math.max(0, shake - dt);
      if (toastTimer > 0) {
        toastTimer = Math.max(0, toastTimer - dt);
        toastAge += dt;
      }
      if (hitstop > 0) {
        hitstop = Math.max(0, hitstop - dt);
        return;
      }
      if (downgradeTimer > 0) downgradeTimer = Math.max(0, downgradeTimer - dt);
      blinkTimer -= dt;
      if (blinkTimer < -0.11) blinkTimer = 2.2 + Math.random() * 2.0;

      for (const p of particles) {
        p.vy += 900 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        p.life -= dt;
      }
      particles = particles.filter((p) => p.life > 0);

      for (const d of dust) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.92;
        d.r += dt * 4.5;
        d.life -= dt;
      }
      dust = dust.filter((d) => d.life > 0);

      for (const sw of shockwaves) {
        sw.life -= dt;
        const p = 1 - Math.max(0, sw.life / sw.maxLife);
        sw.r = 6 + (sw.maxR - 6) * (1 - (1 - p) * (1 - p));
      }
      shockwaves = shockwaves.filter((sw) => sw.life > 0);

      for (const tr of trail) tr.life -= dt;
      trail = trail.filter((tr) => tr.life > 0);

      if (resetCardSeq) {
        resetCardSeq.t += dt;
        // Phase 1 (0 -> 1.05s): False-joy green "Claimed! Resetting quota..." progress bar
        // Phase 2 (1.05 -> 2.85s): Slam red anti-abuse card for 1.80s so player reads the exact punchline clearly!
        if (resetCardSeq.phase === 1 && resetCardSeq.t >= 1.05) {
          resetCardSeq.phase = 2;
          strikes = MAX_STRIKES;
          addShake(0.22);
          chipSfx.bossHit();
          spawnShockwave(player.x + player.w / 2, player.y + player.h / 2, 76, "#d9633c");
          spawnShards(player.x + player.w / 2, player.y + player.h / 2, 16, "#d9633c");
        }
        if (resetCardSeq.t >= 2.85) {
          const payload = resetCardSeq.payload;
          resetCardSeq = null;
          suspended = true;
          deaths += 1;
          const banCb = callbacks.onInstantBan || callbacks.onClear || callbacks.onKycTrap;
          if (banCb) banCb(payload);
        }
        return;
      }

      if (clearTimer > 0) {
        clearTimer -= dt;
        if (clearTimer <= 0) {
          cleared = true;
          const score = Math.max(500, Math.round(4000 - deaths * 150 - elapsed * 12));
          callbacks.onClear({
            score,
            banScreen: cfg.banScreen,
            deaths,
            note: (isZh ? cfg.zh.clearNote : cfg.en.clearNote).replace("{d}", String(deaths))
          });
        }
        return;
      }

      if (!player.alive) {
        deadTimer -= dt;
        if (deadTimer <= 0) {
          if (strikes >= MAX_STRIKES) {
            suspended = true;
            callbacks.onKycTrap({
              trigger: "three_strikes",
              banScreen: cfg.banScreen,
              deaths,
              reason: lastDeathReason
            });
          } else {
            resetStage(true);
          }
        }
        return;
      }

      // Smoothly move fleeing/retreating doors horizontally & mirror-jump vertically!
      if (fakeDoor && typeof fakeDoor.tx === "number" && Math.abs(fakeDoor.x - fakeDoor.tx) > 1) {
        fakeDoor.x += Math.sign(fakeDoor.tx - fakeDoor.x) * Math.min(Math.abs(fakeDoor.tx - fakeDoor.x), 760 * dt);
      }
      if (door) {
        if (Math.abs(door.x - door.tx) > 1) {
          door.x += Math.sign(door.tx - door.x) * Math.min(Math.abs(door.tx - door.x), 740 * dt);
        }
        if (door.y < door.baseY || door.vy < 0) {
          door.vy += GRAV * dt;
          door.y += door.vy * dt;
          if (door.y >= door.baseY) {
            door.y = door.baseY;
            door.vy = 0;
          }
        }
      }

      // Horizontal movement (sluggish & throttled when silently downgraded "for AI Safety"!)
      const downgraded = downgradeTimer > 0;
      const curRunSpeed = downgraded ? RUN_SPEED * 0.54 : RUN_SPEED;
      const curAccel = downgraded ? 1150 : 2900;
      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (moveDir !== 0) {
        player.facing = moveDir;
        player.vx += moveDir * curAccel * dt;
        if (Math.abs(player.vx) > curRunSpeed) player.vx = moveDir * curRunSpeed;
        player.anim += dt * (downgraded ? 9 : 15);
      } else {
        const dec = (downgraded ? 2200 : 3600) * dt;
        if (Math.abs(player.vx) <= dec) player.vx = 0;
        else player.vx -= Math.sign(player.vx) * dec;
      }

      if (player.onGround) player.coyote = 0.095;
      else player.coyote = Math.max(0, player.coyote - dt);

      const jumpPressed = input.jumpJust || input.upJust;
      const jumpHeld = input.jumpHeld || input.up;
      if (jumpPressed) player.jumpBuf = 0.1;
      else player.jumpBuf = Math.max(0, player.jumpBuf - dt);

      if (player.jumpBuf > 0 && player.coyote > 0) {
        player.vy = downgraded ? JUMP_VY * 0.76 : JUMP_VY;
        player.onGround = false;
        player.coyote = 0;
        player.jumpBuf = 0;
        player.squash = 0.16;
        chipSfx.jump();
        spawnDust(player.x + player.w / 2, player.y + player.h, 5, -player.facing);

        // Stage 4 DIABOLICAL TROLL: If you jump near the fleeing Refund door, the door JUMPS WITH YOU!!
        if (door && door.mirrorJump && player.x > 13.5 * TILE && door.y >= door.baseY - 2) {
          door.vy = -560;
          showToast(
            "退款按钮已同步起跳，就是不让你点到",
            "Refund button jumped with you — nice try",
            1.8
          );
        }
      }
      if (!jumpHeld && player.vy < -260) {
        player.vy *= 0.62;
      }

      player.vy = Math.min(920, player.vy + GRAV * dt);
      if (player.squash > 0) player.squash = Math.max(0, player.squash - dt);
      if (player.landSquash > 0) player.landSquash = Math.max(0, player.landSquash - dt);
      if (player.shocked > 0) player.shocked = Math.max(0, player.shocked - dt);
      if (player.onGround && Math.abs(player.vx) > 170) {
        stepDustTimer -= dt;
        if (stepDustTimer <= 0) {
          stepDustTimer = 0.14;
          spawnDust(player.x + player.w / 2 - player.facing * 6, player.y + player.h, 2, -player.facing);
        }
      }
      if (!player.onGround || downgradeTimer > 0) {
        if (trail.length === 0 || Math.hypot(player.x - trail[trail.length - 1].x, player.y - trail[trail.length - 1].y) > 10) {
          trail.push({ x: player.x, y: player.y, life: 0.14, maxLife: 0.14, inv: downgradeTimer > 0 });
        }
      }

      player.x += player.vx * dt;
      const topR = Math.floor((player.y - Y0 + 3) / TILE);
      const botR = Math.floor((player.y + player.h - Y0 - 3) / TILE);
      if (player.vx > 0) {
        const rc = Math.floor((player.x + player.w) / TILE);
        for (let r = topR; r <= botR; r++) {
          if (isSolid(rc, r)) {
            player.x = rc * TILE - player.w - 0.05;
            player.vx = 0;
            break;
          }
        }
      } else if (player.vx < 0) {
        const lc = Math.floor(player.x / TILE);
        for (let r = topR; r <= botR; r++) {
          if (isSolid(lc, r)) {
            player.x = (lc + 1) * TILE + 0.05;
            player.vx = 0;
            break;
          }
        }
      }

      const prevY = player.y;
      player.y += player.vy * dt;
      const leftC = Math.floor((player.x + 3) / TILE);
      const rightC = Math.floor((player.x + player.w - 3) / TILE);

      if (player.vy < 0) {
        for (const kb of kaizoBlocks) {
          if (kb.revealed) continue;
          const bx = kb.col * TILE;
          const by = kb.row * TILE + Y0;
          const hitX = player.x + player.w > bx + 3 && player.x < bx + TILE - 3;
          if (hitX && prevY >= by + TILE - 6 && player.y <= by + TILE) {
            kb.revealed = true;
            grid[kb.row][kb.col] = 1;
            player.y = by + TILE + 0.05;
            player.vy = 60;
            player.shocked = 0.45;
            shake = 0.1;
            chipSfx.bossHit();
            showRandomFlagToast(2.2);
          }
        }
      }

      const prevGround = player.onGround;
      player.onGround = false;
      if (player.vy > 0) {
        const br = Math.floor((player.y + player.h - Y0) / TILE);
        for (let c = leftC; c <= rightC; c++) {
          if (isSolid(c, br)) {
            player.y = br * TILE + Y0 - player.h - 0.05;
            if (!prevGround && player.vy > 220) {
              player.landSquash = 0.12;
              spawnDust(player.x + player.w / 2, player.y + player.h, 5, 0);
            }
            player.vy = 0;
            player.onGround = true;
            break;
          }
        }
      } else if (player.vy < 0) {
        const tr = Math.floor((player.y - Y0) / TILE);
        for (let c = leftC; c <= rightC; c++) {
          if (isSolid(c, tr)) {
            player.y = (tr + 1) * TILE + Y0 + 0.05;
            player.vy = 0;
            break;
          }
        }
      }

      // Trigger omnidirectional traps
      triggerStageTraps(dt, callbacks);
      if (suspended) return;

      // Check tempting boost pickups:
      // - Normal decoy -> Silent Model Downgrade "for AI Safety"
      // - Free Reset Card -> Happy chime for 0.58s, then INSTANT PERMANENT ACCOUNT BAN!
      for (const dc of decoys) {
        if (dc.taken) continue;
        if (
          player.x + player.w > dc.x &&
          player.x < dc.x + dc.w &&
          player.y + player.h > dc.y &&
          player.y < dc.y + dc.h
        ) {
          dc.taken = true;
          if (dc.kind === "reset_card") {
            player.vx = 0;
            player.vy = 0;
            player.shocked = 0.9;
            chipSfx.checkpoint();
            spawnShockwave(dc.x + dc.w / 2, dc.y + dc.h / 2, 54, "#d49a2a");
            spawnShards(dc.x + dc.w / 2, dc.y + dc.h / 2, 14, "#d49a2a");
            spawnShards(dc.x + dc.w / 2, dc.y + dc.h / 2, 6, "#2d8a5e");
            toastTimer = 0;
            resetCardSeq = {
              phase: 1,
              t: 0,
              payload: {
                bannedByTrap: true,
                reasonKind: "reset_card",
                banScreen: "disabled",
                deaths: deaths + 1,
                reasonBanner: isZh
                  ? "触发原因：领取了官方赠送的免费 Reset Card（系统判定为「滥用免费额度重置」）"
                  : 'Trigger: Claimed our own Free Reset Card (flagged as "quota reset abuse")',
                note: isZh
                  ? "领取官方赠送 Reset Card -> 触发「反滥用风控」 · 账号永久停用 · 退款 $0.00"
                  : "Claimed our Free Reset Card -> Tripped anti-abuse · Permanently disabled · $0.00 refunded"
              }
            };
            return;
          }
          downgradeTimer = DOWNGRADE_DUR;
          player.vx *= 0.45;
          player.shocked = 0.7;
          shake = 0.12;
          chipSfx.bossHit();
          spawnShards(dc.x + dc.w / 2, dc.y + dc.h / 2, 12, "#c85028");
          showToast(
            dc.toastZh || "理由：保护 AI 安全 — 模型已静默降级（移速与跳跃大幅缩水）",
            dc.toastEn || "Reason: AI Safety — model silently downgraded (speed & jump nerfed)",
            3.2,
            "red"
          );
        }
      }

      // Update Moving Left Spiked Wall (stays solid/lethal even after stopping in Stage 5!)
      if (movingWall && movingWall.active) {
        if (movingWall.vx > 0) {
          movingWall.x = Math.min(movingWall.targetX, movingWall.x + movingWall.vx * dt);
        }
        if (player.x < movingWall.x + 8) {
          killPlayer();
          return;
        }
      }

      // Update Crumbling Edge/Bridge Tiles
      for (const [key, item] of crumbleMap.entries()) {
        item.t -= dt;
        if (item.t <= 0) {
          grid[item.row][item.col] = 0;
          spawnShards(item.col * TILE + TILE / 2, item.row * TILE + Y0 + 18, 6, "#c85a32");
          crumbleMap.delete(key);
        }
      }

      // Update Seamless Falling / Retracting Ceiling Slabs (snappy 0.32s drop!)
      for (const s of slabs) {
        if (s.state === "fall") {
          s.vy = Math.min(1650, s.vy + 6200 * dt);
          s.y += s.vy * dt;
          if (s.y >= s.maxY) {
            s.y = s.maxY;
            s.vy = 0;
            addShake(0.16);
            chipSfx.hurt();
            spawnDust(s.x + s.w * 0.2, s.y + s.h, 4, -1);
            spawnDust(s.x + s.w * 0.8, s.y + s.h, 4, 1);
            spawnShockwave(s.x + s.w / 2, s.y + s.h, 42, "#1c1b18");
            if (s.disappearOnLand) {
              spawnShards(s.x + s.w / 2, s.y + s.h / 2, 10, "#24211e");
              s.state = "gone";
            } else if (s.retract) {
              s.state = "hold";
              s.holdT = 0.34;
            } else {
              s.state = "gone";
            }
          }
        } else if (s.state === "hold") {
          s.holdT -= dt;
          if (s.holdT <= 0) s.state = "rise";
        } else if (s.state === "rise") {
          s.y = Math.max(s.startY, s.y - 380 * dt);
          if (s.y <= s.startY) s.state = "done";
        }

        if (
          s.lethal &&
          (s.state === "fall" || s.state === "hold" || s.state === "rise") &&
          player.x + player.w > s.x + 6 &&
          player.x < s.x + s.w - 6 &&
          player.y + player.h > s.y + 6 &&
          player.y < s.y + s.h + 4
        ) {
          killPlayer();
          return;
        }
      }

      // Update Directional Spikes (up / left / right)
      for (const s of spikes) {
        if (s.active && s.prog < 1) s.prog = Math.min(1, s.prog + dt * 12);
        if (s.prog > 0.35) {
          let sx, sy, sw, sh;
          if (s.dir === "left") {
            // Protrudes leftward out of right wall!
            sw = 26 * s.prog;
            sh = 34;
            sx = (s.col + 1) * TILE - sw;
            sy = s.row * TILE + Y0 + 7;
          } else {
            sw = 30;
            sh = 30 * s.prog;
            sx = s.col * TILE + 9;
            sy = (s.row + 1) * TILE + Y0 - sh;
          }
          if (
            player.x + player.w > sx &&
            player.x < sx + sw &&
            player.y + player.h > sy &&
            player.y < sy + sh
          ) {
            killPlayer();
            return;
          }
        }
      }

      // Update Horizontal Projectiles
      for (const d of darts) {
        d.x += d.vx * dt;
        if (
          player.x + player.w > d.x + 4 &&
          player.x < d.x + d.w - 4 &&
          player.y + player.h > d.y + 3 &&
          player.y < d.y + d.h - 3
        ) {
          killPlayer();
          return;
        }
      }
      darts = darts.filter((d) => d.x > -120 && d.x < LOGICAL_W + 120);

      // Pitfall check
      if (player.y > LOGICAL_H + 18) {
        killPlayer();
        return;
      }

      // Reach REAL Exit Door!
      if (
        door &&
        Math.abs(door.x - door.tx) < 4 &&
        Math.abs(door.y - door.baseY) < 8 &&
        player.x + player.w > door.x + 6 &&
        player.x < door.x + door.w - 6 &&
        player.y + player.h > door.y + 6 &&
        player.y < door.y + door.h
      ) {
        clearTimer = 0.6;
        chipSfx.victory();
        spawnShards(door.x + door.w / 2, door.y + door.h / 2, 14, "#2b7a53");
        showToast(
          "恭喜通过全部暗坑！正在为您发放永久封禁...",
          "You survived every trap! Generating your permanent ban...",
          1.5,
          "green"
        );
      }
    },

    draw(ctx) {
      const shakePow = shake > 0 ? Math.pow(shake / Math.max(0.08, shakeMax), 1.4) : 0;
      const ox = shakePow > 0 ? Math.round(Math.sin(elapsed * 95) * 6.5 * shakePow) : 0;
      const oy = shakePow > 0 ? Math.round(Math.cos(elapsed * 118) * 4.5 * shakePow) : 0;
      const playLeft = TILE;
      const playRight = (COLS - 1) * TILE;
      const playTop = TILE + Y0;
      const playW = playRight - playLeft;
      const playH = LOGICAL_H - playTop;

      const clampLabelX = (cx, text, pad = 6) => {
        const half = ctx.measureText(text).width / 2;
        return Math.max(playLeft + half + pad, Math.min(playRight - half - pad, cx));
      };

      ctx.save();
      ctx.translate(ox, oy);

      // 1. Clean Flat Architectural Paper Backdrop (Zero AI gradients / zero graph-paper noise!)
      ctx.fillStyle = "#f4efe4";
      ctx.fillRect(-16, -16, LOGICAL_W + 32, LOGICAL_H + 32);

      // =====================================================
      // STRICT PLAYFIELD CLIP — Guarantees ZERO entity, slab,
      // dart, spike, particle, or floating label can EVER
      // bleed across the side pillars or top header bar!
      // =====================================================
      ctx.save();
      ctx.beginPath();
      ctx.rect(playLeft, playTop, playW, playH);
      ctx.clip();

      // =====================================================
      // BESPOKE EDITORIAL INK / RISOGRAPH ILLUSTRATED BACKDROP
      // Loads ./assets/bg-stage-{1..5}.jpg (1344x756 native 16:9),
      // cropped cleanly to y=0..82% (aspect 2.17) so the architectural
      // baseboard sits flush on top of the floor at y=444!
      // Falls back seamlessly to hand-inked architectural linework
      // while loading or in headless audit tests.
      // =====================================================
      const drawStageBackdrop = () => {
        const floorY = 9 * TILE + Y0; // 444
        const bgImg = STAGE_BG_IMAGES[idx];
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          ctx.save();
          const [topR, botR] = STAGE_BG_BOUNDS[idx] || [0, 0.8];
          const srcW = bgImg.naturalWidth;
          const srcY = Math.round(bgImg.naturalHeight * topR);
          const srcH = Math.round(bgImg.naturalHeight * (botR - topR));
          ctx.drawImage(bgImg, 0, srcY, srcW, srcH, playLeft, playTop, playW, floorY - playTop);
          // Light 6% warm parchment veil for clean foreground contrast
          ctx.fillStyle = "rgba(244, 239, 228, 0.06)";
          ctx.fillRect(playLeft, playTop, playW, floorY - playTop);
          // BRIGHT WARM PARCHMENT VOID below floorY (exact sky tone!) so opened pits cut through
          // the warm-espresso floor with unmistakable >9:1 contrast.
          const pitGrad = ctx.createLinearGradient(0, floorY, 0, LOGICAL_H);
          pitGrad.addColorStop(0, "#f2ece0");
          pitGrad.addColorStop(1, "#dfd6c4");
          ctx.fillStyle = pitGrad;
          ctx.fillRect(playLeft, floorY, playW, LOGICAL_H - floorY);
          ctx.restore();
          return;
        }

        // Clean fallback architectural scenery (Stage 3 mainframe hall & initial load frame)
        ctx.save();
        const pitGrad = ctx.createLinearGradient(0, floorY, 0, LOGICAL_H);
        pitGrad.addColorStop(0, "#f2ece0");
        pitGrad.addColorStop(1, "#dfd6c4");
        ctx.fillStyle = pitGrad;
        ctx.fillRect(playLeft, floorY, playW, LOGICAL_H - floorY);

        if (idx === 2) {
          // Hand-inked Dieter-Rams mainframe hall fallback for Stage 3
          // Clean ink pilasters & modular server bays matching the exact ink style of Stages 1,2,4,5!
          ctx.strokeStyle = "#4d473f";
          ctx.lineWidth = 1.4;
          // Top architectural ceiling cornice
          ctx.fillStyle = "#e8e0cf";
          ctx.fillRect(playLeft, playTop, playW, 24);
          ctx.beginPath();
          ctx.moveTo(playLeft, playTop + 24);
          ctx.lineTo(playRight, playTop + 24);
          ctx.moveTo(playLeft, playTop + 18);
          ctx.lineTo(playRight, playTop + 18);
          ctx.stroke();

          // Overhead conduit pipes
          ctx.strokeStyle = "#918879";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(playLeft, playTop + 34);
          ctx.lineTo(playRight, playTop + 34);
          ctx.moveTo(playLeft, playTop + 42);
          ctx.lineTo(playRight, playTop + 42);
          ctx.stroke();

          // Symmetrical architectural mainframe bays + vertical pilasters spanning [66..894] cleanly
          const bayXs = [68, 236, 404, 572, 740];
          for (let b = 0; b < bayXs.length; b++) {
            const bx = bayXs[b];
            const by = playTop + 58;
            const bw = 144;
            const bh = floorY - by - 22;

            // Fluted concrete pilaster between bays
            if (b > 0) {
              const px0 = bx - 24;
              ctx.fillStyle = "#ddd5c3";
              ctx.fillRect(px0, playTop + 24, 24, floorY - playTop - 46);
              ctx.strokeStyle = "#5a5349";
              ctx.lineWidth = 1.2;
              ctx.strokeRect(px0, playTop + 24, 24, floorY - playTop - 46);
            }

            // Mainframe cabinet frame
            ctx.fillStyle = "#e6decb";
            ctx.fillRect(bx, by, bw, bh);
            ctx.strokeStyle = "#5a5349";
            ctx.lineWidth = 1.3;
            ctx.strokeRect(bx, by, bw, bh);

            // Upper reel-to-reel / gauge panel
            ctx.fillStyle = "#efe8d8";
            ctx.fillRect(bx + 10, by + 12, bw - 20, 68);
            ctx.strokeRect(bx + 10, by + 12, bw - 20, 68);

            // Twin magnetic tape reels in clean ink
            for (const rcx of [bx + 42, bx + bw - 42]) {
              ctx.strokeStyle = "#5a5349";
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.arc(rcx, by + 46, 20, 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = "#d5cbb8";
              ctx.beginPath();
              ctx.arc(rcx, by + 46, 13, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = "#4d473f";
              ctx.beginPath();
              ctx.arc(rcx, by + 46, 3.5, 0, Math.PI * 2);
              ctx.fill();
              // Spinning spoke
              const spA = elapsed * (b % 2 === 0 ? 0.9 : -0.7) + b;
              ctx.beginPath();
              ctx.moveTo(rcx + Math.cos(spA) * 4, by + 46 + Math.sin(spA) * 4);
              ctx.lineTo(rcx + Math.cos(spA) * 18, by + 46 + Math.sin(spA) * 18);
              ctx.stroke();
            }

            // Control strip with blinking terracotta / sage lamps
            ctx.fillStyle = "#d8cfbc";
            ctx.fillRect(bx + 10, by + 90, bw - 20, 24);
            ctx.strokeRect(bx + 10, by + 90, bw - 20, 24);
            for (let k = 0; k < 6; k++) {
              const on = Math.sin(elapsed * 2.4 + b * 1.7 + k * 1.1) > 0.35;
              ctx.fillStyle = on ? (k === 5 ? "#c85028" : "#5e7a66") : "#bfb5a2";
              ctx.beginPath();
              ctx.arc(bx + 22 + k * 17, by + 102, 3, 0, Math.PI * 2);
              ctx.fill();
            }

            // Louvered lower cabinet vents
            ctx.strokeStyle = "#8a8173";
            ctx.lineWidth = 1;
            for (let ly = by + 130; ly < by + bh - 14; ly += 10) {
              ctx.beginPath();
              ctx.moveTo(bx + 14, ly);
              ctx.lineTo(bx + bw - 14, ly);
              ctx.stroke();
            }
          }

          // Clean floor wainscoting molding
          ctx.fillStyle = "#dfd7c6";
          ctx.fillRect(playLeft, floorY - 22, playW, 22);
          ctx.strokeStyle = "#5a5349";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(playLeft, floorY - 22);
          ctx.lineTo(playRight, floorY - 22);
          ctx.stroke();
        } else {
          // Quiet parchment wainscoting fallback while PNG loads
          ctx.fillStyle = "#e6dfd0";
          ctx.fillRect(playLeft, floorY - 24, playW, 24);
          ctx.fillStyle = "#cfc6b3";
          ctx.fillRect(playLeft, floorY - 24, playW, 1.5);
        }
        ctx.restore();
      };
      drawStageBackdrop();

      // 2. Moving Left Spiked Bulkhead Wall (warm espresso-walnut ink matching Risograph illustrations!)
      if (movingWall && movingWall.active && movingWall.x > TILE) {
        const wx = Math.round(movingWall.x);
        const floorY = 9 * TILE + Y0;
        const wallGrad = ctx.createLinearGradient(TILE, 0, wx, 0);
        wallGrad.addColorStop(0, "#26211c");
        wallGrad.addColorStop(1, "#383029");
        ctx.fillStyle = wallGrad;
        ctx.fillRect(TILE, playTop, wx - TILE, floorY - playTop);
        ctx.fillStyle = "rgba(244, 239, 228, 0.06)";
        for (let ry = playTop + 32; ry < floorY - 16; ry += 48) {
          ctx.fillRect(TILE, ry, Math.max(0, wx - TILE - 3), 1);
        }
        ctx.fillStyle = "#c85028";
        ctx.fillRect(wx - 2.5, playTop, 2.5, floorY - playTop);
        if (movingWall.spiked) {
          for (let sy = playTop + 10; sy <= floorY - 22; sy += 26) {
            ctx.fillStyle = "#d4562c";
            ctx.beginPath();
            ctx.moveTo(wx, sy);
            ctx.lineTo(wx + 12, sy + 9);
            ctx.lineTo(wx, sy + 9);
            ctx.fill();
            ctx.fillStyle = "#8c2b12";
            ctx.beginPath();
            ctx.moveTo(wx, sy + 9);
            ctx.lineTo(wx + 12, sy + 9);
            ctx.lineTo(wx, sy + 18);
            ctx.fill();
          }
        }
      }

      // 3. Solid Architectural Floor & Platform Masonry (Warm Espresso-Walnut harmonizing with Risograph print!)
      for (let r = 1; r < ROWS; r++) {
        for (let c = 1; c < COLS - 1; c++) {
          if (grid[r][c] !== 1) continue;
          const bx = c * TILE;
          const by = r * TILE + Y0;
          const crum = crumbleMap.get(`${c},${r}`);
          const frac = crum ? 1 - crum.t / crum.maxT : 0;
          const jitter = crum ? Math.round(Math.sin(elapsed * 85 + c * 3) * (1.5 + frac * 2.5)) : 0;
          const x = bx + jitter;

          const isTop = grid[r - 1][c] === 0;
          const isLeftEdge = grid[r][c - 1] === 0;
          const isRightEdge = grid[r][c + 1] === 0;
          const isRescue = idx === 4 && r === 8 && (c === 13 || c === 14);

          if (crum) {
            ctx.fillStyle = "#7a331c";
          } else if (isRescue) {
            ctx.fillStyle = "#264737";
          } else {
            const tileGrad = ctx.createLinearGradient(0, by, 0, by + TILE);
            tileGrad.addColorStop(0, isTop ? "#3c342d" : "#2f2923");
            tileGrad.addColorStop(1, "#27221d");
            ctx.fillStyle = tileGrad;
          }
          ctx.fillRect(x, by, TILE, TILE);

          // Subtle staggered architectural stonework seam
          ctx.fillStyle = "rgba(244, 239, 228, 0.055)";
          if (!isTop) ctx.fillRect(x, by, TILE, 1);
          const seamX = r % 2 === 0 ? x : x + TILE / 2;
          ctx.fillRect(seamX, by, 1, TILE);

          // Crisp limestone floorboard curb + warm espresso ink line
          if (isTop) {
            ctx.fillStyle = crum ? "#e57952" : isRescue ? "#68ad8c" : "#cfc5b2";
            ctx.fillRect(x, by, TILE, 3.5);
            ctx.fillStyle = crum ? "#4a190a" : isRescue ? "#172e23" : "#241f1a";
            ctx.fillRect(x, by + 3.5, TILE, 1.5);
          }

          // Sharp pit-threshold vertical ink outlines so every opened pit edge reads unmistakably!
          if (isLeftEdge) {
            ctx.fillStyle = "#1c1814";
            ctx.fillRect(x, by, 2, TILE);
            ctx.fillStyle = "rgba(244, 239, 228, 0.14)";
            ctx.fillRect(x + 2, by + 5, 1.5, TILE - 5);
          }
          if (isRightEdge) {
            ctx.fillStyle = "#1c1814";
            ctx.fillRect(x + TILE - 2, by, 2, TILE);
            ctx.fillStyle = "rgba(244, 239, 228, 0.14)";
            ctx.fillRect(x + TILE - 3.5, by + 5, 1.5, TILE - 5);
          }

          // Deterministic stress fracture cracks on crumbling tiles!
          if (crum) {
            ctx.strokeStyle = "#f5d7c6";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x + 12, by + 4);
            ctx.lineTo(x + 20, by + 16);
            ctx.lineTo(x + 15, by + 29);
            ctx.lineTo(x + 26, by + 42);
            ctx.moveTo(x + 34, by + 4);
            ctx.lineTo(x + 27, by + 18);
            ctx.lineTo(x + 33, by + 31);
            ctx.stroke();
          }
        }
      }

      // Stage 3 Segmented 5H Bridge Labels
      if (idx === 2) {
        ctx.font = "600 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        for (let c = 5; c <= 15; c++) {
          if (grid[9][c] !== 1) continue;
          const crum = crumbleMap.get(`${c},9`);
          ctx.fillStyle = crum ? "rgba(255, 225, 208, 0.85)" : "rgba(244, 239, 228, 0.32)";
          ctx.fillText(`${(c - 4) * 9}%`, c * TILE + TILE / 2, 9 * TILE + Y0 + 28);
        }
        ctx.textAlign = "left";
      }
      // Stage 5 Enterprise Fallback Plank machined bolts + crisp label
      if (idx === 4 && grid[8][13] === 1 && grid[8][14] === 1) {
        const px0 = 13 * TILE;
        const py0 = 8 * TILE + Y0;
        ctx.fillStyle = "rgba(180, 232, 206, 0.32)";
        ctx.beginPath();
        ctx.arc(px0 + 8, py0 + 24, 2, 0, Math.PI * 2);
        ctx.arc(px0 + TILE * 2 - 8, py0 + 24, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e8f7ef";
        ctx.font = "700 10.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
        ctx.textAlign = "center";
        ctx.fillText(isZh ? "备用 API" : "FALLBACK API", 14 * TILE, py0 + 28, TILE * 2 - 22);
        ctx.textAlign = "left";
      }

      // Revealed Kaizo block (if any)
      for (const kb of kaizoBlocks) {
        if (!kb.revealed) continue;
        const bx = kb.col * TILE;
        const by = kb.row * TILE + Y0;
        ctx.fillStyle = "#c85028";
        ctx.fillRect(bx, by, TILE, TILE);
        ctx.strokeStyle = "#2b2520";
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 1, by + 1, TILE - 2, TILE - 2);
        ctx.fillStyle = "#faf6ee";
        ctx.textAlign = "center";
        ctx.font = "700 9.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
        ctx.fillText(kb.label, bx + TILE / 2, by + 28, TILE - 8);
        ctx.textAlign = "left";
      }

      // 4. Machined Industrial Counterweight Slabs (with dynamic projected floor shadow!)
      for (const s of slabs) {
        if (s.state === "idle" || s.state === "gone" || s.state === "done") continue;
        const sx = Math.round(s.x);
        const sy = Math.round(s.y);
        const spikeH = 10;
        const bodyH = Math.max(16, s.h - spikeH);

        // Projected warning shadow on the landing surface below as the counterweight descends
        if (s.maxY < LOGICAL_H) {
          const distFrac = Math.max(0, Math.min(1, 1 - (s.maxY - sy) / Math.max(1, s.maxY - s.startY)));
          const shW = s.w * (0.45 + distFrac * 0.55);
          ctx.fillStyle = `rgba(20, 20, 19, ${(0.06 + distFrac * 0.22).toFixed(3)})`;
          ctx.fillRect(sx + (s.w - shW) / 2, s.maxY + s.h - 3, shW, 4);
        }

        // Heavy steel counterweight body
        const sg = ctx.createLinearGradient(sx, sy, sx, sy + bodyH);
        sg.addColorStop(0, "#3d352e");
        sg.addColorStop(1, "#2b2520");
        ctx.fillStyle = sg;
        ctx.fillRect(sx, sy, s.w, bodyH);

        // Recessed inner caution panel + subtle diagonal grooves
        ctx.strokeStyle = "rgba(255, 250, 240, 0.1)";
        ctx.lineWidth = 1;
        ctx.strokeRect(sx + 2.5, sy + 2.5, s.w - 5, bodyH - 5);
        ctx.fillStyle = "#c85028";
        ctx.fillRect(sx, sy + bodyH - 3, s.w, 3);

        // Faceted downward machined teeth ending flush at sy + s.h
        for (let px = sx + 4; px < sx + s.w - 10; px += 16) {
          ctx.fillStyle = "#d95d34";
          ctx.beginPath();
          ctx.moveTo(px, sy + bodyH);
          ctx.lineTo(px + 6, sy + s.h);
          ctx.lineTo(px + 6, sy + bodyH);
          ctx.fill();
          ctx.fillStyle = "#8c2b12";
          ctx.beginPath();
          ctx.moveTo(px + 6, sy + bodyH);
          ctx.lineTo(px + 6, sy + s.h);
          ctx.lineTo(px + 12, sy + bodyH);
          ctx.fill();
        }
        if (s.tag) {
          ctx.fillStyle = "#f5f1e8";
          ctx.font = "700 10.5px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(s.tag, sx + s.w / 2, sy + bodyH / 2 + 3.5, s.w - 10);
          ctx.textAlign = "left";
        }
      }

      // 5. Faceted Metallic Directional Spikes (machined steel base plate + dual-tone blades)
      for (const s of spikes) {
        if (s.prog <= 0.02) continue;
        if (s.dir === "left") {
          const baseX = (s.col + 1) * TILE;
          const sw = 26 * s.prog;
          const sy = s.row * TILE + Y0;
          ctx.fillStyle = "#2b2520";
          ctx.fillRect(baseX - 3, sy + 2, 3, TILE - 4);
          for (let i = 0; i < 2; i++) {
            const y0 = sy + 4 + i * 20;
            ctx.fillStyle = "#d95d34";
            ctx.beginPath();
            ctx.moveTo(baseX - 2, y0);
            ctx.lineTo(baseX - sw, y0 + 10);
            ctx.lineTo(baseX - 2, y0 + 10);
            ctx.fill();
            ctx.fillStyle = "#8c2b12";
            ctx.beginPath();
            ctx.moveTo(baseX - 2, y0 + 10);
            ctx.lineTo(baseX - sw, y0 + 10);
            ctx.lineTo(baseX - 2, y0 + 20);
            ctx.fill();
          }
        } else {
          const baseY = (s.row + 1) * TILE + Y0;
          const sh = 31 * s.prog;
          const sx = s.col * TILE;
          // Recessed base plate
          ctx.fillStyle = "#2b2520";
          ctx.fillRect(sx + 3, baseY - 3, TILE - 6, 3);
          for (let i = 0; i < 2; i++) {
            const x0 = sx + 5 + i * 19;
            ctx.fillStyle = "#d95d34";
            ctx.beginPath();
            ctx.moveTo(x0, baseY - 2);
            ctx.lineTo(x0 + 9.5, baseY - sh);
            ctx.lineTo(x0 + 9.5, baseY - 2);
            ctx.fill();
            ctx.fillStyle = "#8c2b12";
            ctx.beginPath();
            ctx.moveTo(x0 + 9.5, baseY - 2);
            ctx.lineTo(x0 + 9.5, baseY - sh);
            ctx.lineTo(x0 + 19, baseY - 2);
            ctx.fill();
          }
          if (s.prog > 0.7 && s.label) {
            ctx.fillStyle = "#8c2b12";
            ctx.font = "700 9.5px 'JetBrains Mono', monospace";
            ctx.textAlign = "center";
            const lx = clampLabelX(sx + TILE / 2, s.label, 4);
            ctx.fillText(s.label, lx, Math.max(playTop + 14, baseY - sh - 6));
            ctx.textAlign = "left";
          }
        }
      }

      // 6. Sleek Terminal Message Projectiles (with motion wake lines)
      for (const d of darts) {
        const dx = Math.round(d.x);
        const dy = Math.round(d.y);
        // Subtle velocity wake streaks behind dart
        ctx.strokeStyle = "rgba(200, 80, 40, 0.28)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(dx + d.w + 3, dy + 6);
        ctx.lineTo(dx + d.w + 18, dy + 6);
        ctx.moveTo(dx + d.w + 3, dy + d.h - 6);
        ctx.lineTo(dx + d.w + 13, dy + d.h - 6);
        ctx.stroke();

        roundRect(ctx, dx, dy, d.w, d.h, 3);
        ctx.fillStyle = "#2b2520";
        ctx.fill();
        ctx.fillStyle = "#d95d34";
        ctx.fillRect(dx, dy, 3.5, d.h);
        ctx.strokeStyle = "#36332e";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#f5f1e8";
        ctx.font = "600 10px 'Inter', 'Noto Sans SC', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(d.text, dx + d.w / 2 + 1, dy + 14.5, d.w - 12);
        ctx.textAlign = "left";
      }

      // 6B. Floating Pickups (Notched Paper Decoys + Burnished-Gold Free Reset Card Voucher!)
      for (const dc of decoys) {
        if (dc.taken) continue;
        const bob = Math.sin(elapsed * 3.8 + dc.x * 0.02) * 3;
        const dx = Math.round(dc.x);
        const dy = Math.round(dc.y + bob);

        if (dc.kind === "reset_card") {
          // Bespoke burnished-gold & ivory gift voucher card (irresistible free Reset Card -> instant ban!)
          ctx.fillStyle = "rgba(28, 25, 22, 0.16)";
          ctx.fillRect(dx + 2, dy + 3, dc.w, dc.h);

          ctx.fillStyle = "#fdf8ea";
          ctx.fillRect(dx, dy, dc.w, dc.h);

          // Left burnished-gold voucher stub stripe
          ctx.fillStyle = "#d49a2a";
          ctx.fillRect(dx, dy, 17, dc.h);

          // Subtle diagonal foil sheen gliding across the card
          const sheenT = (elapsed * 0.55) % 2.4;
          if (sheenT < 1.0) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(dx + 17, dy, dc.w - 17, dc.h);
            ctx.clip();
            const sx = dx + 12 + sheenT * (dc.w + 18);
            ctx.fillStyle = "rgba(212, 154, 42, 0.22)";
            ctx.beginPath();
            ctx.moveTo(sx, dy);
            ctx.lineTo(sx + 12, dy);
            ctx.lineTo(sx + 4, dy + dc.h);
            ctx.lineTo(sx - 8, dy + dc.h);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }

          // Perforated ticket notches on stub seam
          ctx.fillStyle = "#f4efe4";
          ctx.beginPath();
          ctx.arc(dx + 17, dy, 2.6, 0, Math.PI * 2);
          ctx.arc(dx + 17, dy + dc.h, 2.6, 0, Math.PI * 2);
          ctx.fill();

          // Crisp 4-point diamond spark on the gold stub (pure geometry, zero emojis)
          const gx = dx + 8.5;
          const gy = dy + dc.h / 2;
          ctx.fillStyle = "#fdf8ea";
          ctx.beginPath();
          ctx.moveTo(gx, gy - 4.2);
          ctx.lineTo(gx + 3.4, gy);
          ctx.lineTo(gx, gy + 4.2);
          ctx.lineTo(gx - 3.4, gy);
          ctx.closePath();
          ctx.fill();

          // Crisp double-inked border
          ctx.strokeStyle = "#2b2723";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(dx, dy, dc.w, dc.h);
          ctx.strokeStyle = "rgba(181, 127, 26, 0.55)";
          ctx.lineWidth = 1;
          ctx.strokeRect(dx + 19, dy + 2.5, dc.w - 21.5, dc.h - 5);

          ctx.font = "700 9.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
          ctx.fillStyle = "#5c3b09";
          ctx.textAlign = "center";
          ctx.fillText(dc.label, dx + 17 + (dc.w - 17) / 2, dy + 15.5, dc.w - 24);
          ctx.textAlign = "left";
          continue;
        }

        const cut = 5;

        // Subtle ink shadow
        ctx.fillStyle = "rgba(28, 25, 22, 0.14)";
        ctx.beginPath();
        ctx.moveTo(dx + cut, dy + 3);
        ctx.lineTo(dx + dc.w, dy + 3);
        ctx.lineTo(dx + dc.w, dy + dc.h + 3);
        ctx.lineTo(dx + cut, dy + dc.h + 3);
        ctx.lineTo(dx, dy + dc.h / 2 + 3);
        ctx.closePath();
        ctx.fill();

        // Clipped luggage/library call-slip ticket silhouette
        ctx.fillStyle = "#fbf7ee";
        ctx.strokeStyle = "#2b2723";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(dx + cut, dy);
        ctx.lineTo(dx + dc.w, dy);
        ctx.lineTo(dx + dc.w, dy + dc.h);
        ctx.lineTo(dx + cut, dy + dc.h);
        ctx.lineTo(dx, dy + dc.h / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Eyelet ring + subtle sage/emerald wax stamp dot
        ctx.fillStyle = "#26734d";
        ctx.beginPath();
        ctx.arc(dx + 9, dy + dc.h / 2, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "700 9.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
        ctx.fillStyle = "#1d4f35";
        ctx.textAlign = "center";
        ctx.fillText(dc.label, dx + dc.w / 2 + 4, dy + 14.5, dc.w - 16);
        ctx.textAlign = "left";
      }

      // 7. Hand-Inked Architectural Paneled Doorway (lintel pediment, recessed wooden panels, brass knob!)
      const drawPortal = (d) => {
        if (!d) return;
        const running = Boolean(d.legs && Math.abs(d.x - d.tx) > 2);
        const dx = Math.round(d.x);
        const dy = Math.round(d.y) - (running ? 8 : 0);

        if (running) {
          // Articulated inked running stick legs when fleeing (Stage 4)
          const swing = Math.sin(elapsed * 34) * 8;
          ctx.strokeStyle = "#2b2723";
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(dx + d.w * 0.34, dy + d.h);
          ctx.lineTo(dx + d.w * 0.34 + swing, dy + d.h + 8);
          ctx.moveTo(dx + d.w * 0.66, dy + d.h);
          ctx.lineTo(dx + d.w * 0.66 - swing, dy + d.h + 8);
          ctx.stroke();
        } else {
          // Architectural marble sill at threshold
          ctx.fillStyle = "#cfc5b3";
          ctx.fillRect(dx - 4, dy + d.h - 3, d.w + 8, 3);
        }

        // Architectural door jamb casing + top pediment lintel
        ctx.fillStyle = "#e6decb";
        ctx.strokeStyle = "#2b2723";
        ctx.lineWidth = 1.8;
        ctx.fillRect(dx - 3, dy - 4, d.w + 6, 5);
        ctx.strokeRect(dx - 3, dy - 4, d.w + 6, 5);

        ctx.fillStyle = "#2b2723";
        ctx.fillRect(dx, dy, d.w, d.h);

        // Terracotta painted solid paneled door leaf
        ctx.fillStyle = "#c85028";
        ctx.fillRect(dx + 3, dy + 3, d.w - 6, d.h - 3);

        // Recessed upper & lower architectural door panels
        const insetX = dx + 7;
        const insetW = d.w - 14;
        ctx.fillStyle = "#faf6ee";
        ctx.fillRect(insetX, dy + 7, insetW, 24);
        ctx.strokeStyle = "#2b2723";
        ctx.lineWidth = 1.2;
        ctx.strokeRect(insetX, dy + 7, insetW, 24);

        ctx.fillStyle = "#b0401c";
        ctx.fillRect(insetX, dy + 36, insetW, d.h - 42);
        ctx.strokeStyle = "#6e250e";
        ctx.lineWidth = 1;
        ctx.strokeRect(insetX, dy + 36, insetW, d.h - 42);

        // Tiny brass doorknob
        ctx.fillStyle = "#e8c87a";
        ctx.strokeStyle = "#2b2723";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(dx + d.w - 8, dy + 34, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp portal glyph inside upper glass transom panel
        ctx.fillStyle = "#2b2723";
        ctx.textAlign = "center";
        ctx.font = "700 12.5px 'JetBrains Mono', sans-serif";
        const iconText = d.icon === "up" ? "^" : d.icon === "door" ? "->" : d.icon || "->";
        ctx.fillText(iconText, dx + d.w / 2, dy + 23.5, insetW - 4);

        // Engraved ivory-and-ink nameplate above doorway lintel (strictly clamped by full plate width!)
        ctx.font = "700 11px 'Inter', 'Noto Sans SC', sans-serif";
        const pw = Math.max(44, ctx.measureText(d.label).width + 14);
        const labelX = Math.max(playLeft + pw / 2 + 4, Math.min(playRight - pw / 2 - 4, dx + d.w / 2));
        const plateY = Math.max(playTop + 6, dy - 26);
        ctx.fillStyle = "#faf6ee";
        ctx.strokeStyle = "#2b2723";
        ctx.lineWidth = 1.3;
        ctx.fillRect(Math.round(labelX - pw / 2), plateY, Math.round(pw), 18);
        ctx.strokeRect(Math.round(labelX - pw / 2), plateY, Math.round(pw), 18);
        ctx.fillStyle = "#1d1b18";
        ctx.fillText(d.label, labelX, plateY + 12.5);
        ctx.textAlign = "left";
      };
      if (fakeDoor) drawPortal(fakeDoor);
      drawPortal(door);

      // 7B. Dust Puffs & Impact Shockwaves
      for (const d of dust) {
        ctx.fillStyle = `rgba(140, 132, 118, ${(Math.max(0, d.life / d.maxLife) * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const sw of shockwaves) {
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife) * 0.55;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // 7C. Subtle Airborne / Decoy Motion After-Images (harmonized Risograph ink tones)
      for (const tr of trail) {
        const alpha = (tr.life / tr.maxLife) * (tr.inv ? 0.22 : 0.09);
        ctx.fillStyle = tr.inv ? `rgba(184, 68, 30, ${alpha.toFixed(3)})` : `rgba(44, 38, 33, ${alpha.toFixed(3)})`;
        const tcx = Math.round(tr.x + player.w / 2);
        ctx.beginPath();
        ctx.arc(tcx, Math.round(tr.y + 5.5), 6.5, 0, Math.PI * 2);
        ctx.fill();
        roundRect(ctx, tcx - 6.5, Math.round(tr.y + 12.5), 13, 12, 4);
        ctx.fill();
      }

      // 8. Editorial Ink-Illustrated Persona Character (distinct silhouette & accessory per stage!)
      if (player.alive) {
        const px = Math.round(player.x);
        const py = Math.round(player.y);
        const cx = px + player.w / 2;
        const footY = py + player.h;

        // Dynamic elliptical ground contact shadow
        const pCol = Math.floor(cx / TILE);
        const pFootRow = Math.floor((footY - Y0) / TILE);
        for (let r = Math.max(1, pFootRow); r < ROWS; r++) {
          if (isSolid(pCol, r)) {
            const groundY = r * TILE + Y0;
            const dist = Math.max(0, groundY - footY);
            if (dist < 150) {
              const sFrac = 1 - dist / 150;
              ctx.fillStyle = `rgba(20, 20, 19, ${(0.24 * sFrac).toFixed(3)})`;
              ctx.beginPath();
              ctx.ellipse(cx, groundY + 0.5, 12 * sFrac, 2.5 * sFrac, 0, 0, Math.PI * 2);
              ctx.fill();
            }
            break;
          }
        }

        const landComp = player.landSquash > 0 ? 2.5 : 0;
        const lean = Math.max(-0.1, Math.min(0.1, (player.vx / RUN_SPEED) * 0.1));
        const running = player.onGround && Math.abs(player.vx) > 20;
        const stride = running ? Math.sin(player.anim) : 0;
        const isDowngraded = downgradeTimer > 0;
        const inkColor = isDowngraded ? "#6e5c50" : "#2b2520";
        const facing = player.facing;

        ctx.save();
        ctx.translate(cx, footY);
        ctx.rotate(lean);
        ctx.translate(-cx, -footY);

        if (isDowngraded) {
          // Visibly downgraded "Lite / Quantized" blocky low-res character silhouette!
          const hipY = py + 24 + landComp;
          const legSpread = !player.onGround ? 2.5 : stride * 3.5;
          ctx.fillStyle = inkColor;
          ctx.fillRect(Math.round(cx - 4 - legSpread), hipY, 2.5, footY - hipY - 1);
          ctx.fillRect(Math.round(cx + 1.5 + legSpread), hipY, 2.5, footY - hipY - 1);

          // Shrunk boxy torso (accessories stripped off!)
          const torsoY = py + 15 + landComp;
          ctx.fillStyle = inkColor;
          ctx.fillRect(Math.round(cx - 5.5), torsoY, 11, 9.5);
          ctx.fillStyle = "#c85028";
          ctx.fillRect(Math.round(cx - 1 + facing), torsoY + 1, 2, 4);

          // Boxy quantized low-bit head with deadpan flat eyes
          const headY = py + 4.5 + landComp;
          ctx.fillStyle = "#efe9dc";
          ctx.strokeStyle = inkColor;
          ctx.lineWidth = 1.8;
          ctx.fillRect(Math.round(cx - 5.5), headY, 11, 10.5);
          ctx.strokeRect(Math.round(cx - 5.5), headY, 11, 10.5);

          // Deadpan flat "- -" low-IQ eyes
          const ex = cx + facing * 1.5;
          ctx.fillStyle = inkColor;
          ctx.fillRect(Math.round(ex - 3), headY + 4.5, 2.4, 1.5);
          ctx.fillRect(Math.round(ex + 0.8), headY + 4.5, 2.4, 1.5);
        } else {
          // Articulated ink legs (stride smoothly while running, tuck cleanly while jumping)
          ctx.strokeStyle = inkColor;
          ctx.lineWidth = 2.8;
          ctx.lineCap = "round";
          const hipY = py + 23 + landComp;
          const legSpread = !player.onGround ? 4 : stride * 5.5;
          ctx.beginPath();
          ctx.moveTo(cx - 2.5, hipY);
          ctx.lineTo(cx - 3 - legSpread, footY - 1);
          ctx.moveTo(cx + 2.5, hipY);
          ctx.lineTo(cx + 3 + legSpread, footY - 1);
          ctx.stroke();

          // Crisp coat/sweater torso with terracotta collar/tie
          const torsoY = py + 12.5 + landComp;
          roundRect(ctx, cx - 7, torsoY, 14, 12, 4);
          ctx.fillStyle = inkColor;
          ctx.fill();
          ctx.fillStyle = "#d95d34";
          ctx.fillRect(cx - 1.5 + facing * 1.5, torsoY + 1, 3, 6.5);

          // Swinging arm (Stage 5 carries a tiny briefcase; Stage 4 clutches a $200 bill!)
          const armSwing = running ? -stride * 4 : player.onGround ? 0 : -3;
          ctx.strokeStyle = inkColor;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(cx + facing * 5, torsoY + 3);
          ctx.lineTo(cx + facing * 9.5, torsoY + 9 + armSwing * 0.5);
          ctx.stroke();

          if (idx === 4) {
            // Stage 5 Enterprise Briefcase
            ctx.fillStyle = "#8a4224";
            ctx.fillRect(cx + facing * 7.5 - 3, torsoY + 8.5 + armSwing * 0.5, 7, 5);
          } else if (idx === 3) {
            // Stage 4 $200 Subscription Card
            ctx.fillStyle = "#2b7a53";
            ctx.fillRect(cx + facing * 8 - 3, torsoY + 7 + armSwing * 0.5, 7, 4.5);
          }

          // Crisp ivory-paper head with ink outline (stands out like an editorial illustration!)
          const headY = py + 5.5 + landComp;
          ctx.fillStyle = "#faf6ee";
          ctx.strokeStyle = inkColor;
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.arc(cx, headY, 7.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Expressive eyes (or glasses for Researcher & Scholar!)
          const ex = cx + facing * 2.2;
          const blinking = blinkTimer < 0 && player.shocked <= 0;
          ctx.fillStyle = inkColor;
          if (blinking) {
            ctx.fillRect(ex - 3, headY - 0.5, 2.5, 1.2);
            ctx.fillRect(ex + 1, headY - 0.5, 2.5, 1.2);
          } else if (player.shocked > 0) {
            ctx.beginPath();
            ctx.arc(ex - 1.8, headY - 0.5, 1.8, 0, Math.PI * 2);
            ctx.arc(ex + 2.4, headY - 0.5, 1.8, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(ex - 2.6, headY - 1.6, 1.8, 2.6);
            ctx.fillRect(ex + 1.5, headY - 1.6, 1.8, 2.6);
          }

          // Persona-specific headwear / accessory (clean vector ink!)
          if (idx === 0) {
            // Stage 1 Researcher: round scholarly glasses
            ctx.strokeStyle = "#c85028";
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(ex - 1.7, headY - 0.4, 2.5, 0, Math.PI * 2);
            ctx.arc(ex + 2.4, headY - 0.4, 2.5, 0, Math.PI * 2);
            ctx.stroke();
          } else if (idx === 1) {
            // Stage 2 Math Scholar: flat academic mortarboard + swinging terracotta tassel!
            ctx.fillStyle = inkColor;
            ctx.fillRect(cx - 9, headY - 8.2, 18, 2.4);
            ctx.fillRect(cx - 4.5, headY - 6.8, 9, 2.2);
            ctx.strokeStyle = "#d95d34";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(cx - facing * 7, headY - 6.8);
            ctx.lineTo(cx - facing * 8.5, headY - 2 + Math.abs(stride) * 1.5);
            ctx.stroke();
          } else if (idx === 2) {
            // Stage 3 Developer: studio headphones
            ctx.strokeStyle = "#c85028";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, headY - 0.5, 8.2, Math.PI * 1.05, Math.PI * 1.95);
            ctx.stroke();
            ctx.fillStyle = inkColor;
            ctx.fillRect(cx - 8.8, headY - 2.5, 2.6, 5);
            ctx.fillRect(cx + 6.2, headY - 2.5, 2.6, 5);
          }
        }

        ctx.restore();

        if (isDowngraded) {
          const degTag = isZh ? "↓ 模型已降级" : "↓ DOWNGRADED";
          ctx.font = "700 9.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
          const bw = ctx.measureText(degTag).width + 12;
          const tagX = Math.max(playLeft + bw / 2 + 4, Math.min(playRight - bw / 2 - 4, cx));
          const tagY = Math.max(playTop + 6, py - 24);
          const leftEdge = Math.round(tagX - bw / 2);
          ctx.fillStyle = "#faf6ee";
          ctx.strokeStyle = "#b8401e";
          ctx.lineWidth = 1.3;
          ctx.fillRect(leftEdge, tagY, Math.round(bw), 17);
          ctx.strokeRect(leftEdge, tagY, Math.round(bw), 17);
          // Subtle live duration drain bar along bottom edge of badge
          const frac = Math.max(0, Math.min(1, downgradeTimer / DOWNGRADE_DUR));
          ctx.fillStyle = "#c85028";
          ctx.fillRect(leftEdge + 1, tagY + 14, Math.round((bw - 2) * frac), 2);
          ctx.fillStyle = "#a83314";
          ctx.textAlign = "center";
          ctx.fillText(degTag, tagX, tagY + 11);
          ctx.textAlign = "left";
        }
      }

      // 9. Geometric Shatter Particles
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      ctx.restore(); // End strict playfield clip

      // 10. Unified Warm Espresso-Walnut Cutaway Surround (100% harmonized with warm Risograph palette!)
      ctx.fillStyle = "#2b2520";
      ctx.fillRect(-16, playTop, TILE + 16, playH + 32);
      ctx.fillRect(playRight, playTop, TILE + 16, playH + 32);
      ctx.fillRect(-16, -16, LOGICAL_W + 32, playTop + 16);

      // Subtle architectural inner stone trim where cutaway surround frames the lit illustrated room
      ctx.strokeStyle = "#4d443b";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(playLeft - 0.75, playTop - 0.75, playW + 1.5, playH + 16);

      // Signature Hypocrite Halo parody mark in dark ceiling beam
      ctx.save();
      ctx.translate(18, 16.5);
      ctx.scale(25 / 64, 25 / 64);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#d9633c";
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.ellipse(32, 13.5, 19, 5.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#f4efe4";
      ctx.beginPath();
      ctx.moveTo(15, 20);
      ctx.bezierCurveTo(14.5, 29, 16, 33, 17.8, 36);
      ctx.bezierCurveTo(16.6, 38.8, 16, 42, 16, 45);
      ctx.bezierCurveTo(16, 53.5, 23.2, 59, 32, 59);
      ctx.bezierCurveTo(40.8, 59, 48, 53.5, 48, 45);
      ctx.bezierCurveTo(48, 42, 47.4, 38.8, 46.2, 36);
      ctx.bezierCurveTo(48, 33, 49.5, 29, 49, 20);
      ctx.bezierCurveTo(45.2, 26, 42.2, 28.8, 39, 29.8);
      ctx.bezierCurveTo(36.8, 29, 34.5, 28.6, 32, 28.6);
      ctx.bezierCurveTo(29.5, 28.6, 27.2, 29, 25, 29.8);
      ctx.bezierCurveTo(21.8, 28.8, 18.8, 26, 15, 20);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d9633c";
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(23, 41.5);
      ctx.lineTo(29, 44.2);
      ctx.moveTo(41, 41.5);
      ctx.lineTo(35, 44.2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#e8e3d8";
      ctx.font = "500 12px 'JetBrains Mono', 'Noto Sans SC', monospace";
      const baseTitle = isZh ? cfg.zh.barTitle : cfg.en.barTitle;
      ctx.fillText(baseTitle, 50, 33.5, 360);
      if (downgradeTimer > 0) {
        const titleW = Math.min(360, ctx.measureText(baseTitle).width);
        ctx.fillStyle = "#e57952";
        ctx.font = "600 11px 'JetBrains Mono', 'Noto Sans SC', monospace";
        ctx.fillText(isZh ? "·  [已降级: AI 安全]" : "·  [DOWNGRADED: AI SAFETY]", 50 + titleW + 12, 33.5, 230);
      }

      // Right HUD etched quietly into dark ceiling beam (dynamically measured — NEVER collides!)
      const rightEdge = LOGICAL_W - 48;
      ctx.textAlign = "right";
      ctx.fillStyle = "#8e887c";
      ctx.font = "500 11.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
      const burnedStr = burnedDollars > 0 ? `-$${burnedDollars}   ·   ` : "";
      const rightText = `${burnedStr}0${cfg.id} / 05`;
      ctx.fillText(rightText, rightEdge, 33.5);

      const rightTextW = ctx.measureText(rightText).width;
      const riskRight = rightEdge - rightTextW - 22;
      ctx.fillStyle = strikes > 0 ? "#e57952" : "#8e887c";
      ctx.fillText(isZh ? "风控" : "RISK", riskRight - 46, 33.5);
      for (let i = 0; i < MAX_STRIKES; i++) {
        const cx = riskRight - 32 + i * 14;
        ctx.beginPath();
        ctx.arc(cx, 29.5, 4.2, 0, Math.PI * 2);
        if (i < strikes) {
          ctx.fillStyle = "#d9633c";
          ctx.fill();
        } else {
          ctx.strokeStyle = "#5c574e";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
      ctx.textAlign = "left";

      // 11. Crisp Warm-Espresso Architectural Alert Bar
      if (toastTimer > 0 && toast) {
        const slide = Math.min(1, toastAge / 0.14);
        const easeSlide = 1 - Math.pow(1 - slide, 3);
        ctx.font = "500 12.5px 'Inter', 'Noto Sans SC', sans-serif";
        const tw = Math.min(playW - 56, ctx.measureText(toast).width + 42);
        const tx = Math.round((LOGICAL_W - tw) / 2);
        const ty = Math.round(playTop + 10 + (1 - easeSlide) * -10);

        ctx.save();
        ctx.globalAlpha = Math.min(1, easeSlide, toastTimer / 0.2);
        ctx.fillStyle = "rgba(38, 33, 28, 0.2)";
        roundRect(ctx, tx, ty + 3, tw, 32, 3);
        ctx.fill();

        roundRect(ctx, tx, ty, tw, 32, 3);
        ctx.fillStyle = "#2b2520";
        ctx.fill();
        ctx.strokeStyle = "#4d443b";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Sharp left status accent bar
        ctx.fillStyle = toastTone === "green" ? "#3b8c63" : toastTone === "red" ? "#d95d34" : "#c85028";
        ctx.fillRect(tx, ty, 3.5, 32);

        ctx.fillStyle = "#f5efe4";
        ctx.textAlign = "center";
        ctx.fillText(toast, LOGICAL_W / 2 + 2, ty + 20.5, tw - 26);
        ctx.textAlign = "left";
        ctx.restore();
      }

      // 11B. Dramatic 2-Beat Centered Reset Card Plot-Twist Card (Crystal-clear comedic punchline!)
      if (resetCardSeq) {
        const isTwist = resetCardSeq.phase === 2;
        const cw = 496;
        const ch = isTwist ? 148 : 118;
        const cx = Math.round((LOGICAL_W - cw) / 2);
        const cy = Math.round(playTop + (playH - ch) / 2 - 14);

        ctx.save();
        // Subtle editorial dim veil over stage so the card commands 100% attention
        ctx.fillStyle = isTwist ? "rgba(20, 16, 14, 0.48)" : "rgba(24, 21, 18, 0.24)";
        ctx.fillRect(playLeft, playTop, playW, playH);

        // Drop shadow
        ctx.fillStyle = "rgba(12, 10, 8, 0.34)";
        roundRect(ctx, cx, cy + 6, cw, ch, 8);
        ctx.fill();

        // Card body
        roundRect(ctx, cx, cy, cw, ch, 8);
        ctx.fillStyle = isTwist ? "#1b1816" : "#fdf9ef";
        ctx.fill();
        ctx.strokeStyle = isTwist ? "#d9633c" : "#2b2723";
        ctx.lineWidth = isTwist ? 2.2 : 1.6;
        ctx.stroke();

        // Top accent bar
        ctx.fillStyle = isTwist ? "#d9633c" : "#2d8a5e";
        ctx.fillRect(cx + 1, cy + 1, cw - 2, 4);

        ctx.textAlign = "center";
        if (!isTwist) {
          const pct = Math.min(0.99, resetCardSeq.t / 0.96);
          ctx.fillStyle = "#2d8a5e";
          ctx.font = "700 11px 'JetBrains Mono', 'Noto Sans SC', monospace";
          ctx.fillText(
            isZh ? "官方赠礼  ·  FREE RESET CARD" : "OFFICIAL GIFT  ·  FREE RESET CARD",
            LOGICAL_W / 2,
            cy + 30
          );
          ctx.fillStyle = "#1c1a17";
          ctx.font = isZh ? "600 18px 'Noto Sans SC', sans-serif" : "600 17.5px Inter, sans-serif";
          ctx.fillText(
            isZh ? "领取成功！正在为您免费重置额度…" : "Claimed! Resetting your quota for free...",
            LOGICAL_W / 2,
            cy + 62
          );
          // Smooth green progress track
          const bx = cx + 38;
          const bw = cw - 76;
          const by = cy + 84;
          roundRect(ctx, bx, by, bw, 10, 5);
          ctx.fillStyle = "#e5dfd2";
          ctx.fill();
          roundRect(ctx, bx, by, Math.max(12, Math.round(bw * pct)), 10, 5);
          ctx.fillStyle = "#2d8a5e";
          ctx.fill();
        } else {
          const remFrac = Math.max(0, 1 - (resetCardSeq.t - 1.05) / 1.8);
          ctx.fillStyle = "#e57952";
          ctx.font = "700 11.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
          ctx.fillText(
            isZh ? "反滥用风控触发  ·  HTTP 403" : "ANTI-ABUSE TRIGGERED  ·  HTTP 403",
            LOGICAL_W / 2,
            cy + 30
          );
          ctx.fillStyle = "#f5f1e8";
          ctx.font = isZh ? "700 19px 'Noto Sans SC', sans-serif" : "700 18.5px Inter, sans-serif";
          ctx.fillText(
            isZh ? "检测到领取「官方免费 Reset Card」" : 'Detected claiming our "Free Reset Card"',
            LOGICAL_W / 2,
            cy + 64,
            cw - 40
          );
          ctx.fillStyle = "#d99b82";
          ctx.font = isZh ? "500 13.5px 'Noto Sans SC', sans-serif" : "500 13px Inter, sans-serif";
          ctx.fillText(
            isZh
              ? "系统判定为「滥用免费额度重置」，账号已永久停用（退款 $0.00）"
              : 'Flagged as "quota reset abuse" — account permanently disabled ($0.00 refunded)',
            LOGICAL_W / 2,
            cy + 94,
            cw - 40
          );
          // Smooth terracotta countdown strip
          const bx = cx + 38;
          const bw = cw - 76;
          const by = cy + 118;
          roundRect(ctx, bx, by, bw, 6, 3);
          ctx.fillStyle = "#2f2a26";
          ctx.fill();
          roundRect(ctx, bx, by, Math.max(0, Math.round(bw * remFrac)), 6, 3);
          ctx.fillStyle = "#d9633c";
          ctx.fill();
        }
        ctx.textAlign = "left";
        ctx.restore();
      }

      ctx.restore();
    }
  };
}
