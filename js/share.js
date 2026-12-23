// =========================================================
// NOCLAUDE.NET — Frictionless Zero-Backend Viral Share Helper
// Zero emojis. Idiomatic ZH & US-EN share copy + X intent +
// clipboard PNG & text helpers with graceful fallbacks.
// =========================================================

import { WORLDS_META } from "./i18n.js?v=20261223k";

export const SITE_URL = "https://noclaude.net";

export function buildShareText({
  lang = "zh",
  stageId = 0,
  burnedDollars = 200,
  deaths = 0,
  bannedByTrap = false,
  clearedCount = 0
} = {}) {
  const isZh = lang === "zh";
  const meta = stageId >= 1 && stageId <= 5 ? WORLDS_META[stageId - 1] : null;
  const shareUrl = `${SITE_URL}/?lang=${isZh ? "zh" : "en"}`;

  if (bannedByTrap) {
    if (isZh) {
      const stageBit = meta ? `在第 0${meta.id} 关（${meta.zh.role}）` : "";
      return `刚${stageBit}给「AI 安全」累计捐了 $${burnedDollars}，老实刷完人脸活体 100% 通过，下一秒照样永久封号（退款 $0.00）。来测测你能躲过几个红线暗坑：${shareUrl}`;
    }
    const stageBit = meta ? ` in Stage 0${meta.id} (${meta.en.role})` : "";
    return `Burned $${burnedDollars} for "AI Safety"${stageBit}, passed facial KYC 100%, and still got permanently banned seconds later ($0.00 refunded). Try walking the 5 traps yourself: ${shareUrl}`;
  }

  if (meta) {
    if (isZh) {
      return `踩坑 ${deaths} 次终于躲过第 0${meta.id} 关（${meta.zh.role}）全部暗坑——结果系统还是以「可疑信号」永久封了我的号（退款 $0.00）。来看看 NoClaude.net：${shareUrl}`;
    }
    const fallWord = deaths === 1 ? "fall" : "falls";
    return `Survived Stage 0${meta.id} (${meta.en.role}) after ${deaths} ${fallWord} — and still got permanently banned over undisclosed "suspicious signals" ($0.00 refunded). Play NoClaude.net: ${shareUrl}`;
  }

  if (isZh) {
    const prog = clearedCount > 0 ? `已通关 ${clearedCount}/5 关，` : "";
    return `为了 AI 安全，先把你封了。${prog}交完 $200、扫完人脸，收获「最终决定」与 $0.00 退款——NoClaude.net 讽刺档案与 5 关红线暗坑：${shareUrl}`;
  }
  const prog = clearedCount > 0 ? `Cleared ${clearedCount}/5 stages, ` : "";
  return `For "AI Safety." You're banned. ${prog}Paid $200, passed Face KYC, got permanently disabled ($0.00 refunded). Explore the satirical archive & 5 trap stages: ${shareUrl}`;
}

export function openXShare(text) {
  const url = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function flashButtonLabel(btn, nextLabel, ms = 1800) {
  if (!btn) return;
  if (!btn._flashing) {
    btn._origLabel = btn.textContent;
  }
  btn._flashing = true;
  btn.textContent = nextLabel;
  clearTimeout(btn._flashTimer);
  btn._flashTimer = setTimeout(() => {
    btn._flashing = false;
    const lang = document.documentElement.lang === "zh-CN" ? "zh" : "en";
    if (btn.dataset && btn.dataset[lang]) {
      btn.textContent = btn.dataset[lang];
    } else if (btn._origLabel) {
      btn.textContent = btn._origLabel;
    }
    delete btn._origLabel;
  }, ms);
}

export async function copyShareText(text, btn, lang = "zh") {
  const isZh = lang === "zh";
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    flashButtonLabel(btn, isZh ? "已复制文案" : "Copied");
    return true;
  } catch (_) {
    flashButtonLabel(btn, isZh ? "复制失败" : "Copy Failed");
    return false;
  }
}

export async function shareToXWithImage({
  canvas,
  text,
  btn,
  lang = "zh",
  filename = "noclaude-net-ban.png"
} = {}) {
  const isZh = lang === "zh";

  // 1) Mobile browsers with Web Share Level 2: attach real PNG + text directly to OS share sheet!
  if (canvas && typeof File !== "undefined" && navigator.share && navigator.canShare) {
    try {
      const probe = new File([""], filename, { type: "image/png" });
      if (navigator.canShare({ files: [probe] })) {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (blob) {
          const file = new File([blob], filename, { type: "image/png" });
          await navigator.share({ files: [file], text });
          return true;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return false;
    }
  }

  // 2) Desktop: kick off clipboard PNG write synchronously (preserves user gesture & avoids popup blockers)
  if (canvas && typeof ClipboardItem !== "undefined" && navigator.clipboard && navigator.clipboard.write) {
    try {
      const blobPromise = new Promise((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/png");
      });
      navigator.clipboard
        .write([new ClipboardItem({ "image/png": blobPromise })])
        .then(() => {
          flashButtonLabel(btn, isZh ? "图已复制，进 X 直接粘贴" : "PNG Copied — Paste in X", 3200);
        })
        .catch(() => {});
    } catch (_) {}
  }

  openXShare(text);
  return true;
}

export async function copyCanvasPng(canvas, btn, lang = "zh", fallbackFilename = "noclaude-net-ban.png") {
  const isZh = lang === "zh";
  if (!canvas) return false;
  try {
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard && navigator.clipboard.write) {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (blob) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        flashButtonLabel(btn, isZh ? "已复制图片" : "Image Copied");
        return true;
      }
    }
  } catch (_) {
    // Fall through cleanly to direct PNG download when clipboard image write is blocked
  }
  const link = document.createElement("a");
  link.download = fallbackFilename;
  link.href = canvas.toDataURL("image/png");
  link.click();
  flashButtonLabel(btn, isZh ? "已下载图片" : "PNG Saved");
  return false;
}
