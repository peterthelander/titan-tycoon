# Titan Tycoon: Capital Quest

**[▶ Play the live demo](https://peterthelander.github.io/titan-tycoon/)**

Mobile-first board game: grow a company to a **$1T market cap** by rolling dice, investing in R&D, surviving market events and taking credit agreements.

- `npm install && npm run dev` – local dev
- `npm run build` – type-check and build (`base: './'`, deploys anywhere)
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on push to `main` (enable Pages → Source: GitHub Actions).

## Layout
- `src/data/` – board, companies, events, `creditAgreements.json` (loan decks per company)
- `src/game/` – deterministic reducer (`reducer.ts`), seeded RNG, `useGame` hook; tune balance via constants in `src/data/board.ts`
- `src/components/` – UI
