## Sub-features

- Leaflet map with OpenStreetMap tiles and charger markers.
- Current location marker and "Use Current Location" button.
- Selecting a charger highlights it and shows its details.

## How to get to it (user POV)

Open `/`. The map container has `id="leaflet-map"`. On mobile it is behind the bottom sheet.

## Driving it with Playwright

```bash
CI=true PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  pnpm exec playwright test e2e/ci-basic.spec.ts --project=chromium --reporter=list
```

`should load home page` asserts `#leaflet-map` is visible. `should select charger` clicks the first `[class*="cursor-pointer"]` and expects the `bg-blue-50` selected class. `should handle location permission` grants geolocation at Tokyo and expects a distance matching `/\d+\.\d+ km/`.

## Gotchas

- Map tiles come from the network; a blocked network makes tiles blank but the container and markers still render.
- `src/components/Map.test.tsx` is skipped and asserts nothing; do not use it as proof.
