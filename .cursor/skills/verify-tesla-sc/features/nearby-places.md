## Sub-features

- Nearby restaurants, cafes, shopping, and other Places within 400m of a charger.
- Walking time and distance, rating stars, price level, and type filter.
- Direct Google Maps links from the place detail view.

## How to get to it (user POV)

Open `/`, select a charger, and open the nearby places action for it. The modal lists places sorted by walking distance.

## Driving it with Playwright

Unit tests cover the modal and the Google Places client with mocks:

```bash
pnpm vitest run src/components/NearbyPlaces.test.tsx src/lib/google-places.test.ts
```

With a real Google Places key in `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, open the modal on a selected charger and confirm places render. Without a key, `/api/places/nearby` returns 500 and the modal shows no places.

## Gotchas

- `test-api-key` is a placeholder; live Places calls fail with it.
- The API route returns 400 when `lat` or `lng` is missing, which is the easy curl probe.
