# Kestrel-web

Marketing, download, and documentation site for [Kestrel](https://github.com/suryanshp1/Kestrel) — built with **Astro 5** (`output: 'static'`), **MDX**, self-hosted `Inter` and `IBM Plex Mono`, and deployed to **Cloudflare Pages** (`https://kestrel-web.pages.dev`).

Visual architecture follows [`DESIGN.md`](DESIGN.md): single dark mode (`#0a0a0a` canvas, `#111111` surface, `#f5a623` accent), visible `1px` structural grid, sharp `0px` panels, pill-shaped `9999px` actions and install commands, and zero external runtime requests (`connect-src 'none'`).

## Local Development

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # Static output in dist/
npm run preview  # Serve dist/ locally
```

## Release Sync

At build time, `src/lib/github.ts` reads the latest published release from `suryanshp1/Kestrel` (DMG URL, size, and `.sha256` asset) and falls back cleanly to `FALLBACK_*` constants for offline or rate-limited builds.

```text
suryanshp1/Kestrel (tag vX.Y.Z)
  ├─▶ suryanshp1/homebrew-tap (Casks/kestrel.rb)
  └─▶ repository_dispatch: release_published
        └─▶ .github/workflows/deploy.yml → wrangler pages deploy dist
```

## Related Repositories

- [`suryanshp1/Kestrel`](https://github.com/suryanshp1/Kestrel) — native macOS browser (Swift 6 + Rust `kestrel-core` + `kestrel` CLI)
- [`suryanshp1/homebrew-tap`](https://github.com/suryanshp1/homebrew-tap) — Homebrew Cask (`brew install --cask suryanshp1/tap/kestrel`)
