// =========================================================
// NOCLAUDE.NET — High-DPI Claude-UI Trap Stage Launcher
// Includes the Evil Interactive KYC Modal (3 falls OR fake
// KYC shortcut -> polite scan -> instant rejection ->
// authentic parody Ban Screen -> "Pay $200 for new account").
// =========================================================

import { WORLDS_META, loadProgress, saveProgress } from "../i18n.js?v=20261223k";
import { renderBanCertificate } from "../certificate.js?v=20261223k";
import { buildShareText, openXShare, copyShareText, copyCanvasPng, shareToXWithImage } from "../share.js?v=20261223k";
import { chipSfx } from "./audio.js?v=20261223f";
import { renderBanScreen } from "./banscreens.js?v=20261223f";
import { createClaudeTrapStage, LOGICAL_W, LOGICAL_H } from "../game/trap-engine.js?v=20261223f";

function bootPlayPage() {
  if (typeof document === "undefined") return;
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function syncCanvasDpr() {
    const dpr = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1);
    canvas.width = Math.round(LOGICAL_W * dpr);
    canvas.height = Math.round(LOGICAL_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  syncCanvasDpr();

  const state = loadProgress();
  const params = new URLSearchParams(window.location.search);
  let currentStageId = Math.max(1, Math.min(5, Number(params.get("world")) || 1));

  const playAppEl = document.getElementById("playApp");
  const worldTabsEl = document.getElementById("worldTabs");
  const kycOverlay = document.getElementById("kycOverlay");
  const holdOverlay = document.getElementById("holdOverlay");
  const clearOverlay = document.getElementById("clearOverlay");
  const controlsHint = document.getElementById("controlsHint");

  function syncViewportVars() {
    const vv = window.visualViewport;
    const vw = Math.round(vv ? vv.width : window.innerWidth);
    const vh = Math.round(vv ? vv.height : window.innerHeight);
    document.documentElement.style.setProperty("--vp-w", `${vw}px`);
    document.documentElement.style.setProperty("--vp-h", `${vh}px`);
  }
  syncViewportVars();
  window.addEventListener("resize", syncViewportVars);
  window.addEventListener("orientationchange", () => setTimeout(syncViewportVars, 80));
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncViewportVars);
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (playAppEl) playAppEl.classList.toggle("overlay-active", nextMode !== "playing");
    if (nextMode !== "playing") releaseAllControls();
  }

  const STAGE_DEFAULT_TPL = ["restricted", "disabled", "gform", "fin", "restricted"];
  let game = null;
  let mode = "playing"; // playing | kyc | hold | clear
  let pendingKycInfo = null;
  let certTemplate = "disabled";
  let burnedDollars = 200; // Initial $200 subscription already charged!
  let lastRunContext = { stageId: 1, deaths: 0, bannedByTrap: false, result: null, overrideScreen: null };
  let sfxOn = true;
  let kycTimers = [];
  let lastTs = 0;

  const keys = new Set();
  const touchState = { left: false, right: false, jump: false };
  let jumpQueued = false;
  let dpadTouchId = null;
  let jumpTouchId = null;
  let prev = { left: false, right: false, up: false, jump: false };

  function clearKycTimers() {
    kycTimers.forEach((id) => clearTimeout(id));
    kycTimers = [];
  }

  function renderTabs() {
    worldTabsEl.innerHTML = WORLDS_META.map((w) => {
      const done = state.cleared.includes(w.slug);
      return `<button type="button" class="world-tab ${w.id === currentStageId ? "active" : ""} ${done ? "cleared" : ""}" data-wid="${w.id}">0${w.id}</button>`;
    }).join("");
    worldTabsEl.querySelectorAll(".world-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        chipSfx.blip();
        loadStage(Number(btn.dataset.wid));
      });
    });

    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    if (game) {
      controlsHint.textContent = state.lang === "zh" ? game.controlsZh : game.controlsEn;
    }
    document.title = state.lang === "zh" ? "NoClaude.net — 红线暗坑闯关" : 'NoClaude.net — "AI Safety" Obstacle Course';
    document.getElementById("langBtn").textContent = state.lang === "zh" ? "EN" : "中文";
    const rotLangBtn = document.getElementById("rotateLangBtn");
    if (rotLangBtn) rotLangBtn.textContent = state.lang === "zh" ? "Switch to English" : "切换中文";
    document.getElementById("sfxBtn").textContent =
      state.lang === "zh" ? (sfxOn ? "音效 开" : "音效 关") : sfxOn ? "SFX ON" : "SFX OFF";
    const certNameIn = document.getElementById("certName");
    if (certNameIn) {
      certNameIn.placeholder = state.lang === "zh" ? "匿名人类 #11428905" : "Anonymous Human #11428905";
    }
    document.querySelectorAll("[data-zh][data-en]").forEach((el) => {
      el.textContent = state.lang === "zh" ? el.dataset.zh : el.dataset.en;
    });
    document.querySelectorAll('a[href^="./index.html"]').forEach((a) => {
      a.setAttribute("href", `./index.html?lang=${state.lang}`);
    });
  }

  function buildPersonaOvalSvg() {
    const ticks = [];
    const total = 24;
    for (let i = 0; i < total; i++) {
      const a = (i / total) * Math.PI * 2 - Math.PI / 2;
      const x1 = (60 + Math.cos(a) * 46).toFixed(1);
      const y1 = (70 + Math.sin(a) * 58).toFixed(1);
      const x2 = (60 + Math.cos(a) * 53).toFixed(1);
      const y2 = (70 + Math.sin(a) * 65).toFixed(1);
      ticks.push(`<line class="ring-tick" data-tick="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
    }
    return `<svg class="persona-svg scanning" id="kycPersonaSvg" viewBox="0 0 120 140" width="120" height="138" aria-hidden="true">
      <defs>
        <radialGradient id="playCamVig" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stop-color="#2c2b28"/>
          <stop offset="100%" stop-color="#141413"/>
        </radialGradient>
        <clipPath id="playOvalClip"><ellipse cx="60" cy="70" rx="41" ry="52"/></clipPath>
      </defs>
      <ellipse cx="60" cy="70" rx="41" ry="52" fill="url(#playCamVig)"/>
      <g clip-path="url(#playOvalClip)">
        <path class="bio-silhouette" d="M60 36 C49 36, 42 45, 42 57 C42 68, 49 77, 60 77 C71 77, 78 68, 78 57 C78 45, 71 36, 60 36 Z M26 124 C29 97, 43 86, 60 86 C77 86, 91 97, 94 124 Z" fill="rgba(244,241,234,0.14)" stroke="rgba(244,241,234,0.44)" stroke-width="1.3"/>
        <ellipse cx="60" cy="70" rx="34" ry="44" fill="none" stroke="rgba(244,241,234,0.22)" stroke-width="1" stroke-dasharray="3 4"/>
      </g>
      <g class="ring-ticks">${ticks.join("")}</g>
    </svg>`;
  }

  // =========================================================
  // ICE-COLD PERSONA-STYLE IDENTITY VERIFICATION FLOW
  // Zero cheesy joke checkboxes. Deadpan clinical UI:
  // "Verify your identity" -> 24-tick oval scan ->
  // Emerald "Identity verified · Restoring account..." ->
  // HARD CUT straight to pitch-dark Account Disabled!
  // =========================================================
  function showAccountHoldOverlay(info) {
    clearKycTimers();
    pendingKycInfo = info;
    setMode("hold");
    kycOverlay.classList.add("hidden");
    const isZh = state.lang === "zh";

    holdOverlay.innerHTML = `
      <div class="hold-banner" role="button" tabindex="0">
        <div>
          <strong>${isZh ? "账户异常 · 已被暂时冻结（On Hold）" : "Account on hold · Unusual activity detected"}</strong>
          <div>${isZh ? "当前无法继续操作，点击此处完成身份验证以恢复使用。" : "Access paused. Tap anywhere here to verify your identity."}</div>
        </div>
        <span class="hold-cta">${isZh ? "立即验证 ->" : "Verify ->"}</span>
      </div>
    `;
    holdOverlay.classList.remove("hidden");
  }

  holdOverlay.addEventListener("click", () => {
    if (mode !== "hold") return;
    chipSfx.blip();
    holdOverlay.classList.add("hidden");
    openEvilKycModal(pendingKycInfo || { banScreen: "disabled" });
  });

  function openEvilKycModal(info) {
    clearKycTimers();
    pendingKycInfo = info;
    holdOverlay.classList.add("hidden");
    setMode("kyc");
    const isZh = state.lang === "zh";

    kycOverlay.innerHTML = `
      <div class="kyc-card">
        <button type="button" class="kyc-close-btn" id="kycCloseBtn" aria-label="Close">×</button>
        <div class="kyc-eyebrow mono" id="kycEyebrow">
          ${isZh ? "身份核验" : "IDENTITY VERIFICATION"}
        </div>
        <h3 id="kycHeading">${isZh ? "请验证身份以继续使用" : "Verify your identity to continue"}</h3>

        <div id="kycIntroArea">
          <p class="kyc-lead">
            ${
              isZh
                ? "在恢复您的账号访问权限前，我们需要通过一次简短的人脸核验确认您的真实身份。"
                : "Before restoring your account, please complete a quick facial liveness check."
            }
          </p>
          <button type="button" class="kyc-submit-btn" id="kycSubmitBtn">
            ${isZh ? "开始人脸验证" : "Start Face Check"}
          </button>
          <div class="kyc-footnote mono">${isZh ? "预计耗时 3 秒" : "Takes about 3 seconds"}</div>
        </div>

        <div id="kycReviewArea" class="hidden">
          <div class="kyc-face-stage">
            <div class="kyc-face-oval" id="kycFaceOval">
              ${buildPersonaOvalSvg()}
              <span class="cam-badge mono">CAM</span>
            </div>
            <div class="kyc-dir-cue mono" id="kycDirCue"></div>
          </div>
          <div class="kyc-status" id="kycStatus"></div>
        </div>
      </div>
    `;
    kycOverlay.classList.remove("hidden");

    kycOverlay.querySelector("#kycCloseBtn").addEventListener("click", () => {
      chipSfx.blip();
      showAccountHoldOverlay(info);
    });

    const submitBtn = kycOverlay.querySelector("#kycSubmitBtn");
    submitBtn.addEventListener("click", () => {
      chipSfx.blip();
      kycOverlay.querySelector("#kycIntroArea").classList.add("hidden");
      kycOverlay.querySelector("#kycReviewArea").classList.remove("hidden");

      const heading = kycOverlay.querySelector("#kycHeading");
      const oval = kycOverlay.querySelector("#kycFaceOval");
      const svg = kycOverlay.querySelector("#kycPersonaSvg");
      const dirCue = kycOverlay.querySelector("#kycDirCue");
      const ticks = [...kycOverlay.querySelectorAll(".ring-tick")];
      const status = kycOverlay.querySelector("#kycStatus");

      const setRing = (litCount, cls) => {
        if (svg) svg.setAttribute("class", `persona-svg ${cls}`);
        ticks.forEach((t, i) => t.classList.toggle("lit", i < litCount));
      };

      // Step 1: Center face
      heading.textContent = isZh ? "请正视取景框" : "Center your face";
      setRing(6, "scanning");
      dirCue.textContent = isZh ? "保持不动" : "HOLD STILL";
      status.textContent = isZh ? "正在检测面部位置…" : "Aligning face...";

      // Step 2: Turn left
      kycTimers.push(
        setTimeout(() => {
          oval.classList.add("tilt-left");
          setRing(14, "scanning");
          heading.textContent = isZh ? "请缓慢向左转头" : "Slowly turn left";
          dirCue.textContent = "<-";
          status.textContent = "";
        }, 550)
      );

      // Step 3: Turn right
      kycTimers.push(
        setTimeout(() => {
          oval.classList.remove("tilt-left");
          oval.classList.add("tilt-right");
          setRing(21, "scanning");
          heading.textContent = isZh ? "请缓慢向右转头" : "Slowly turn right";
          dirCue.textContent = "->";
        }, 1100)
      );

      // Step 4: Calm emerald green relief — "Verified · Restoring your account..."
      kycTimers.push(
        setTimeout(() => {
          oval.classList.remove("tilt-right");
          setRing(24, "verified");
          heading.textContent = isZh ? "身份核验已通过" : "Identity verified";
          dirCue.textContent = "100%";
          status.classList.add("verified");
          status.textContent = isZh ? "正在恢复您的账号权限…" : "Restoring your access...";
          chipSfx.checkpoint();
        }, 1600)
      );

      // Step 5: HARD, COLD, INSTANT CUT STRAIGHT TO ACCOUNT DISABLED!
      kycTimers.push(
        setTimeout(() => {
          kycOverlay.classList.add("hidden");
          showParodyBanFinale(
            {
              bannedByTrap: true,
              banScreen: info.banScreen || "disabled",
              note: isZh
                ? `面部几何模板已归档 · 风控评分留存 7 年 · 对话留存 2 年 · 累计「公益捐赠」$${burnedDollars}`
                : `Biometrics on file · Risk score 7 yrs · Chats 2 yrs · "Donations": $${burnedDollars}`
            },
            null,
            false
          );
        }, 2550)
      );
    });
  }

  function showParodyBanFinale(result, overrideScreen = null, markCleared = true) {
    clearKycTimers();
    kycOverlay.classList.add("hidden");
    holdOverlay.classList.add("hidden");
    setMode("clear");
    const meta = WORLDS_META[currentStageId - 1];
    const nextId = currentStageId < 5 ? currentStageId + 1 : 1;
    const isZh = state.lang === "zh";

    if (markCleared) {
      if (!state.cleared.includes(meta.slug)) state.cleared.push(meta.slug);
      const pts = Math.round(result?.score || 1000);
      if ((state.scores[meta.slug] || 0) < pts) state.scores[meta.slug] = pts;
      saveProgress(state);
      renderTabs();
    }

    const screenType = overrideScreen || result?.banScreen || "disabled";
    lastRunContext = {
      stageId: currentStageId,
      deaths: Number(result?.deaths || 0),
      bannedByTrap: Boolean(result?.bannedByTrap),
      result,
      overrideScreen
    };
    let retryLabel;
    if (result?.bannedByTrap) {
      if (burnedDollars <= 200) {
        retryLabel = isZh ? "再做一次「慈善」（$200）" : 'Donate Another $200 to "AI Safety"';
      } else if (burnedDollars <= 400) {
        retryLabel = isZh ? "换张卡，再捐 $200 支持「AI 安全」" : 'New Card · Another $200 "Donation"';
      } else if (burnedDollars <= 600) {
        retryLabel = isZh ? "已捐 $600，继续赞助「人类未来」" : '$600 Burned · Fund "Humanity"';
      } else {
        retryLabel = isZh ? `已捐 $${burnedDollars}，再花 $200 买两小时` : `$${burnedDollars} Burned · Buy 2 More Hours`;
      }
    } else {
      retryLabel = isZh ? "重玩本关" : "REPLAY";
    }

    const actionsHtml = `
      <button type="button" class="dock-btn primary" id="finRetryBtn">${retryLabel}</button>
      <button type="button" class="dock-btn" id="finNextBtn">${isZh ? `下一关 0${nextId} ->` : `NEXT 0${nextId} ->`}</button>
      <button type="button" class="dock-btn" id="finShareXBtn">${isZh ? "发到 X" : "POST ON X"}</button>
      <button type="button" class="dock-btn" id="finCertBtn">${isZh ? "战绩封号图" : "BAN PNG"}</button>
    `;

    clearOverlay.innerHTML = renderBanScreen(screenType, {
      lang: state.lang,
      customNote: result?.note || "",
      reasonBanner: result?.reasonBanner || "",
      actionsHtml
    });
    clearOverlay.classList.remove("hidden");
    chipSfx.banStamp();

    clearOverlay.querySelectorAll('[data-ban-act="tos"]').forEach((el) => {
      el.addEventListener("click", () => {
        showParodyBanFinale(result, "gform", markCleared);
      });
    });
    clearOverlay.querySelectorAll('[data-ban-act="resubmit"]').forEach((el) => {
      el.addEventListener("click", () => {
        showParodyBanFinale(result, "fin", markCleared);
      });
    });
    clearOverlay.querySelector('[data-ban-act="faceScan"]')?.addEventListener("click", () => {
      clearOverlay.classList.add("hidden");
      openEvilKycModal({ trigger: "kyc_shortcut", banScreen: "kyc" });
    });
    clearOverlay.querySelector("#finRetryBtn").addEventListener("click", () => {
      chipSfx.blip();
      if (result?.bannedByTrap && game) {
        burnedDollars += 200;
        clearOverlay.classList.add("hidden");
        setMode("playing");
        game.resumeWithNewAccount(burnedDollars);
      } else {
        loadStage(currentStageId);
      }
    });
    clearOverlay.querySelector("#finNextBtn").addEventListener("click", () => {
      chipSfx.blip();
      loadStage(nextId);
    });
    clearOverlay.querySelector("#finShareXBtn")?.addEventListener("click", (e) => {
      chipSfx.blip();
      certTemplate = screenType;
      drawCertCanvas();
      shareToXWithImage({
        canvas: document.getElementById("certCanvas"),
        text: buildShareText({
          lang: state.lang,
          stageId: currentStageId,
          burnedDollars,
          deaths: lastRunContext.deaths,
          bannedByTrap: lastRunContext.bannedByTrap,
          clearedCount: state.cleared.length
        }),
        btn: e.currentTarget,
        lang: state.lang,
        filename: `noclaude-net-${screenType}-s0${currentStageId}.png`
      });
    });
    clearOverlay.querySelector("#finCertBtn").addEventListener("click", () => openCert(screenType));
  }

  function loadStage(id) {
    clearKycTimers();
    currentStageId = Math.max(1, Math.min(5, id));
    const url = new URL(window.location.href);
    url.searchParams.set("world", String(currentStageId));
    url.searchParams.set("lang", state.lang);
    window.history.replaceState({}, "", url);

    kycOverlay.classList.add("hidden");
    holdOverlay.classList.add("hidden");
    clearOverlay.classList.add("hidden");
    pendingKycInfo = null;
    game = createClaudeTrapStage(currentStageId, state.lang, burnedDollars);
    setMode("playing");
    renderTabs();
  }

  const certModalEl = document.getElementById("certModal");
  const isCertModalOpen = () => certModalEl && !certModalEl.classList.contains("hidden");

  function releaseAllControls() {
    keys.clear();
    dpadTouchId = null;
    jumpTouchId = null;
    jumpQueued = false;
    touchState.left = false;
    touchState.right = false;
    touchState.jump = false;
    document.querySelectorAll(".pad-btn.pressed").forEach((b) => b.classList.remove("pressed"));
  }

  window.addEventListener("blur", releaseAllControls);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) releaseAllControls();
  });

  window.addEventListener("keydown", (e) => {
    if (e.code === "Escape" && isCertModalOpen()) {
      certModalEl.classList.add("hidden");
      return;
    }
    if (isCertModalOpen()) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    if (e.code === "Escape" && mode === "kyc") {
      chipSfx.blip();
      showAccountHoldOverlay(pendingKycInfo || { banScreen: "disabled" });
      return;
    }
    if (mode === "hold" && ["ArrowLeft", "ArrowRight", "ArrowUp", "KeyA", "KeyD", "KeyW", "Space", "Enter"].includes(e.code)) {
      chipSfx.blip();
      holdOverlay.classList.add("hidden");
      openEvilKycModal(pendingKycInfo || { banScreen: "disabled" });
      return;
    }
    if (e.code === "KeyR" && mode === "playing") {
      loadStage(currentStageId);
      return;
    }
    keys.add(e.code);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));

  const dpadGroup = document.getElementById("dpadGroup");
  const leftBtn = document.querySelector('.pad-btn[data-act="left"]');
  const rightBtn = document.querySelector('.pad-btn[data-act="right"]');
  const jumpBtn = document.querySelector('.pad-btn[data-act="jump"]');

  // Block iOS Safari / WeChat WKWebView long-press selection, callout menu, & pinch zoom
  const isEditable = (el) => el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
  document.addEventListener("contextmenu", (e) => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener("selectstart", (e) => {
    if (!isEditable(e.target)) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => e.preventDefault());
  document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (mode === "playing") {
        e.preventDefault();
        try { window.getSelection?.()?.removeAllRanges?.(); } catch (_) {}
      }
    },
    { passive: false }
  );
  canvas.addEventListener(
    "touchmove",
    (e) => {
      if (mode === "playing") e.preventDefault();
    },
    { passive: false }
  );

  const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;

  // Rock-solid multi-touch thumb-slide D-Pad (native TouchEvents on mobile + Pointer fallback on desktop)
  if (dpadGroup && leftBtn && rightBtn) {
    let dpadMouseDown = false;
    const setDpadDir = (dir) => {
      touchState.left = dir === "left";
      touchState.right = dir === "right";
      leftBtn.classList.toggle("pressed", dir === "left");
      rightBtn.classList.toggle("pressed", dir === "right");
    };
    const resolveDir = (clientX, clientY) => {
      const lr = leftBtn.getBoundingClientRect();
      const rr = rightBtn.getBoundingClientRect();
      // In CSS 90deg forced-landscape, horizontal axis maps along screen Y!
      if (document.body.classList.contains("force-landscape")) {
        const midY = (lr.bottom + rr.top) / 2;
        return clientY < midY ? "left" : "right";
      }
      const midX = (lr.right + rr.left) / 2;
      return clientX < midX ? "left" : "right";
    };

    const findTouch = (list, id) => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].identifier === id) return list[i];
      }
      return null;
    };

    dpadGroup.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        try { window.getSelection?.()?.removeAllRanges?.(); } catch (_) {}
        const t = e.changedTouches[0];
        if (!t) return;
        dpadTouchId = t.identifier;
        setDpadDir(resolveDir(t.clientX, t.clientY));
      },
      { passive: false }
    );
    dpadGroup.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
        if (dpadTouchId === null) return;
        const t = findTouch(e.touches, dpadTouchId);
        if (t) setDpadDir(resolveDir(t.clientX, t.clientY));
      },
      { passive: false }
    );
    const endTouchDpad = (e) => {
      e.preventDefault();
      if (dpadTouchId === null) return;
      if (findTouch(e.changedTouches, dpadTouchId)) {
        // If another thumb is still down on the D-pad, hand off cleanly instead of stopping dead
        const fallback = e.targetTouches && e.targetTouches.length > 0 ? e.targetTouches[0] : null;
        if (fallback) {
          dpadTouchId = fallback.identifier;
          setDpadDir(resolveDir(fallback.clientX, fallback.clientY));
        } else {
          dpadTouchId = null;
          setDpadDir(null);
        }
      }
    };
    dpadGroup.addEventListener("touchend", endTouchDpad, { passive: false });
    dpadGroup.addEventListener("touchcancel", endTouchDpad, { passive: false });

    if (!hasTouch) {
      dpadGroup.addEventListener("mousedown", (e) => {
        e.preventDefault();
        dpadMouseDown = true;
        setDpadDir(resolveDir(e.clientX, e.clientY));
      });
      window.addEventListener("mousemove", (e) => {
        if (!dpadMouseDown) return;
        setDpadDir(resolveDir(e.clientX, e.clientY));
      });
      window.addEventListener("mouseup", () => {
        if (!dpadMouseDown) return;
        dpadMouseDown = false;
        setDpadDir(null);
      });
    }
  }

  if (jumpBtn) {
    const setJump = (down) => {
      touchState.jump = down;
      if (down) jumpQueued = true;
      jumpBtn.classList.toggle("pressed", down);
    };
    jumpBtn.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        try { window.getSelection?.()?.removeAllRanges?.(); } catch (_) {}
        const t = e.changedTouches[0];
        if (!t) return;
        jumpTouchId = t.identifier;
        setJump(true);
      },
      { passive: false }
    );
    jumpBtn.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );
    const endTouchJump = (e) => {
      e.preventDefault();
      if (jumpTouchId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === jumpTouchId) {
          jumpTouchId = null;
          setJump(false);
          break;
        }
      }
    };
    jumpBtn.addEventListener("touchend", endTouchJump, { passive: false });
    jumpBtn.addEventListener("touchcancel", endTouchJump, { passive: false });

    if (!hasTouch) {
      jumpBtn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        setJump(true);
      });
      window.addEventListener("mouseup", () => {
        if (touchState.jump) setJump(false);
      });
    }
  }

  document.getElementById("restartBtn").addEventListener("click", () => loadStage(currentStageId));

  // One-tap Landscape Fullscreen (Android native orientation lock -> iOS/Portrait-Lock CSS 90deg fallback)
  const enterLandscapeBtn = document.getElementById("enterLandscapeBtn");
  if (enterLandscapeBtn) {
    enterLandscapeBtn.addEventListener("click", async () => {
      chipSfx.blip();
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock("landscape");
          document.body.classList.remove("force-landscape");
          return;
        }
      } catch (_) {
        // Fallback when browser blocks orientation lock (e.g. iOS Safari or Portrait Lock)
      }
      document.body.classList.add("force-landscape");
      syncViewportVars();
    });
  }
  window.addEventListener("resize", () => {
    syncViewportVars();
    if (window.innerWidth > window.innerHeight) {
      document.body.classList.remove("force-landscape");
    }
  });
  document.getElementById("sfxBtn").addEventListener("click", (e) => {
    sfxOn = chipSfx.toggle();
    e.currentTarget.textContent =
      state.lang === "zh" ? (sfxOn ? "音效 开" : "音效 关") : sfxOn ? "SFX ON" : "SFX OFF";
  });
  function toggleLanguage() {
    state.lang = state.lang === "zh" ? "en" : "zh";
    saveProgress(state);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("world", String(currentStageId));
      url.searchParams.set("lang", state.lang);
      window.history.replaceState({}, "", url);
    } catch (_) {}

    if (mode === "clear" && lastRunContext.result) {
      // Rebuild stage under overlay in new language and re-render current ban finale seamlessly
      game = createClaudeTrapStage(currentStageId, state.lang, burnedDollars);
      renderTabs();
      const rebuiltNote =
        lastRunContext.result.reasonKind === "reset_card"
          ? state.lang === "zh"
            ? "领取官方赠送 Reset Card -> 触发「反滥用风控」 · 账号永久停用 · 退款 $0.00"
            : "Claimed our Free Reset Card -> Tripped anti-abuse · Permanently disabled · $0.00 refunded"
          : lastRunContext.result.bannedByTrap
          ? state.lang === "zh"
            ? `面部几何模板已归档 · 风控评分留存 7 年 · 对话留存 2 年 · 累计「公益捐赠」$${burnedDollars}`
            : `Biometrics on file · Risk score 7 yrs · Chats 2 yrs · "Donations": $${burnedDollars}`
          : "";
      const rebuiltReasonBanner =
        lastRunContext.result.reasonKind === "reset_card"
          ? state.lang === "zh"
            ? "触发原因：领取了官方赠送的免费 Reset Card（系统判定为「滥用免费额度重置」）"
            : 'Trigger: Claimed our own Free Reset Card (flagged as "quota reset abuse")'
          : "";
      showParodyBanFinale(
        {
          ...lastRunContext.result,
          reasonBanner: rebuiltReasonBanner,
          note: rebuiltNote
        },
        lastRunContext.overrideScreen,
        false
      );
    } else if (mode === "kyc" && pendingKycInfo) {
      game = createClaudeTrapStage(currentStageId, state.lang, burnedDollars);
      renderTabs();
      openEvilKycModal(pendingKycInfo);
    } else if (mode === "hold" && pendingKycInfo) {
      game = createClaudeTrapStage(currentStageId, state.lang, burnedDollars);
      renderTabs();
      showAccountHoldOverlay(pendingKycInfo);
    } else {
      loadStage(currentStageId);
    }

    const certModal = document.getElementById("certModal");
    if (certModal && !certModal.classList.contains("hidden")) {
      drawCertCanvas();
    }
  }

  document.getElementById("langBtn").addEventListener("click", toggleLanguage);
  document.getElementById("rotateLangBtn")?.addEventListener("click", toggleLanguage);

  function drawCertCanvas() {
    document.querySelectorAll(".cert-tpl").forEach((b) => {
      b.classList.toggle("active", b.dataset.tpl === certTemplate);
    });
    const total = Object.values(state.scores).reduce((s, n) => s + (Number(n) || 0), 0);
    renderBanCertificate(document.getElementById("certCanvas"), {
      lang: state.lang,
      userName: state.userName,
      clearedIds: state.cleared,
      totalScore: total,
      template: certTemplate,
      burnedDollars,
      deaths: lastRunContext.deaths,
      stageId: currentStageId
    });
  }

  function openCert(preferredTpl) {
    releaseAllControls();
    const m = document.getElementById("certModal");
    const inp = document.getElementById("certName");
    certTemplate = typeof preferredTpl === "string" ? preferredTpl : STAGE_DEFAULT_TPL[currentStageId - 1] || "disabled";
    inp.value = state.userName;
    m.classList.remove("hidden");
    drawCertCanvas();
  }

  document.querySelectorAll(".cert-tpl").forEach((btn) => {
    btn.addEventListener("click", () => {
      certTemplate = btn.dataset.tpl;
      drawCertCanvas();
    });
  });

  document.getElementById("certBtn").addEventListener("click", () => openCert());
  document.getElementById("closeCertBtn").addEventListener("click", () => document.getElementById("certModal").classList.add("hidden"));
  document.getElementById("certModal").addEventListener("click", (e) => {
    if (e.target.id === "certModal") document.getElementById("certModal").classList.add("hidden");
  });
  document.getElementById("certName").addEventListener("input", (e) => {
    state.userName = e.target.value;
    saveProgress(state);
    drawCertCanvas();
  });
  document.getElementById("downloadCertBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = `noclaude-net-${certTemplate}-s0${currentStageId}.png`;
    a.href = document.getElementById("certCanvas").toDataURL("image/png");
    a.click();
  });
  document.getElementById("copyCertImgBtn")?.addEventListener("click", (e) => {
    copyCanvasPng(
      document.getElementById("certCanvas"),
      e.currentTarget,
      state.lang,
      `noclaude-net-${certTemplate}-s0${currentStageId}.png`
    );
  });
  document.getElementById("copyShareTextBtn")?.addEventListener("click", (e) => {
    const txt = buildShareText({
      lang: state.lang,
      stageId: currentStageId,
      burnedDollars,
      deaths: lastRunContext.deaths,
      bannedByTrap: lastRunContext.bannedByTrap,
      clearedCount: state.cleared.length
    });
    copyShareText(txt, e.currentTarget, state.lang);
  });
  document.getElementById("shareXBtn")?.addEventListener("click", (e) => {
    shareToXWithImage({
      canvas: document.getElementById("certCanvas"),
      text: buildShareText({
        lang: state.lang,
        stageId: currentStageId,
        burnedDollars,
        deaths: lastRunContext.deaths,
        bannedByTrap: lastRunContext.bannedByTrap,
        clearedCount: state.cleared.length
      }),
      btn: e.currentTarget,
      lang: state.lang,
      filename: `noclaude-net-${certTemplate}-s0${currentStageId}.png`
    });
  });

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.033, (ts - lastTs) / 1000);
    lastTs = ts;

    if (mode === "playing" && game && !isCertModalOpen()) {
      const left = keys.has("ArrowLeft") || keys.has("KeyA") || touchState.left;
      const right = keys.has("ArrowRight") || keys.has("KeyD") || touchState.right;
      const up = keys.has("ArrowUp") || keys.has("KeyW");
      const jump = keys.has("Space") || keys.has("KeyZ") || keys.has("Enter") || touchState.jump || jumpQueued || up;

      const input = {
        left,
        right,
        up,
        upJust: up && !prev.up,
        jumpHeld: jump,
        jumpJust: (jump && !prev.jump) || jumpQueued
      };
      jumpQueued = false;
      prev = { left, right, up, jump };

      game.update(dt, input, {
        onKycTrap: (info) => openEvilKycModal(info),
        onInstantBan: (info) => showParodyBanFinale(info, info.banScreen || "disabled", false),
        onClear: (result) => showParodyBanFinale(result, null, true)
      });
    }

    if (game) game.draw(ctx);
    requestAnimationFrame(frame);
  }

  loadStage(currentStageId);
  requestAnimationFrame(frame);
}

bootPlayPage();
