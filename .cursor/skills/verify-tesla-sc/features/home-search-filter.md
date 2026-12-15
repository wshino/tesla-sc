## Sub-features

- Text search across charger name, city, and address (300ms debounce).
- Filters for status, country, amenities, minimum stalls, and favorites only.
- Active filter count and "Clear All Filters".

## How to get to it (user POV)

Open `/`. The search input and `Filters` button sit above the charger list in the left sidebar on desktop and inside the bottom sheet on mobile.

## Driving it with Playwright

```bash
CI=true PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  pnpm exec playwright test e2e/ci-basic.spec.ts --project=chromium --reporter=list
```

The `should search for chargers` and `should filter chargers` tests fill `input[placeholder*="Search"]` with `Tokyo`, open `button:has-text("Filters")`, and select `Japan` in the country `<select>`. The charger list must keep at least one `[class*="cursor-pointer"]` item.

## Gotchas

- The filter button text includes the active count once a filter is applied, so match it before clicking a filter or use the first button.
- Search is debounced; wait for the list to change before counting items.
