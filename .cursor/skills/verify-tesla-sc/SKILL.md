---
name: verify-tesla-sc
description: 'Drive the tesla-sc Next.js supercharger finder (home page, search/filter, map, favorites, nearby places) in a real browser and API, capture proof, and clean up. Use after changing src/app, src/components, src/hooks, src/lib, or the API routes.'
---

# Verify tesla-sc

The app is a Next.js 14 App Router site. Users search and filter Tesla Superchargers, see them on a Leaflet map, favorite them in localStorage, and open a Google Places nearby-places modal. The JSON API routes are `/api/health`, `/api/tesla-superchargers`, and `/api/places/nearby`.

## Launch

Run from the repository root. Install once, build once, then start the production server on port 3000.

```bash
pnpm install --frozen-lockfile
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=test-api-key pnpm build
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=test-api-key ./node_modules/.bin/next start > /tmp/verify-tesla-sc-server.log 2>&1 &
echo $! > /tmp/verify-tesla-sc-server.pid
```

Wait until the health endpoint answers:

```bash
for i in $(seq 1 30); do
  curl -sf http://localhost:3000/api/health >/dev/null && break
  sleep 1
done
```

Start `next` directly rather than through `pnpm start`: then the PID in `/tmp/verify-tesla-sc-server.pid` is the server process itself, and cleanup kills only it. `pnpm dev` also works for UI checks, but the built server is what CI ships.

## Doctor

Read-only check that the instance is worth driving. Run it before any drive when anything looks off.

```bash
curl -sf http://localhost:3000/api/health
curl -sf http://localhost:3000/api/tesla-superchargers | head -c 200
```

The health response must be JSON with `"status":"healthy"` and the supercharger response must contain a `chargers` array. `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=test-api-key` is a placeholder: `/api/places/nearby` calls Google and returns 500 with that key, so nearby-places is driven through its unit tests and the modal UI, not live Places data.

## Drive

Playwright is installed. The config runs the dev server itself outside CI, so start the server above first and set `CI=true` to reuse it. Use the local Chrome binary on macOS when Playwright browsers are not downloaded.

```bash
mkdir -p /tmp/verify-tesla-sc
CI=true \
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  pnpm exec playwright test e2e/ci-basic.spec.ts --project=chromium --reporter=list \
  | tee /tmp/verify-tesla-sc/playwright-ci-basic.txt
```

`e2e/ci-basic.spec.ts` drives the home page, charger list, search, country filter, charger selection, geolocation distance, and mobile bottom sheet. For one feature, pick a spec from `features/` below and run it the same way.

## Evidence

Keep proof under `/tmp/verify-tesla-sc/`:

- `playwright-<spec>.txt` from the command above. It must show `passed` and the test count, not just exit 0.
- `health.json` and `chargers.json` from `curl -sf` against the doctor endpoints.
- `home.png` captured with Playwright when the change is visual (`page.screenshot({ path: '/tmp/verify-tesla-sc/home.png' })`).

The evidence directory survives cleanup.

## Cleanup

Kill only the server this skill started, then remove the PID file:

```bash
kill "$(cat /tmp/verify-tesla-sc-server.pid)" 2>/dev/null || true
rm -f /tmp/verify-tesla-sc-server.pid
```

Never kill by process name; other worktrees run their own servers on port 3000.

## Helpers

No extra helper scripts. The commands above are the whole harness.
