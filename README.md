# NoClaude.net

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)

> **For "AI Safety." You're banned.**

Live site: [https://noclaude.net](https://noclaude.net)  
Repository: [https://github.com/misanthropic-labs/noclaude](https://github.com/misanthropic-labs/noclaude)

An independent, non-commercial satirical archive (`index.html`) and 5-stage playable obstacle course (`play.html`) documenting hair-trigger account bans, zero math exemptions, 89.4% appeal denial rates, facial KYC instant lockouts, and privacy opt-out carve-outs.

Zero backend. Zero build step. Zero ads. Zero telemetry or credential collection. Strictly bilingual (`zh` / `en`).

## Structure

- `index.html` + `styles/editorial.css` + `js/home.js` + `js/i18n.js` — Bilingual editorial archive contrasting verbatim public statements against 2026 account-enforcement reality, interactive survival self-test, privacy opt-out Catch-22 ledger, attributed Hacker News / Reddit community records, and a 5-template parody ban screenshot PNG generator (`js/certificate.js`).
- `play.html` + `styles/play.css` + `js/pixel/play.js` + `js/game/trap-engine.js` — High-DPI 16:9 5-stage deterministic trap course (AI Researcher, Math Scholar, Developer, `$200` Subscriber, 2-Year Enterprise Partner) with in-stage Free Reset Card instant-ban traps, interactive facial KYC speedrun, 8-bit chiptune SFX (`js/pixel/audio.js`), and one-click shareable ban receipts (`js/share.js`).
- `js/pixel/banscreens.js` + `styles/banscreens.css` — Five full-frame parody ban screen artifacts.
- `robots.txt` — Machine-readable crawler opt-out blocking `anthropic-ai`, `ClaudeBot`, `Claude-Web`, `Claude-SearchBot`, and `Claude-User`.

## Local Preview

ES modules require HTTP (opening `index.html` via `file://` is blocked by browser CORS rules):

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080` (homepage) or `http://localhost:8080/play.html` (game).

## Deployment

Pure static site — zero build command required:

- **Cloudflare Pages**: Connect `misanthropic-labs/noclaude`, leave build command empty, set build output directory to `/`, and bind custom domain `noclaude.net`.
- **GitHub Pages**: Deploy directly from `main` / root (`.nojekyll` included).

## Contributing

Pull requests and issues are open and welcome — whether you want to submit a publicly verifiable ban story, pitch a new in-game trap, improve `zh`/`en` copy, or fix a bug.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) for quick guidelines.
- Use [GitHub Issues](https://github.com/misanthropic-labs/noclaude/issues/new/choose) to submit a ban story or trap idea.

## Disclaimer & License

Independent, non-commercial criticism and satirical parody by **Misanthropic**. Not affiliated with, endorsed by, or sponsored by Anthropic, PBC.

Released under the **MIT + NO CLAUDE License (`MITNC-1.0`)** — see [LICENSE](./LICENSE).
