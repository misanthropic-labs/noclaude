// =========================================================
// NOCLAUDE.NET — Authentic Full-Frame Parody Ban Artifacts
// Strictly single-language (pure ZH or pure EN).
// Zero generic floating rounded boxes in black voids.
// Every artifact looks like an actual product / app screen:
//   1. disabled    — Full-frame claude.ai disabled app screen
//   2. kyc         — Split browser-tab Persona KYC -> instant ban
//   3. restricted  — Full-frame claude.ai/restricted final decision
//   4. fin         — Side-by-side SSO error + Fin-Bot email client
//   5. gform       — Barebones Appeal Form (single-language)
// =========================================================

const PARODY_MARK_SVG = `<svg viewBox="0 0 64 64" width="22" height="22" fill="none" aria-hidden="true"><ellipse cx="32" cy="13.5" rx="19" ry="5.5" stroke="#d9633c" stroke-width="4.6"/><path d="M15 20 C14.5 29 16 33 17.8 36 C16.6 38.8 16 42 16 45 C16 53.5 23.2 59 32 59 C40.8 59 48 53.5 48 45 C48 42 47.4 38.8 46.2 36 C48 33 49.5 29 49 20 C45.2 26 42.2 28.8 39 29.8 C36.8 29 34.5 28.6 32 28.6 C29.5 28.6 27.2 29 25 29.8 C21.8 28.8 18.8 26 15 20 Z" fill="currentColor"/><path d="M23 41.5 L29 44.2" stroke="#d9633c" stroke-width="3.6" stroke-linecap="round"/><path d="M41 41.5 L35 44.2" stroke="#d9633c" stroke-width="3.6" stroke-linecap="round"/></svg>`;

function buildPersonaOvalSvg(litCount = 24, stateClass = "verified") {
  const ticks = [];
  const total = 24;
  for (let i = 0; i < total; i++) {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    const x1 = (60 + Math.cos(a) * 46).toFixed(1);
    const y1 = (70 + Math.sin(a) * 58).toFixed(1);
    const x2 = (60 + Math.cos(a) * 53).toFixed(1);
    const y2 = (70 + Math.sin(a) * 65).toFixed(1);
    const lit = i < litCount ? " lit" : "";
    ticks.push(`<line class="ring-tick${lit}" data-tick="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
  }
  return `<svg class="persona-svg ${stateClass}" viewBox="0 0 120 140" width="106" height="122" aria-hidden="true">
    <defs>
      <radialGradient id="camVig" cx="50%" cy="42%" r="58%">
        <stop offset="0%" stop-color="#2e2b27"/>
        <stop offset="100%" stop-color="#171513"/>
      </radialGradient>
      <clipPath id="ovalClip"><ellipse cx="60" cy="70" rx="41" ry="52"/></clipPath>
    </defs>
    <ellipse cx="60" cy="70" rx="41" ry="52" fill="url(#camVig)"/>
    <g clip-path="url(#ovalClip)">
      <path class="bio-silhouette" d="M60 36 C49 36, 42 45, 42 57 C42 68, 49 77, 60 77 C71 77, 78 68, 78 57 C78 45, 71 36, 60 36 Z M26 124 C29 97, 43 86, 60 86 C77 86, 91 97, 94 124 Z" fill="rgba(244,241,234,0.14)" stroke="rgba(244,241,234,0.42)" stroke-width="1.3"/>
      <ellipse cx="60" cy="70" rx="34" ry="44" fill="none" stroke="rgba(244,241,234,0.22)" stroke-width="1" stroke-dasharray="3 4"/>
    </g>
    <g class="ring-ticks">${ticks.join("")}</g>
  </svg>`;
}

function renderPureScreen(type, lang = "zh", reasonBanner = "") {
  const isZh = lang === "zh";

  if (type === "disabled") {
    return `
      <div class="ban-screen ban-app-shell ban-dark-disabled">
        <div class="app-topbar">
          <div class="ban-brand">${PARODY_MARK_SVG}<span>NoClaude.net</span></div>
          <div class="app-topbar-meta mono">${isZh ? "会话状态：已停用 · HTTP 403" : "SESSION: DISABLED · HTTP 403"}</div>
        </div>
        <div class="app-body-center">
          <div class="ban-center">
            <div class="app-eyebrow mono">${isZh ? "账户状态" : "ACCOUNT STATUS"}</div>
            <h2>${isZh ? "您的账号已被停用" : "Your account has been disabled"}</h2>
            ${reasonBanner ? `<div class="ban-trigger-callout mono">${reasonBanner}</div>` : ""}
            <p>
              ${
                isZh
                  ? "在对您近期的活动进行自动审查后，您的账号已被停用。请查阅我们的<u>服务条款</u>和<u>使用政策</u>以了解更多信息。如需申诉，请访问我们的<u>信任与安全中心</u>。"
                  : "Your account has been disabled after an automatic review of your recent activities. Please take a look at our <u>Terms of Service</u> and <u>Usage Policy</u> for more information. If you wish to appeal your suspension, please visit our <u>Trust &amp; Safety Center</u>."
              }
            </p>
            <div class="ban-btn-row">
              <button type="button" class="ban-tos-btn" data-ban-act="tos">${isZh ? "服务条款" : "Terms of Service"}</button>
              <button type="button" class="ban-ghost-btn" data-ban-act="tos">${isZh ? "信任与安全中心" : "Trust &amp; Safety Center"}</button>
            </div>
            <div class="ban-parody-tag mono">${isZh ? "独立非商业批评与讽刺戏仿 · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOT AFFILIATED WITH ANTHROPIC PBC"}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "kyc") {
    return `
      <div class="ban-screen ban-app-shell ban-kyc-flow">
        <div class="app-topbar">
          <div class="ban-brand">${PARODY_MARK_SVG}<span>NoClaude.net</span></div>
          <div class="app-topbar-meta mono">${isZh ? "实名核验回执 · 核验即封" : "IDENTITY REDIRECT · INSTANT BAN"}</div>
        </div>
        <div class="app-body-center">
          <div class="kyc-split-frame">
            <div class="kyc-pane verified">
              <div class="kyc-pane-bar mono">
                <span>${isZh ? "01 · 人脸活体核验" : "01 · IDENTITY CHECK"}</span>
                <span class="kyc-pill-ok">VERIFIED</span>
              </div>
              <div class="kyc-pane-body">
                <div class="face-scanner verified">
                  ${buildPersonaOvalSvg(24, "verified")}
                  <span class="cam-badge mono">CAM</span>
                </div>
                <div class="kyc-step-status ok">${isZh ? "人脸与证件核验已通过（100% 匹配）" : "Identity &amp; Face Verified (100% Match)"}</div>
                <p class="kyc-step-sub">
                  ${
                    isZh
                      ? "已采集您的面部几何特征、转头活体录像及政府有效证件。"
                      : "Facial geometry template, liveness scan, and government ID archived."
                  }
                </p>
                <button type="button" class="kyc-demo-btn" data-ban-act="faceScan">
                  ${isZh ? "重放人脸核验秒封过程" : "Replay Face Scan -> Instant Ban"}
                </button>
              </div>
            </div>

            <div class="kyc-pane banned">
              <div class="kyc-pane-bar mono">
                <span>${isZh ? "02 · 核验通过即刻生效" : "02 · SECONDS LATER"}</span>
                <span class="kyc-pill-err">403 RESTRICTED</span>
              </div>
              <div class="kyc-pane-body left-align">
                <h4>${isZh ? "您的账号已被永久封禁" : "Account Permanently Disabled"}</h4>
                <p class="kyc-step-sub">
                  ${
                    isZh
                      ? "感谢您配合完成实名与人脸核验。经自动复核，您的账号已被永久停用，此前扣除的 $200 订阅费不予退还，且无法再次申诉。"
                      : "Thank you for completing facial verification. Following an automated review, your account has been permanently disabled with $0.00 refunded."
                  }
                </p>
                <div class="kyc-ledger mono">
                  <div><span>${isZh ? "面部模板" : "BIOMETRICS"}</span><strong>${isZh ? "已归档" : "ARCHIVED"}</strong></div>
                  <div><span>${isZh ? "风控评分" : "RISK SCORE"}</span><strong>${isZh ? "留存 7 年" : "7 YEARS"}</strong></div>
                  <div><span>${isZh ? "历史对话" : "CHATS"}</span><strong>${isZh ? "留存 2 年" : "2 YEARS"}</strong></div>
                  <div><span>${isZh ? "退款金额" : "REFUND"}</span><strong class="accent">$0.00</strong></div>
                </div>
              </div>
            </div>
          </div>
          <div class="ban-parody-tag mono">${isZh ? "独立非商业批评与讽刺戏仿 · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOT AFFILIATED WITH ANTHROPIC PBC"}</div>
        </div>
      </div>
    `;
  }

  if (type === "restricted" || type === "authorities") {
    return `
      <div class="ban-screen ban-app-shell ban-restricted">
        <div class="app-topbar">
          <div class="ban-brand">${PARODY_MARK_SVG}<span>NoClaude.net</span></div>
          <div class="app-topbar-meta mono"><span class="status-dot"></span>${isZh ? "受限页面 · noclaude.net/restricted" : "RESTRICTED · noclaude.net/restricted"}</div>
        </div>

        <div class="app-body-center">
          <div class="restricted-doc">
            <div class="app-eyebrow mono">${isZh ? "SAFEGUARDS TEAM  ·  最终决定" : "SAFEGUARDS TEAM  ·  FINAL DECISION"}</div>
            <h2>${isZh ? "您的访问权限已被永久撤销" : "Your access has been permanently revoked"}</h2>
            <p class="restricted-lead">
              ${
                isZh
                  ? "对您账号关联「可疑信号」的内部调查显示，您的账号违反了我们的《使用政策》。因此，我们已撤销您的访问权限。"
                  : "An internal investigation of suspicious signals associated with your account indicates a violation of our Usage Policy. As a result, we have revoked your access."
              }
            </p>
            <p class="restricted-sub">
              ${
                isZh
                  ? "此决定为最终决定，您无法再次申请复核；客服团队无法处理申诉，也无法透露具体的触发条款或内部信号。"
                  : "This decision is final, so you can't request another review. Support can't review appeals or share specific triggers or internal signals."
              }
            </p>

            <div class="restricted-ledger mono">
              <div class="rl-item">
                <span>${isZh ? "申诉复核状态" : "APPEAL STATUS"}</span>
                <strong class="accent">${isZh ? "已关闭（最终决定）" : "Closed (Final)"}</strong>
              </div>
              <div class="rl-item">
                <span>${isZh ? "订阅费用退还" : "REFUND ISSUED"}</span>
                <strong>$0.00</strong>
              </div>
              <div class="rl-item">
                <span>${isZh ? "后台数据留存" : "DATA RETENTION"}</span>
                <strong>${isZh ? "对话 2 年 · 评分 7 年" : "Chats 2 yrs · Score 7 yrs"}</strong>
              </div>
            </div>

            <div class="ban-btn-row left">
              <button type="button" class="ban-disabled-btn" disabled>${isZh ? "复核通道已关闭" : "Further Reviews Disabled"}</button>
              <button type="button" class="ban-ghost-btn" data-ban-act="tos">${isZh ? "仍要填写申诉表单 ->" : "Open Appeal Form ->"}</button>
            </div>
            <div class="ban-parody-tag mono left">${isZh ? "独立非商业批评与讽刺戏仿 · NOCLAUDE.NET · 与 Anthropic PBC 无任何隶属关系" : "NON-COMMERCIAL CRITICISM & PARODY · NOCLAUDE.NET · NOT AFFILIATED WITH ANTHROPIC PBC"}</div>
          </div>
        </div>
      </div>
    `;
  }

  if (type === "fin") {
    return `
      <div class="ban-screen ban-app-shell ban-fin-split">
        <div class="app-topbar">
          <div class="ban-brand">${PARODY_MARK_SVG}<span>NoClaude.net</span></div>
          <div class="app-topbar-meta mono">${isZh ? "登录受阻 & 客服工单归档" : "SSO REJECTED & TICKET ARCHIVE"}</div>
        </div>
        <div class="app-body-center">
          <div class="fin-grid">
            <div class="fin-login-card">
              <div class="fin-pane-kicker mono">${isZh ? "封禁演示（非真实登录）" : "PARODY DEMO · NOT A LOGIN"}</div>
              <div class="fin-google-btn">${isZh ? "模拟 SSO 入口（戏仿演示）" : "Mock SSO (Parody Demo)"}</div>
              <div class="fin-pink-error">
                ${
                  isZh
                    ? "经过对您近期活动的自动审查，您的账号已被停用。请查阅我们的<u>服务条款</u>与<u>使用政策</u>以了解更多信息。如需申诉，请访问我们的<u>信任与安全中心</u>。"
                    : "Your account has been disabled after an automatic review of your recent activities. Please take a look at our <u>Terms of Service</u> and <u>Usage Policy</u> for more information. If you wish to appeal your suspension, please visit our <u>Trust &amp; Safety Center</u>."
                }
              </div>
              <div class="fin-email-input">${isZh ? "仅静态戏仿演示 · 不收集任何邮箱或密码" : "Static parody mockup — zero credentials collected"}</div>
            </div>

            <div class="fin-agent-mail">
              <div class="fin-mail-head">
                <span class="fin-avatar">AI</span>
                <div>
                  <strong>${isZh ? "AI 自动客服" : "AI Support Bot"}</strong>
                  <div class="mono fin-mail-meta">${isZh ? "07:09 · 主题：关于您账号申诉的最终决定" : "07:09 · Subject: Final decision on your appeal"}</div>
                </div>
                <span class="fin-closed-tag mono">${isZh ? "已关闭" : "CLOSED"}</span>
              </div>
              <p>
                ${
                  isZh
                    ? "我们已做出最终决定。经过仔细审查，我们决定不恢复您的访问权限。此决定为最终决定，您无法再次申请复核；客服团队无法复核申诉，也无法透露更多信息。<br/><br/>我们有一段时间没有收到您的回复了，因此将退出此次对话并关闭工单。<br/><br/>祝好，<br/>NoClaude.net 戏仿支持团队"
                    : "We've made a final decision. After careful review, we decided not to restore your access. This decision is final, so you can't request another review. Support can't review appeals or share more about this decision.<br/><br/>We haven't heard from you in a while, so we're stepping away from this conversation for now. This ticket is now closed.<br/><br/>Best,<br/>NoClaude.net Parody Support"
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Appeal Form (Strictly single-language: pure ZH or pure EN)
  return `
    <div class="ban-screen ban-google-form">
      <div class="gform-sheet">
        <div class="gform-banner">
          <span class="gform-logo">${PARODY_MARK_SVG}<span>NOCLAUDE<em class="gform-tld">.NET</em></span></span>
          <span class="gform-badge mono">${isZh ? "戏仿申诉表单" : "PARODY FORM"}</span>
        </div>
        <div class="gform-card">
          <div class="gform-stripe"></div>
          <h2>${isZh ? "账户封禁上诉" : "Account Ban Appeal"}</h2>
          <p>
            ${
              isZh
                ? "感谢您提交申诉。我们的团队已收到您的信息，并将尽快就您的账户状态与您联系。"
                : "Thank you for submitting an appeal. Our team has received your information and will get back to you on the status of your account as soon as we can."
            }
          </p>
          <p class="gform-note">
            ${
              isZh
                ? "*请注意：由于我们最近推出了新产品，我们目前收到的电子邮件数量高于正常水平；因此，我们的回复时间将比正常情况下慢一些。我们将在处理完您的申诉后尽快与您联系。*"
                : "*Please Note: We are currently receiving higher than normal email volumes due to our recent launches; therefore, our response times will be slower than normal. We will be in touch as soon as we process your appeal.*"
            }
          </p>
          <div class="gform-links">
            <button type="button" class="gform-resubmit" data-ban-act="resubmit">
              ${isZh ? "提交另一份答复" : "Submit another response"}
            </button>
          </div>
        </div>
        <div class="gform-footer">
          ${
            isZh
              ? "本页面为 NoClaude.net 独立非商业批评与讽刺戏仿作品，与 Anthropic PBC 无任何隶属关系，不收集任何真实账号信息。"
              : "Non-commercial satirical parody created for NoClaude.net (not affiliated with Anthropic PBC; collects no credentials)."
          }
        </div>
      </div>
    </div>
  `;
}

export function renderBanScreen(type, { lang = "zh", customNote = "", actionsHtml = "", reasonBanner = "" } = {}) {
  const screenHtml = renderPureScreen(type, lang, reasonBanner);
  if (!customNote && !actionsHtml) return screenHtml;

  return `
    <div class="ban-shell">
      <div class="ban-viewport">${screenHtml}</div>
      <div class="ban-dock">
        <div class="ban-dock-note mono">${customNote || (lang === "zh" ? "NOCLAUDE.NET // 独立讽刺戏仿" : "NOCLAUDE.NET // SATIRICAL PARODY")}</div>
        <div class="ban-dock-actions">${actionsHtml}</div>
      </div>
    </div>
  `;
}
