# BR FGTS & Saque-Aniversário (`br-fgts-saque`)

**Live App**: https://peterkuo.github.io/br-fgts-saque/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator built for Brazil's **FGTS** (`BR` region only). Projects monthly FGTS balance growth from the **8% CLT employer deposit** (with a 2% Jovem Aprendiz option) and calculates the exact annual withdrawal using Caixa Econômica Federal's **official 7-tier Saque-Aniversário percentage + fixed parcel table**.

> **Disclaimer**: For local estimation reference only — not official legal, tax, or financial advice. Calculations follow Law 8.036/1990, Law 13.932/2019, and Caixa Econômica Federal's official 7-tier Saque-Aniversário schedule (2025–2026). Confirm official balances and rules in the Caixa FGTS app.

## Features

- **Exact 7-Tier Saque-Aniversário Calculator**: Applies the official percentage (`50%` down to `5%`) plus fixed parcel (`R$ 0` up to `R$ 2,900`) to your projected birthday-month balance.
- **12-Month Balance Projection Chart**: Pure SVG comparison between keeping funds in *Saque-Rescisão* vs. withdrawing at your birthday under *Saque-Aniversário*, plus the 40% unfair-dismissal fine reference.
- **Interactive 7-Tier Ladder**: Tap any of the 7 official tiers to preview sample balances and verify marginal transitions.
- **Projection Controls in Help (`?`)**: Switch deposit rate (`8% CLT` / `2% Jovem Aprendiz`) and yield model (`TR + 3% p.a.`, `~6.9% p.a.` 2025/26 profit-share ref., or `0%`).
- **100% Local & Offline**: Preferences and inputs stay in `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Portuguese (`pt`) and English (`en`) UI per `(A)`-class region-specific rules (`BR`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/br-fgts-saque/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
