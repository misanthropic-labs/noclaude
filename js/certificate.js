// =========================================================
// NOCLAUDE.NET — Single-Language 5-Template Parody PNG Generator
// Strictly pure Chinese in ZH mode, pure English in EN mode.
// Zero red spellcheck underlines. Zero copied corporate logos.
// Templates: disabled | kyc | restricted | fin | gform
// =========================================================

import { WORLDS_META } from "./i18n.js?v=20261223f";

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawParodyMark(ctx, cx, cy, size, headColor = "#F4F1EA") {
  ctx.save();
  const s = size / 64;
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(s, s);
  ctx.lineCap = "round";

  const accent = headColor === "#141413" ? "#c85028" : "#d9633c";

  // Floating "Public Benefit" halo
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.ellipse(32, 13.5, 19, 5.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Minimalist devil-horn silhouette
  ctx.fillStyle = headColor;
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

  // Sly terracotta eyes
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(23, 41.5);
  ctx.lineTo(29, 44.2);
  ctx.moveTo(41, 41.5);
  ctx.lineTo(35, 44.2);
  ctx.stroke();
  ctx.restore();
}

function wrapLines(ctx, text, maxWidth) {
  const isCJK = /[\u4e00-\u9fff]/.test(text);
  const tokens = isCJK ? [...text] : text.split(" ");
  const sep = isCJK ? "" : " ";
  const lines = [];
  let cur = "";
  for (const tok of tokens) {
    const next = cur ? cur + sep + tok : tok;
    if (ctx.measureText(next).width > maxWidth && cur) {
      lines.push(cur);
      cur = tok;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, align = "left") {
  ctx.textAlign = align;
  const lines = wrapLines(ctx, text, maxWidth);
  let cy = y;
  for (const line of lines) {
    ctx.fillText(line, x, cy);
    cy += lineHeight;
  }
  ctx.textAlign = "left";
  return cy;
}

function getVictimSummary({ lang, userName, clearedIds = [], totalScore = 0, burnedDollars = 0, deaths = 0, stageId = 0 }) {
  const isZh = lang === "zh";
  const name = (userName || "").trim() || (isZh ? "匿名人类 #11428905" : "Anonymous Human #11428905");
  const count = clearedIds.length;
  const targetMeta =
    (stageId >= 1 && stageId <= 5 ? WORLDS_META[stageId - 1] : null) ||
    WORLDS_META.find((w) => w.slug === clearedIds[clearedIds.length - 1]) ||
    null;
  const score = Number(totalScore || 0).toLocaleString("en-US");
  const donated = burnedDollars > 0 ? burnedDollars : 200;
  let badgeLine;
  if (isZh) {
    if (stageId > 0 && targetMeta) {
      badgeLine = `${name}  ·  第 0${targetMeta.id} 关 ${targetMeta.zh.role}  ·  已捐 $${donated}  ·  踩坑 ${deaths} 次  ·  退款 $0.00`;
    } else if (targetMeta) {
      badgeLine = `${name}  ·  [0${targetMeta.id}] ${targetMeta.zh.badge}  ·  已通关 ${count}/5  ·  退款 $0.00`;
    } else {
      badgeLine = `${name}  ·  已通关 ${count}/5  ·  ${score} 分  ·  退款 $0.00`;
    }
  } else {
    if (stageId > 0 && targetMeta) {
      badgeLine = `${name}  ·  STAGE 0${targetMeta.id}  ·  $${donated} BURNED  ·  ${deaths} FALLS  ·  $0.00 REFUNDED`;
    } else if (targetMeta) {
      badgeLine = `${name}  ·  [0${targetMeta.id}] ${targetMeta.en.badge}  ·  ${count}/5  ·  $0.00 REFUNDED`;
    } else {
      badgeLine = `${name}  ·  ${count}/5 CLEARED  ·  ${score} PTS  ·  $0.00 REFUNDED`;
    }
  }
  return { name, count, score, lastMeta: targetMeta, badgeLine, isZh };
}

// 1. Dark Disabled Screen (Single Language)
function drawDisabledScreen(ctx, W, H, info) {
  const { isZh } = info;
  ctx.fillStyle = "#262624";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#21211F";
  ctx.fillRect(0, 0, W, 86);
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  ctx.fillRect(0, 86, W, 1);

  ctx.font = "500 30px Newsreader, Georgia, serif";
  const brandLabel = "NoClaude.net";
  const bw = ctx.measureText(brandLabel).width;
  const startX = W / 2 - (bw + 40) / 2;
  drawParodyMark(ctx, startX + 14, 43, 26);
  ctx.fillStyle = "#F4F1EA";
  ctx.fillText(brandLabel, startX + 40, 52);

  ctx.textAlign = "center";
  ctx.fillStyle = "#F0EDE6";
  ctx.font = isZh ? "600 54px 'Noto Serif SC', Georgia, serif" : "400 58px Newsreader, Georgia, serif";
  ctx.fillText(isZh ? "您的账号已被停用" : "Your account has been disabled", W / 2, 314);

  ctx.fillStyle = "#BDB9AF";
  ctx.font = isZh ? "400 20px 'Noto Sans SC', sans-serif" : "400 20px Inter, sans-serif";
  if (isZh) {
    ctx.fillText("在对您近期的活动进行自动审查后，您的账号已被停用。", W / 2, 366);
    ctx.fillText("请查阅我们的 服务条款 和 使用政策 以了解更多信息。", W / 2, 400);
    ctx.fillText("如需申诉，请访问我们的 信任与安全中心。", W / 2, 434);
  } else {
    ctx.fillText("Your account has been disabled after an automatic review of your recent activities.", W / 2, 366);
    ctx.fillText("Please take a look at our Terms of Service and Usage Policy for more information.", W / 2, 400);
    ctx.fillText("If you wish to appeal your suspension, please visit our Trust & Safety Center.", W / 2, 434);
  }

  ctx.font = "500 14px 'JetBrains Mono', 'Noto Sans SC', monospace";
  const pillW = Math.min(W - 140, ctx.measureText(info.badgeLine).width + 44);
  roundRectPath(ctx, W / 2 - pillW / 2, 468, pillW, 38, 6);
  ctx.fillStyle = "rgba(255,255,255,0.045)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#E5987C";
  ctx.fillText(info.badgeLine, W / 2, 492, pillW - 24);

  const btnW = 216;
  const btnH = 54;
  roundRectPath(ctx, W / 2 - btnW / 2, 540, btnW, btnH, 10);
  ctx.fillStyle = "#C4603C";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = isZh ? "600 19px 'Noto Sans SC', sans-serif" : "600 19px Inter, sans-serif";
  ctx.fillText(isZh ? "服务条款" : "Terms of Service", W / 2, 574);

  ctx.fillStyle = "#6F6C65";
  ctx.font = "500 12.5px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(
    isZh ? "独立非商业批评与讽刺戏仿 · NOCLAUDE.NET · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOCLAUDE.NET · NOT AFFILIATED WITH ANTHROPIC PBC",
    W / 2,
    H - 34
  );
  ctx.textAlign = "left";
}

// 2. Facial KYC Verified -> Instant Ban
function drawKycFaceScreen(ctx, W, H, info) {
  const { isZh } = info;
  ctx.fillStyle = "#161615";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#8C877C";
  ctx.font = "600 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "NOCLAUDE.NET  //  人脸活体核验秒封实录" : "NOCLAUDE.NET  //  FACIAL KYC -> INSTANT BAN", 48, 44);
  ctx.textAlign = "right";
  ctx.fillStyle = "#D97757";
  ctx.fillText(isZh ? "生物特征：已留存 · 退款：$0.00" : "BIOMETRICS: ARCHIVED · REFUND: $0.00", W - 48, 44);
  ctx.textAlign = "left";

  // Left card: Verified Face Scan
  const lx = 48;
  const ly = 78;
  const lw = 510;
  const lh = 616;
  roundRectPath(ctx, lx, ly, lw, lh, 18);
  ctx.fillStyle = "#FAF8F3";
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "#216E49";
  ctx.font = "700 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "步骤 01  ·  人脸活体与证件核验" : "STEP 01  ·  FACIAL & ID VERIFICATION", lx + lw / 2, ly + 46);

  // Authentic Persona / Face-ID style dark oval viewfinder + 24-tick radial ring
  const cx = lx + lw / 2;
  const cy = ly + 224;
  ctx.save();
  // Dark camera aperture oval
  ctx.beginPath();
  ctx.ellipse(cx, cy, 82, 104, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#191918";
  ctx.fill();

  // Featureless frosted head-and-shoulders guide clipped inside oval
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, 82, 104, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "rgba(244, 241, 234, 0.14)";
  ctx.strokeStyle = "rgba(244, 241, 234, 0.42)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 22, 34, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 68, cy + 108);
  ctx.quadraticCurveTo(cx, cy + 28, cx + 68, cy + 108);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 24-segment emerald verified radial tick ring around the oval
  ctx.strokeStyle = "#1F7A4C";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 114);
    ctx.lineTo(cx + Math.cos(a) * 104, cy + Math.sin(a) * 126);
    ctx.stroke();
  }
  ctx.restore();

  // Green verified pill
  roundRectPath(ctx, cx - 170, ly + 368, 340, 44, 999);
  ctx.fillStyle = "#E4F4EB";
  ctx.fill();
  ctx.fillStyle = "#1B613E";
  ctx.font = isZh ? "700 18px 'Noto Sans SC', sans-serif" : "700 17px Inter, sans-serif";
  ctx.fillText(isZh ? "人脸与身份证件核验通过 (100%)" : "Face & ID Verified (100% Match)", cx, ly + 397);

  ctx.fillStyle = "#5D5951";
  ctx.font = isZh ? "400 17px 'Noto Sans SC', sans-serif" : "400 17px Inter, sans-serif";
  drawWrapped(
    ctx,
    isZh
      ? `账号 ${info.name} 已完成眨眼摇头活体检测，护照与面部特征已成功上传归档。`
      : `Account ${info.name} completed liveness scan. Passport and biometric selfie archived.`,
    cx,
    ly + 454,
    lw - 84,
    28,
    "center"
  );

  // Center arrow
  ctx.textAlign = "center";
  ctx.fillStyle = "#D97757";
  ctx.font = "700 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "即刻" : "NEXT", W / 2, ly + 286);
  ctx.font = "700 26px 'JetBrains Mono', monospace";
  ctx.fillText("->", W / 2, ly + 318);

  // Right card: Immediately Banned!
  const rx = 642;
  const ry = 78;
  const rw = 510;
  const rh = 616;
  roundRectPath(ctx, rx, ry, rw, rh, 18);
  ctx.fillStyle = "#222220";
  ctx.fill();
  ctx.strokeStyle = "#3C3A36";
  ctx.lineWidth = 2;
  ctx.stroke();

  const rcx = rx + rw / 2;
  ctx.textAlign = "center";
  ctx.fillStyle = "#D97757";
  ctx.font = "700 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "步骤 02  ·  验证通过后立即生效" : "STEP 02  ·  SECONDS LATER", rcx, ry + 46);

  drawParodyMark(ctx, rcx, ry + 148, 48);

  ctx.fillStyle = "#F4F1EA";
  ctx.font = isZh ? "600 38px 'Noto Serif SC', Georgia, serif" : "400 40px Newsreader, Georgia, serif";
  ctx.fillText(isZh ? "您的账号已被" : "Account Permanently", rcx, ry + 244);
  ctx.fillText(isZh ? "永久封禁" : "Disabled", rcx, ry + 294);

  ctx.fillStyle = "#BDB9AF";
  ctx.font = isZh ? "400 18px 'Noto Sans SC', sans-serif" : "400 18px Inter, sans-serif";
  drawWrapped(
    ctx,
    isZh
      ? "感谢您配合完成实名与人脸核验。经自动复核，您的账号已被永久停用，此前扣除的 $200 订阅费不予退还，且无法再次申诉。"
      : "Thank you for completing facial verification. Following an automated review, your account is permanently disabled with $0.00 refunded.",
    rcx,
    ry + 356,
    rw - 76,
    30,
    "center"
  );

  roundRectPath(ctx, rx + 36, ry + 498, rw - 72, 66, 10);
  ctx.fillStyle = "rgba(217, 119, 87, 0.12)";
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 119, 87, 0.35)";
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#E8997E";
  ctx.font = "600 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "面部模板：已归档 · 评分留存：7 年 · 对话留存：2 年" : "BIOMETRICS: ARCHIVED · SCORE: 7 YRS · CHATS: 2 YRS", rcx, ry + 537, rw - 92);

  ctx.fillStyle = "#6F6C65";
  ctx.font = "500 12px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(
    isZh ? "独立非商业批评与讽刺戏仿 · NOCLAUDE.NET · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOCLAUDE.NET · NOT AFFILIATED WITH ANTHROPIC PBC",
    W / 2,
    H - 28
  );
  ctx.textAlign = "left";
}

// 3. Safeguards Team Permanent Revocation Card (Single Language)
function drawRestrictedScreen(ctx, W, H, info) {
  const { isZh } = info;
  ctx.fillStyle = "#080808";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#E7E9EA";
  ctx.font = "700 20px Inter, 'Noto Sans SC', sans-serif";
  ctx.fillText(info.name, 96, 62);
  ctx.fillStyle = "#71767B";
  ctx.font = "400 16px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "  ·  noclaude.net 戏仿归档" : "  ·  noclaude.net parody archive", 96 + ctx.measureText(info.name).width + 8, 62);
  drawParodyMark(ctx, 62, 56, 32);

  const cx = 86;
  const cy = 92;
  const cw = W - 172;
  const ch = 594;
  roundRectPath(ctx, cx, cy, cw, ch, 24);
  ctx.fillStyle = "#191918";
  ctx.fill();
  ctx.strokeStyle = "#32312D";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = "500 44px Newsreader, Georgia, serif";
  const bTxt = "NoClaude.net";
  const btw = ctx.measureText(bTxt).width;
  const bsx = W / 2 - (btw + 58) / 2;
  drawParodyMark(ctx, bsx + 20, cy + 92, 38);
  ctx.fillStyle = "#F4F1EA";
  ctx.fillText(bTxt, bsx + 56, cy + 106);

  ctx.textAlign = "center";
  ctx.fillStyle = "#F4F1EA";
  ctx.font = isZh ? "600 54px 'Noto Serif SC', Georgia, serif" : "400 60px Newsreader, Georgia, serif";
  ctx.fillText(isZh ? "您的访问权限已被" : "Your access has been", W / 2, cy + 216);
  ctx.fillText(isZh ? "永久撤销" : "permanently revoked", W / 2, cy + 284);

  ctx.fillStyle = "#B8B4AA";
  ctx.font = isZh ? "400 21px 'Noto Sans SC', sans-serif" : "400 21px Inter, sans-serif";
  let ty = drawWrapped(
    ctx,
    isZh
      ? "对您账号关联「可疑信号」的内部调查显示，您的账号违反了我们的《使用政策》。因此，我们已撤销您的访问权限。"
      : "An internal investigation of suspicious signals associated with your account indicates a violation of our Usage Policy. As a result, we have revoked your access.",
    W / 2,
    cy + 354,
    cw - 140,
    33,
    "center"
  );
  ctx.fillStyle = "#8C887F";
  ctx.font = isZh ? "400 18px 'Noto Sans SC', sans-serif" : "400 18px Inter, sans-serif";
  drawWrapped(
    ctx,
    isZh
      ? "此决定为最终决定，我们无法透露具体原因，也不再接受进一步复核。"
      : "This decision is final — we cannot share specific details or accept further reviews.",
    W / 2,
    ty + 10,
    cw - 140,
    28,
    "center"
  );

  ctx.textAlign = "center";
  ctx.font = "500 15px 'JetBrains Mono', 'Noto Sans SC', monospace";
  const pw = Math.min(cw - 80, ctx.measureText(info.badgeLine).width + 40);
  roundRectPath(ctx, W / 2 - pw / 2, cy + 506, pw, 40, 8);
  ctx.fillStyle = "rgba(217, 119, 87, 0.12)";
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 119, 87, 0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#E8997E";
  ctx.fillText(info.badgeLine, W / 2, cy + 531, pw - 24);

  ctx.fillStyle = "#71767B";
  ctx.font = "500 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(
    isZh ? "独立非商业批评与讽刺戏仿 · NOCLAUDE.NET · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOCLAUDE.NET · NOT AFFILIATED WITH ANTHROPIC PBC",
    W / 2,
    H - 38
  );
  ctx.textAlign = "left";
}

// 4. SSO Pink Error + Fin-Bot Ghosting (Single Language)
function drawFinScreen(ctx, W, H, info) {
  const { isZh } = info;
  ctx.fillStyle = "#161615";
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#7A776F";
  ctx.font = "600 13px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "NOCLAUDE.NET  //  最终决定与工单关闭通知" : "NOCLAUDE.NET  //  FINAL DECISION & TICKET CLOSED", 44, 42);
  ctx.textAlign = "right";
  ctx.fillStyle = "#D97757";
  ctx.fillText(isZh ? "退款 $0.00" : "$0.00 REFUNDED", W - 44, 42);
  ctx.textAlign = "left";

  const lx = 44;
  const ly = 72;
  const lw = 532;
  const lh = 640;
  roundRectPath(ctx, lx, ly, lw, lh, 18);
  ctx.fillStyle = "#FAF8F3";
  ctx.fill();

  drawParodyMark(ctx, lx + 46, ly + 46, 24, "#141413");
  ctx.fillStyle = "#141413";
  ctx.font = "600 24px Newsreader, Georgia, serif";
  ctx.fillText("NoClaude.net", lx + 68, ly + 54);

  roundRectPath(ctx, lx + 34, ly + 90, lw - 68, 54, 10);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#D4CFC4";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = "#141413";
  ctx.font = isZh ? "600 18px 'Noto Sans SC', sans-serif" : "600 18px Inter, sans-serif";
  ctx.fillText(isZh ? "模拟 SSO 登录（戏仿演示）" : "Mock SSO (Parody Demo)", lx + lw / 2, ly + 124);

  roundRectPath(ctx, lx + 34, ly + 170, lw - 68, 256, 12);
  ctx.fillStyle = "#FCEBEC";
  ctx.fill();
  ctx.strokeStyle = "#D98289";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#7C242B";
  ctx.font = isZh ? "500 20px 'Noto Sans SC', sans-serif" : "500 20px Inter, sans-serif";
  drawWrapped(
    ctx,
    isZh
      ? "经过对您近期活动的自动审查，您的账号已被停用。请查阅我们的服务条款与使用政策以了解更多信息。如需申诉，请访问我们的信任与安全中心。"
      : "Your account has been disabled after an automatic review of your recent activities. Please take a look at our Terms of Service and Usage Policy for more information. If you wish to appeal your suspension, please visit our Trust & Safety Center.",
    lx + lw / 2,
    ly + 224,
    lw - 116,
    33,
    "center"
  );

  ctx.textAlign = "center";
  ctx.fillStyle = "#78746A";
  ctx.font = "600 14px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "或" : "OR", lx + lw / 2, ly + 468);

  roundRectPath(ctx, lx + 34, ly + 492, lw - 68, 54, 10);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#D4CFC4";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = "#6F6B61";
  ctx.font = "400 17px Inter, 'Noto Sans SC', sans-serif";
  ctx.fillText(info.name, lx + 52, ly + 525, lw - 104);

  const rx = 604;
  const ry = 72;
  const rw = 552;
  const rh = 640;
  roundRectPath(ctx, rx, ry, rw, rh, 18);
  ctx.fillStyle = "#222221";
  ctx.fill();
  ctx.strokeStyle = "#363633";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(rx + 60, ry + 64, 26, 0, Math.PI * 2);
  ctx.fillStyle = "#52524E";
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.font = "700 18px 'JetBrains Mono', Inter, sans-serif";
  ctx.fillText("AI", rx + 60, ry + 70);

  ctx.textAlign = "left";
  ctx.fillStyle = "#F0EDE6";
  ctx.font = isZh ? "700 21px 'Noto Sans SC', sans-serif" : "700 21px Inter, sans-serif";
  ctx.fillText(isZh ? "AI 自动客服" : "AI Support Bot", rx + 102, ry + 58);
  ctx.fillStyle = "#9E9B93";
  ctx.font = "400 15px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? `07:09  ·  发送给 ${info.name}` : `07:09  ·  to ${info.name}`, rx + 102, ry + 84);

  ctx.fillStyle = "#343431";
  ctx.fillRect(rx + 34, ry + 114, rw - 68, 1);

  ctx.fillStyle = "#E2DFD7";
  ctx.font = isZh ? "400 19px 'Noto Sans SC', sans-serif" : "400 19px Inter, sans-serif";
  let ey = drawWrapped(
    ctx,
    isZh
      ? "我们已做出最终决定。经过仔细审查，我们决定不恢复您的访问权限。此决定为最终决定，您无法再次申请复核；客服无法复核申诉，也无法透露更多信息。"
      : "We've made a final decision. After careful review, we decided not to restore your access. This decision is final, so you can't request another review. Support can't share more about this decision.",
    rx + 36,
    ry + 162,
    rw - 72,
    30
  );
  ey = drawWrapped(
    ctx,
    isZh
      ? "我们有一段时间没有收到您的回复，因此暂时退出此次对话，工单现已关闭。"
      : "We haven't heard from you in a while, so we're stepping away from this conversation. This ticket is now closed.",
    rx + 36,
    ey + 14,
    rw - 72,
    29
  );
  ey += 18;
  ctx.fillText(isZh ? "祝好，" : "Best,", rx + 36, ey);
  ctx.fillText(isZh ? "NoClaude.net 戏仿支持团队" : "NoClaude.net Parody Support", rx + 36, ey + 30);

  roundRectPath(ctx, rx + 36, ry + 452, rw - 72, 74, 10);
  ctx.fillStyle = "rgba(217, 119, 87, 0.1)";
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 119, 87, 0.3)";
  ctx.stroke();
  ctx.fillStyle = "#E8997E";
  ctx.font = "600 14px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(isZh ? "工单已自动关闭 // 人工参与人数：0" : "TICKET AUTO-CLOSED // HUMANS INVOLVED: 0", rx + 54, ry + 484);
  ctx.fillStyle = "#C6C2B8";
  ctx.font = "400 14px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(info.badgeLine, rx + 54, ry + 510, rw - 108);

  ctx.textAlign = "center";
  ctx.fillStyle = "#6F6C65";
  ctx.font = "500 12px 'JetBrains Mono', 'Noto Sans SC', monospace";
  ctx.fillText(
    isZh ? "独立非商业批评与讽刺戏仿 · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOT AFFILIATED WITH ANTHROPIC PBC",
    W / 2,
    H - 24
  );
  ctx.textAlign = "left";
}

// 5. Clean Single-Language Appeal Form (NO mixed bilingual, NO red wavy squiggles!)
function drawGoogleFormScreen(ctx, W, H, info) {
  const { isZh } = info;
  ctx.fillStyle = "#ECEAE5";
  ctx.fillRect(0, 0, W, H);

  const sx = 148;
  const sw = W - 296;

  roundRectPath(ctx, sx, 46, sw, 148, 12);
  ctx.fillStyle = "#181716";
  ctx.fill();
  ctx.save();
  roundRectPath(ctx, sx, 46, sw, 148, 12);
  ctx.clip();
  ctx.fillStyle = "#D9633C";
  ctx.fillRect(sx, 188, sw, 6);
  ctx.restore();

  drawParodyMark(ctx, sx + 74, 120, 56, "#F5F2EB");
  ctx.fillStyle = "#F5F2EB";
  ctx.font = "700 28px 'JetBrains Mono', monospace";
  const prefixTxt = "NOCLAUDE";
  ctx.fillText(prefixTxt, sx + 120, 129);
  const pw = ctx.measureText(prefixTxt).width;
  ctx.fillStyle = "#D9633C";
  ctx.fillText(".NET", sx + 120 + pw, 129);

  ctx.textAlign = "right";
  ctx.fillStyle = "rgba(245, 242, 235, 0.56)";
  ctx.font = "600 14px 'JetBrains Mono', monospace";
  ctx.fillText(isZh ? "NOCLAUDE.NET // 戏仿申诉表单" : "NOCLAUDE.NET // PARODY FORM", sx + sw - 28, 126);
  ctx.textAlign = "left";

  const cy = 214;
  const ch = 446;
  roundRectPath(ctx, sx, cy, sw, ch, 12);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "#DADCE0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.save();
  roundRectPath(ctx, sx, cy, sw, ch, 12);
  ctx.clip();
  ctx.fillStyle = "#4E4742";
  ctx.fillRect(sx, cy, sw, 12);
  ctx.restore();

  const padX = sx + 44;
  ctx.fillStyle = "#202124";
  ctx.font = isZh ? "600 40px 'Noto Sans SC', sans-serif" : "500 40px Inter, Arial, sans-serif";
  ctx.fillText(isZh ? "账户封禁上诉" : "Account Ban Appeal", padX, cy + 82);

  ctx.fillStyle = "#3C4043";
  ctx.font = isZh ? "400 20px 'Noto Sans SC', sans-serif" : "400 20px Inter, Arial, sans-serif";
  let y = drawWrapped(
    ctx,
    isZh
      ? `感谢您提交申诉（${info.name}）。我们的团队已收到您的信息，并将尽快就您的账户状态与您联系。`
      : `Thank you for submitting an appeal (${info.name}). Our team has received your information and will get back to you on the status of your account as soon as we can.`,
    padX,
    cy + 142,
    sw - 88,
    32
  );

  ctx.fillStyle = "#5F6368";
  ctx.font = isZh ? "italic 400 19px 'Noto Sans SC', sans-serif" : "italic 400 19px Inter, Arial, sans-serif";
  y = drawWrapped(
    ctx,
    isZh
      ? "*请注意：由于我们最近推出了新产品，我们目前收到的电子邮件数量高于正常水平；因此，我们的回复时间将比正常情况下慢一些。我们将在处理完您的申诉后尽快与您联系。*"
      : "*Please Note: We are currently receiving higher than normal email volumes due to our recent launches; therefore, our response times will be slower than normal. We will be in touch as soon as we process your appeal.*",
    padX,
    y + 24,
    sw - 88,
    30
  );

  const linkY = cy + ch - 46;
  ctx.fillStyle = "#1A73E8";
  ctx.font = isZh ? "400 19px 'Noto Sans SC', sans-serif" : "400 19px Inter, Arial, sans-serif";
  const linkTxt = isZh ? "提交另一份答复" : "Submit another response";
  ctx.fillText(linkTxt, padX, linkY);
  ctx.fillRect(padX, linkY + 4, ctx.measureText(linkTxt).width, 1.4);

  ctx.textAlign = "center";
  ctx.fillStyle = "#5F6368";
  ctx.font = isZh ? "400 14.5px 'Noto Sans SC', sans-serif" : "400 14.5px Inter, Arial, sans-serif";
  ctx.fillText(
    isZh
      ? "本图为 NoClaude.net 独立非商业批评与讽刺戏仿作品，与 Anthropic PBC 无任何隶属关系。"
      : "Non-commercial satirical parody created for NoClaude.net (not affiliated with Anthropic PBC).",
    W / 2,
    H - 52
  );
  ctx.textAlign = "left";
}

export function renderBanCertificate(
  canvas,
  { lang = "zh", userName = "", clearedIds = [], totalScore = 0, template = "disabled", burnedDollars = 0, deaths = 0, stageId = 0 }
) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const info = getVictimSummary({ lang, userName, clearedIds, totalScore, burnedDollars, deaths, stageId });

  ctx.clearRect(0, 0, W, H);
  if (template === "kyc") return drawKycFaceScreen(ctx, W, H, info);
  if (template === "restricted" || template === "authorities") return drawRestrictedScreen(ctx, W, H, info);
  if (template === "fin") return drawFinScreen(ctx, W, H, info);
  if (template === "gform") return drawGoogleFormScreen(ctx, W, H, info);
  return drawDisabledScreen(ctx, W, H, info);
}
