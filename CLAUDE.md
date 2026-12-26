# Roast My Run

Web app that connects to Strava and has Google Gemini write roasts of a run. Live at https://roast-my-run.javierferrersb.dev. Next.js, Tailwind CSS, `next-intl`. `README.md` describes the app and `docs/SETUP.md` the API keys.

## Commands

```bash
pnpm dev      # http://localhost:3000, needs .env.local
pnpm build
pnpm test     # unit tests; stays open and runs again after each change
pnpm verify   # everything before a push: types, unit tests, build, browser tests
```

- The commit hook runs the unit tests and the browser tests.
- The browser tests need the browser of Playwright: `pnpm exec playwright install chromium`.
- `pnpm-lock.yaml` is in `.gitignore`, so versions can differ between computers.

## Rules

- Work on a branch and open a pull request. A push to `main` goes live.
- The keys stay in `.env.local`. Never put `GEMINI_API_KEY` or `STRAVA_CLIENT_SECRET` in code that runs in the browser, or in a commit.
- Strava activity IDs are strings (`id_str`) everywhere. As numbers, the long ones lose digits.
- Every text exists in all four languages, in `messages/`: English, Spanish, French and German.
- Add a test with each change in behavior.
