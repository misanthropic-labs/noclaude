// =========================================================
// NOCLAUDE.NET — Restrained Editorial Homepage Controller
// =========================================================

import { HOME_COPY, WORLDS_META, loadProgress, saveProgress } from "./i18n.js?v=20261223l";
import { renderBanCertificate } from "./certificate.js?v=20261223k";
import { renderBanScreen } from "./pixel/banscreens.js?v=20261223f";
import { buildShareText, openXShare, copyShareText, copyCanvasPng, shareToXWithImage } from "./share.js?v=20261223k";

const state = loadProgress();
let activeArtifact = "disabled";
let certTemplate = "disabled";
let privacyClicks = 0;
const survivalChecked = new Set();
const forfeitureState = {
  pool: "appeals", // "appeals" (356,000) | "all" (11,400,000)
  paidPctAppeals: 50,
  paidPctAll: 5,
  price: 50
};

function getPath(obj, path) {
  return path.split(".").reduce((a, k) => (a ? a[k] : undefined), obj);
}

function renderHeroMonolith() {
  const m = HOME_COPY[state.lang]?.hero?.monolith;
  const monoEl = document.getElementById("heroMonolith");
  if (!monoEl || !m) return;

  monoEl.innerHTML = `
    <div class="mono-head mono">
      <span>${m.topLeft}</span>
      <span class="mono-status">${m.status}</span>
    </div>
    <div class="mono-quote-block">
      <div class="mono-say-lbl mono">${m.sayLbl}</div>
      <p class="mono-say struck">${m.say}</p>
    </div>
    <div class="mono-numbers">
      <div>
        <div class="mono-num-val">${m.n1Val}</div>
        <div class="mono-num-lbl mono">${m.n1Lbl}</div>
      </div>
      <div>
        <div class="mono-num-val accent">${m.n2Val}</div>
        <div class="mono-num-lbl mono">${m.n2Lbl}</div>
      </div>
      <div>
        <div class="mono-num-val accent">${m.n3Val}</div>
        <div class="mono-num-lbl mono">${m.n3Lbl}</div>
      </div>
    </div>
    <div class="mono-verdict mono">${m.verdict}</div>
  `;
}

function renderHypocrisy() {
  const el = document.getElementById("hypocrisyTable");
  const h = HOME_COPY[state.lang]?.hypocrisy;
  if (!el || !h) return;

  el.innerHTML = h.rows
    .map(
      (r) => `
        <article class="hyp-cell">
          <div>
            <div class="hyp-cell-top">
              <span class="hyp-num">${r.code}</span>
              <span class="hyp-tag mono">${r.tag}</span>
            </div>
            <div class="hyp-say-wrap">
              <div class="hyp-kicker-sm mono">${h.colSay}</div>
              <p class="hyp-say">${r.say}</p>
            </div>
          </div>
          <div>
            <div class="hyp-do-kicker mono">${h.colDo}</div>
            <p class="hyp-do">${r.do}</p>
            <a class="hyp-link" href="${r.href}">${r.linkText}</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderSurvivalCalc() {
  const el = document.getElementById("survivalCalc");
  const s = HOME_COPY[state.lang]?.evidence?.survival;
  if (!el || !s) return;

  const count = survivalChecked.size;
  const tier = s.tiers[Math.min(count, s.tiers.length - 1)];
  const isZh = state.lang === "zh";

  el.innerHTML = `
    <div>
      <div class="survival-head">
        <div class="eyebrow mono">${s.readoutLbl}</div>
        <h3>${s.title}</h3>
        <p>${s.sub}</p>
      </div>
      <div class="surv-top-readout">
        <div class="surv-time ${count >= 2 ? "critical" : ""}">${tier.time}</div>
        <div class="surv-sub-stat mono">
          <div>${isZh ? "退款概率 " : "REFUND "}<strong>${tier.refund}</strong></div>
          <div>${isZh ? "已勾证明 " : "CHECKED "}<strong>${count}/${s.items.length}</strong></div>
        </div>
      </div>
      <div class="survival-checks">
        ${s.items
          .map((item, idx) => {
            const on = survivalChecked.has(idx);
            return `
              <label class="surv-item ${on ? "checked" : ""}">
                <input type="checkbox" data-surv="${idx}" ${on ? "checked" : ""} />
                <span>
                  ${item.text}
                  ${on ? `<span class="surv-penalty">${item.note}</span>` : ""}
                </span>
              </label>
            `;
          })
          .join("")}
      </div>
    </div>
    <div>
      <p class="surv-verdict">${tier.verdict}</p>
      <button type="button" class="btn-light btn-sm" id="survAppealBtn">${s.cta}</button>
    </div>
  `;

  el.querySelectorAll("[data-surv]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const i = Number(cb.dataset.surv);
      if (cb.checked) survivalChecked.add(i);
      else survivalChecked.delete(i);
      renderSurvivalCalc();
    });
  });

  el.querySelector("#survAppealBtn")?.addEventListener("click", () => {
    openBanFlow(count >= 4 ? "kyc" : "restricted");
  });
}

function render() {
  const dict = HOME_COPY[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = state.lang === "zh" ? "NoClaude.net — 为了 AI 安全，先把你封了。" : 'NoClaude.net — For "AI Safety." You\'re banned.';
  document.getElementById("langBtn").textContent = state.lang === "zh" ? "EN" : "中文";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = getPath(dict, el.dataset.i18n);
    if (typeof v === "string") {
      if (/<(?:br|strong|em|del)\b/i.test(v)) el.innerHTML = v;
      else el.textContent = v;
    }
  });

  // Sync single-language tab labels cleanly
  document.querySelectorAll("[data-zh][data-en]").forEach((el) => {
    el.textContent = state.lang === "zh" ? el.dataset.zh : el.dataset.en;
  });

  // Sync placeholder & carry current language into all play.html links (works even on file:// or cross-tab!)
  const certNameEl = document.getElementById("certName");
  if (certNameEl) {
    certNameEl.placeholder = state.lang === "zh" ? "匿名人类 #11428905" : "Anonymous Human #11428905";
  }

  document.getElementById("clearedSummary").textContent = `${state.cleared.length} / 5`;

  // 1. Five Playable Worlds Index (restrained editorial rows)
  const indexEl = document.getElementById("worldIndex");
  indexEl.innerHTML = WORLDS_META.map((w) => {
    const info = w[state.lang];
    const done = state.cleared.includes(w.slug);
    return `
      <a class="world-row" href="./play.html?world=${w.id}&lang=${state.lang}">
        <span class="world-num">0${w.id}</span>
        <span class="world-role">${info.role}</span>
        <span class="world-desc-wrap">
          <span class="world-title">${info.title}</span>
          <span class="world-sub">${info.sub}</span>
        </span>
        <span class="world-action">
          ${done ? `<span class="cleared-mark">${dict.worlds.clearedLabel}</span>` : ""}
          <span>${dict.worlds.playLabel}</span>
        </span>
      </a>
    `;
  }).join("");

  // 2. Community Voices (Lead Broadsheet Spread + 2 Real Attributed Dispatches)
  const voicesEl = document.getElementById("voicesGrid");
  if (voicesEl && dict.voices) {
    const v = dict.voices;
    const renderDispatch = (d) => `
      <article class="voice-entry">
        <div class="voice-meta mono">${d.tag}</div>
        <h3>${d.title}</h3>
        <div class="voice-thread">
          ${d.posts
            .map(
              (p) => `
            <div class="thread-post">
              <div class="thread-author">
                <div class="thread-author-id">${p.author} <span class="mono">${p.handle}</span></div>
                ${
                  p.url
                    ? `<a class="thread-source mono" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.urlLabel || "Source ->"}</a>`
                    : ""
                }
              </div>
              <p class="thread-text">${p.text}</p>
            </div>
          `
            )
            .join("")}
        </div>
        <blockquote class="voice-pull">${d.pull}</blockquote>
      </article>
    `;
    voicesEl.innerHTML = `
      <article class="voice-lead-spread">
        <div>
          <div class="voice-meta mono">${v.lead.tag}</div>
          <h3>${v.lead.title}</h3>
          <blockquote class="voice-pull">${v.lead.pull}</blockquote>
          ${
            v.lead.url
              ? `<a class="voice-source-link mono" href="${v.lead.url}" target="_blank" rel="noopener noreferrer">${v.lead.urlLabel || v.lead.url}</a>`
              : ""
          }
        </div>
        <p class="voice-body">${v.lead.body}</p>
      </article>

      <div class="voice-columns">
        ${renderDispatch(v.left)}
        ${renderDispatch(v.right)}
      </div>
    `;
  }

  renderHeroMonolith();
  renderHypocrisy();
  renderSurvivalCalc();
  renderArtifactPreview(activeArtifact);
  renderForfeitureCalc();
  renderPrivacyLedger();

  // Propagate active language (?lang=zh|en) onto every ./play.html link on the page
  document.querySelectorAll('a[href^="./play.html"]').forEach((a) => {
    try {
      const raw = a.getAttribute("href") || "./play.html";
      const [base, query = ""] = raw.split("?");
      const qs = new URLSearchParams(query);
      qs.set("lang", state.lang);
      a.setAttribute("href", `${base}?${qs.toString()}`);
    } catch (_) {}
  });
}

function formatUsdCompact(dollars) {
  if (dollars >= 1_000_000_000) return `$${(dollars / 1_000_000_000).toFixed(2)}B`;
  if (dollars >= 1_000_000) return `$${(dollars / 1_000_000).toFixed(2)}M`;
  if (dollars >= 1_000) return `$${Math.round(dollars / 1_000).toLocaleString("en-US")}K`;
  return `$${Math.round(dollars).toLocaleString("en-US")}`;
}

function syncForfeitureUi(el) {
  if (!el) return;
  const isZh = state.lang === "zh";
  const isAppeals = forfeitureState.pool === "appeals";
  const baseCount = isAppeals ? 356_000 : 11_400_000;
  const pct = isAppeals ? forfeitureState.paidPctAppeals : forfeitureState.paidPctAll;
  const paidAccounts = Math.round((baseCount * pct) / 100);
  const totalUsd = paidAccounts * forfeitureState.price;
  const ultraEq = Math.round(totalUsd / 200);

  el.querySelectorAll("[data-fpool]").forEach((b) => {
    b.classList.toggle("active", b.dataset.fpool === forfeitureState.pool);
  });
  el.querySelectorAll("[data-ftier]").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.ftier) === forfeitureState.price);
  });

  const slider = el.querySelector("#forfeitureSlider");
  if (slider) {
    slider.min = isAppeals ? "10" : "1";
    slider.max = isAppeals ? "100" : "25";
    slider.step = isAppeals ? "5" : "1";
    slider.value = String(pct);
  }
  const minLbl = el.querySelector("#forfeitureMin");
  const maxLbl = el.querySelector("#forfeitureMax");
  if (minLbl) minLbl.textContent = isAppeals ? "10%" : "1%";
  if (maxLbl) maxLbl.textContent = isAppeals ? "100%" : "25%";

  const pctOut = el.querySelector("#forfeiturePctOut");
  if (pctOut) {
    pctOut.textContent = isZh
      ? `${pct}% -> 约 ${paidAccounts.toLocaleString("en-US")} 个假设付费账号`
      : `${pct}% -> ~${paidAccounts.toLocaleString("en-US")} assumed paid accounts`;
  }
  const amountEl = el.querySelector("#forfeitureTotalUsd");
  if (amountEl) amountEl.textContent = formatUsdCompact(totalUsd);

  const formulaEl = el.querySelector("#forfeitureFormula");
  if (formulaEl) {
    const baseTxt = isAppeals ? "356,000" : "11,400,000";
    formulaEl.textContent = isZh
      ? `${baseTxt} × ${pct}% × $${forfeitureState.price}/月  ·  折合约 ${ultraEq.toLocaleString("en-US")} 份 Ultra ($200) 月费`
      : `${baseTxt} × ${pct}% × $${forfeitureState.price}/mo  ·  ≈ ${ultraEq.toLocaleString("en-US")} Ultra ($200) subscriptions`;
  }
}

function renderForfeitureCalc() {
  const el = document.getElementById("forfeitureCalc");
  const f = HOME_COPY[state.lang]?.evidence?.forfeiture;
  if (!el || !f) return;

  el.innerHTML = `
    <div class="privacy-head">
      <h3>${f.title}</h3>
      <span class="mono">${f.tag}</span>
    </div>

    <div class="forfeiture-split">
      <div class="forfeiture-controls">
        <div class="forf-group">
          <div class="forf-label mono">${f.poolLabel}</div>
          <div class="forf-pool-grid">
            <button type="button" class="forf-pool-btn" data-fpool="appeals">
              <strong>${f.poolAppeals}</strong>
              <span>${f.poolAppealsSub}</span>
            </button>
            <button type="button" class="forf-pool-btn" data-fpool="all">
              <strong>${f.poolAll}</strong>
              <span>${f.poolAllSub}</span>
            </button>
          </div>
        </div>

        <div class="forf-group">
          <div class="forf-slider-head">
            <label class="forf-label mono" for="forfeitureSlider">${f.paidLabel}</label>
            <span class="forf-pct-readout mono" id="forfeiturePctOut"></span>
          </div>
          <input type="range" class="forf-slider" id="forfeitureSlider" min="10" max="100" step="5" value="50" />
          <div class="forf-slider-scale mono"><span id="forfeitureMin">10%</span><span id="forfeitureMax">100%</span></div>
        </div>

        <div class="forf-group">
          <div class="forf-label mono">${f.tierLabel}</div>
          <div class="forf-tier-row">
            ${f.tiers
              .map(
                (t) => `<button type="button" class="forf-tier-btn mono" data-ftier="${t.price}">${t.label}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <aside class="forfeiture-receipt">
        <div class="forf-rec-top mono">
          <span>${f.receiptKicker}</span>
          <span class="forf-rec-status">${f.receiptStatus}</span>
        </div>
        <div class="forf-total" id="forfeitureTotalUsd">$8.90M</div>
        <div class="forf-formula mono" id="forfeitureFormula"></div>
        <p class="forf-commentary">${f.commentary}</p>
        <p class="forf-disclaimer mono">${f.disclaimer}</p>
      </aside>
    </div>
  `;

  syncForfeitureUi(el);

  el.querySelectorAll("[data-fpool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      forfeitureState.pool = btn.dataset.fpool;
      syncForfeitureUi(el);
    });
  });

  el.querySelectorAll("[data-ftier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      forfeitureState.price = Number(btn.dataset.ftier);
      syncForfeitureUi(el);
    });
  });

  el.querySelector("#forfeitureSlider")?.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    if (forfeitureState.pool === "appeals") forfeitureState.paidPctAppeals = val;
    else forfeitureState.paidPctAll = val;
    syncForfeitureUi(el);
  });
}

function getLocalTelemetryLine(lang) {
  const isZh = lang === "zh";
  let tz = "UTC";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (_) {}
  const plat = (typeof navigator !== "undefined" && (navigator.userAgentData?.platform || navigator.platform)) || "Desktop";
  const uiLang = (typeof navigator !== "undefined" && navigator.language) || lang;
  const vp = typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : "1440x900";
  const status = privacyClicks > 0 ? (isZh ? "已风控标记（留存 7 年）" : "FLAGGED (7-YR SCORE)") : isZh ? "默认留存 5 年" : "5-YR DEFAULT";
  return isZh
    ? `<strong>时区</strong> ${tz} · <strong>系统平台</strong> ${plat} · <strong>视口指纹</strong> ${vp} · <strong>语言</strong> ${uiLang} · <strong>面部几何模板</strong> 待活体采集 · <strong>仓库哈希 (rh)</strong> 就绪 · <strong>当前状态</strong> ${status}`
    : `<strong>TZ</strong> ${tz} · <strong>OS</strong> ${plat} · <strong>VIEWPORT</strong> ${vp} · <strong>LANG</strong> ${uiLang} · <strong>BIOMETRICS</strong> PENDING LIVE SCAN · <strong>GIT_HASH (rh)</strong> READY · <strong>STATUS</strong> ${status}`;
}

function syncPrivacyUi(el, animateReject = false) {
  const p = HOME_COPY[state.lang]?.evidence?.privacy;
  if (!el || !p) return;

  const isZh = state.lang === "zh";
  const isOff = privacyClicks === 1;
  const isForcedBackOn = privacyClicks >= 2;

  const btn = el.querySelector("#privacyTrapSwitch");
  const stateLbl = el.querySelector("#privacySwitchState");
  const verdictSlot = el.querySelector("#privacyVerdictSlot");
  const telemetryLine = el.querySelector("#privacyTelemetryLine");

  if (btn) {
    btn.classList.toggle("off", isOff);
    btn.classList.toggle("flagged", isForcedBackOn);
    btn.setAttribute("aria-pressed", String(!isOff));
    if (animateReject && isForcedBackOn) {
      btn.classList.remove("rejecting");
      void btn.offsetWidth; // Restart spring-back animation on every stubborn click
      btn.classList.add("rejecting");
    }
  }

  if (stateLbl) {
    stateLbl.classList.toggle("flagged", privacyClicks >= 1);
    if (privacyClicks === 0) {
      stateLbl.textContent = isZh ? "已开启" : "ON";
    } else if (privacyClicks === 1) {
      stateLbl.textContent = isZh ? "已关闭 · 标红" : "OFF · FLAGGED";
    } else {
      stateLbl.textContent = isZh ? "已强制锁死" : "LOCKED ON";
    }
  }

  if (verdictSlot) {
    if (privacyClicks === 0) {
      verdictSlot.innerHTML = "";
    } else if (privacyClicks === 1) {
      verdictSlot.innerHTML = `<div class="privacy-verdict">${p.verdict1}</div>`;
    } else {
      const blocked = privacyClicks - 2;
      const extraNote =
        blocked >= 1
          ? `<br/><span class="privacy-verdict-counter mono">${
              isZh
                ? `第 ${blocked} 次尝试关闭已自动回弹 · 「可疑信号」+${blocked}`
                : `Opt-out attempt #${blocked} auto-reverted · "Suspicious signal" +${blocked}`
            }</span>`
          : "";
      verdictSlot.innerHTML = `<div class="privacy-verdict">${p.verdict2}${extraNote}</div>`;
    }
  }

  if (telemetryLine) {
    telemetryLine.innerHTML = getLocalTelemetryLine(state.lang);
  }
}

function renderPrivacyLedger() {
  const el = document.getElementById("privacyLedger");
  const p = HOME_COPY[state.lang]?.evidence?.privacy;
  if (!el || !p) return;

  el.innerHTML = `
    <div class="privacy-head">
      <h3>${p.title}</h3>
      <span class="mono">${p.tag}</span>
    </div>

    <div class="privacy-split">
      <div>
        <div class="privacy-toggle-box">
          <div>
            <div class="privacy-toggle-title">${p.toggleTitle}</div>
            <p class="privacy-toggle-desc">${p.toggleDesc}</p>
          </div>
          <div class="privacy-switch-wrap">
            <button type="button" class="switch-btn" id="privacyTrapSwitch" aria-pressed="true" aria-label="Toggle model training"></button>
            <span class="privacy-switch-state mono" id="privacySwitchState"></span>
          </div>
        </div>
        <div id="privacyVerdictSlot"></div>

        <div class="retention-grid">
          ${p.ret
            .map(
              (r) => `
            <div class="retention-item">
              <div class="retention-val ${r.accent ? "accent" : ""}">${r.val}</div>
              <div class="retention-lbl">${r.lbl}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <div class="telemetry-receipt mono">
          <div style="color:var(--ink-3);margin-bottom:4px;">${p.telemetryPrefix}</div>
          <div id="privacyTelemetryLine"></div>
        </div>

        <div class="leak-notes">
          <div class="leak-note-item">
            <div class="leak-note-title mono">${p.leak1Tag}</div>
            <p class="leak-note-body">${p.leak1Body}</p>
          </div>
          <div class="leak-note-item">
            <div class="leak-note-title mono">${p.leak2Tag}</div>
            <p class="leak-note-body">${p.leak2Body}</p>
          </div>
        </div>
      </div>
    </div>
  `;

  syncPrivacyUi(el, false);

  el.querySelector("#privacyTrapSwitch")?.addEventListener("click", () => {
    privacyClicks += 1;
    syncPrivacyUi(el, privacyClicks >= 3);
  });
}

let faceScanTimers = [];
function clearFaceTimers() {
  faceScanTimers.forEach((t) => clearTimeout(t));
  faceScanTimers = [];
}

function wireArtifactEvents(container, onSwitch) {
  container.querySelectorAll('[data-ban-act="tos"]').forEach((el) => {
    el.addEventListener("click", () => onSwitch("gform"));
  });
  container.querySelectorAll('[data-ban-act="resubmit"]').forEach((el) => {
    el.addEventListener("click", () => onSwitch("fin"));
  });
  const faceBtn = container.querySelector('[data-ban-act="faceScan"]');
  if (faceBtn) {
    faceBtn.addEventListener("click", () => {
      clearFaceTimers();
      const isZh = state.lang === "zh";
      const statusEl = container.querySelector(".kyc-step-status");
      const banCard = container.querySelector(".kyc-pane.banned, .kyc-step-card.banned");
      const svg = container.querySelector(".persona-svg");
      const sil = container.querySelector(".bio-silhouette");
      const ticks = [...container.querySelectorAll(".ring-tick")];
      if (!statusEl || !banCard || !svg) return;

      const setRing = (count, cls) => {
        svg.setAttribute("class", `persona-svg ${cls}`);
        ticks.forEach((t, i) => t.classList.toggle("lit", i < count));
      };

      faceBtn.disabled = true;
      banCard.style.opacity = "0.2";
      setRing(6, "scanning");
      statusEl.className = "kyc-step-status";
      statusEl.textContent = isZh ? "请正视取景框..." : "Center face inside frame...";

      faceScanTimers.push(
        setTimeout(() => {
          setRing(14, "scanning");
          if (sil) sil.style.transform = "translateX(-5px)";
          statusEl.textContent = isZh ? "请缓慢向左转头" : "Slowly turn head left";
        }, 480)
      );
      faceScanTimers.push(
        setTimeout(() => {
          setRing(20, "scanning");
          if (sil) sil.style.transform = "translateX(5px)";
          statusEl.textContent = isZh ? "请缓慢向右转头" : "Slowly turn head right";
        }, 950)
      );
      faceScanTimers.push(
        setTimeout(() => {
          setRing(24, "verified");
          if (sil) sil.style.transform = "";
          statusEl.className = "kyc-step-status ok";
          statusEl.textContent = isZh ? "人脸与证件核验已通过（100% 匹配）" : "Identity & Face Verified (100% Match)";
        }, 1450)
      );
      faceScanTimers.push(
        setTimeout(() => {
          banCard.style.opacity = "1";
          faceBtn.disabled = false;
        }, 2050)
      );
    });
  }
}

function renderArtifactPreview(type) {
  clearFaceTimers();
  activeArtifact = type;
  document.querySelectorAll(".artifact-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.art === type);
  });
  const stage = document.getElementById("artifactStage");
  if (!stage) return;
  stage.innerHTML = renderBanScreen(type, { lang: state.lang });
  wireArtifactEvents(stage, renderArtifactPreview);
}

function openBanFlow(type) {
  clearFaceTimers();
  const modal = document.getElementById("banFlowModal");
  const frame = document.getElementById("banFlowContent");
  const isZh = state.lang === "zh";
  const nextMap = { disabled: "kyc", kyc: "gform", gform: "fin", fin: "restricted", restricted: null };
  const stepLabel = { disabled: "01 / 05", kyc: "02 / 05", gform: "03 / 05", fin: "04 / 05", restricted: "05 / 05" }[type];
  const nextType = nextMap[type];
  const actionsHtml = `
    ${nextType ? `<button type="button" class="dock-btn primary" id="bfNext">${isZh ? "继续下一步 ->" : "Next Step ->"}</button>` : `<a href="./play.html?lang=${state.lang}" class="dock-btn primary">${isZh ? "去闯关 ->" : "Play Game ->"}</a>`}
    <button type="button" class="dock-btn" id="bfClose">${isZh ? "关闭" : "Close"}</button>
  `;
  frame.innerHTML = renderBanScreen(type, {
    lang: state.lang,
    customNote: `${stepLabel} · ${isZh ? "经典秒封五连体验" : "5-STEP BAN SPEEDRUN"}`,
    actionsHtml
  });
  modal.classList.remove("hidden");

  wireArtifactEvents(frame, openBanFlow);
  frame.querySelector("#bfNext")?.addEventListener("click", () => openBanFlow(nextType));
  frame.querySelector("#bfClose")?.addEventListener("click", () => {
    clearFaceTimers();
    modal.classList.add("hidden");
  });
}

function totalScore() {
  return Object.values(state.scores).reduce((s, n) => s + (Number(n) || 0), 0);
}

function drawCert() {
  document.querySelectorAll(".cert-tpl").forEach((b) => {
    b.classList.toggle("active", b.dataset.tpl === certTemplate);
  });
  renderBanCertificate(document.getElementById("certCanvas"), {
    lang: state.lang,
    userName: state.userName,
    clearedIds: state.cleared,
    totalScore: totalScore(),
    template: certTemplate
  });
}

function openCertModal() {
  const modal = document.getElementById("certModal");
  const nameIn = document.getElementById("certName");
  certTemplate = activeArtifact || "disabled";
  nameIn.value = state.userName;
  modal.classList.remove("hidden");
  drawCert();
}

document.querySelectorAll(".artifact-tab").forEach((btn) => {
  btn.addEventListener("click", () => renderArtifactPreview(btn.dataset.art));
});

document.querySelectorAll(".cert-tpl").forEach((btn) => {
  btn.addEventListener("click", () => {
    certTemplate = btn.dataset.tpl;
    drawCert();
  });
});

document.getElementById("tryLoginBanBtn")?.addEventListener("click", () => openBanFlow("disabled"));
document.getElementById("banFlowModal")?.addEventListener("click", (e) => {
  if (e.target.id === "banFlowModal") {
    clearFaceTimers();
    document.getElementById("banFlowModal").classList.add("hidden");
  }
});

window.addEventListener("keydown", (e) => {
  if (e.code !== "Escape") return;
  const banModal = document.getElementById("banFlowModal");
  if (banModal && !banModal.classList.contains("hidden")) {
    clearFaceTimers();
    banModal.classList.add("hidden");
    return;
  }
  const certModal = document.getElementById("certModal");
  if (certModal && !certModal.classList.contains("hidden")) {
    certModal.classList.add("hidden");
  }
});

document.getElementById("langBtn").addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  saveProgress(state);
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", state.lang);
    window.history.replaceState({}, "", url);
  } catch (_) {}
  render();
  const certModal = document.getElementById("certModal");
  if (certModal && !certModal.classList.contains("hidden")) drawCert();
});

document.getElementById("openCertBtn").addEventListener("click", openCertModal);
document.getElementById("openCertInlineBtn")?.addEventListener("click", openCertModal);
document.getElementById("closeCertBtn").addEventListener("click", () => {
  document.getElementById("certModal").classList.add("hidden");
});
document.getElementById("certModal").addEventListener("click", (e) => {
  if (e.target.id === "certModal") document.getElementById("certModal").classList.add("hidden");
});
document.getElementById("certName").addEventListener("input", (e) => {
  state.userName = e.target.value;
  saveProgress(state);
  drawCert();
});
document.getElementById("downloadCertBtn").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `noclaude-net-${certTemplate}-${state.cleared.length}of5.png`;
  link.href = document.getElementById("certCanvas").toDataURL("image/png");
  link.click();
});
document.getElementById("copyCertImgBtn")?.addEventListener("click", (e) => {
  copyCanvasPng(
    document.getElementById("certCanvas"),
    e.currentTarget,
    state.lang,
    `noclaude-net-${certTemplate}-${state.cleared.length}of5.png`
  );
});
document.getElementById("copyShareTextBtn")?.addEventListener("click", (e) => {
  const txt = buildShareText({ lang: state.lang, clearedCount: state.cleared.length });
  copyShareText(txt, e.currentTarget, state.lang);
});
document.getElementById("shareXBtn")?.addEventListener("click", (e) => {
  const txt = buildShareText({ lang: state.lang, clearedCount: state.cleared.length });
  shareToXWithImage({
    canvas: document.getElementById("certCanvas"),
    text: txt,
    btn: e.currentTarget,
    lang: state.lang,
    filename: `noclaude-net-${certTemplate}-${state.cleared.length}of5.png`
  });
});

function updateActiveNav() {
  const scrollY = window.scrollY;
  const sections = ["hypocrisy", "worlds", "evidence", "voices"];
  let active = "";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && scrollY >= el.offsetTop - 160) active = id;
  }
  document.querySelectorAll(".nav-item").forEach((a) => {
    a.classList.toggle("active", a.dataset.sec === active);
  });
  // Keep root overscroll background matched to whichever edge (paper top vs obsidian footer) is nearest
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  document.documentElement.style.backgroundColor = scrollY > maxScroll * 0.65 ? "#141413" : "#f5f2eb";
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
render();
updateActiveNav();
