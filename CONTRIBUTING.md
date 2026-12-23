# Contributing to NoClaude.net

Contributions, PRs, translations, bug fixes, new in-game traps, and verified community ban stories are all open and welcome.

## Ways to Contribute

- **Submit a Ban Story**: Open an issue using the *Submit a Ban Story* template with a publicly verifiable link (Hacker News, Reddit, X, or public write-up).
- **Pitch or Build a Trap**: Propose new workspace traps or open a PR touching `js/game/trap-engine.js` and `js/i18n.js`.
- **Polish Copy or Translations**: Help keep both `zh` and `en` sharp, idiomatic, and strictly single-language per mode.
- **Fix Bugs / Mobile UX**: Everything is pure static HTML, CSS, and vanilla ES modules — zero build step required.

## Ground Rules

1. **Verifiable facts only**: Never fabricate statistics, dates, or quotes. Cite public sources for factual claims.
2. **Zero corporate trademark imitation**: Do not add Anthropic/Claude official logos or third-party vendor logos (`Persona`, `Yoti`, `Intercom Fin`, etc.) to UI or image assets.
3. **Zero private PII**: Never commit personal emails, real account IDs, credentials, or unredacted documents.
4. **Keep it clean**: Zero emojis in code/copy, zero tracking scripts, zero external build toolchains.
5. **Run a quick syntax check** before opening a PR:
   ```bash
   for f in js/*.js js/*/*.js; do node --check "$f"; done
   ```

## License

By submitting a pull request or contribution, you agree that your contribution is released under the project's **MIT + NO CLAUDE License (`MITNC-1.0`)** — see [LICENSE](./LICENSE).
