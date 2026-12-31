## Sub-features

- Toggle a favorite from the charger list or details.
- Favorites persist in `localStorage` under `tesla-sc-favorites`.
- "Favorites only" filter and the favorites modal list saved chargers.

## How to get to it (user POV)

Open `/`, click the heart button on a charger, then reload. Open the favorites button in the header to see the saved list.

## Driving it with Playwright

The behavior is covered by unit tests through the hook and components:

```bash
pnpm vitest run src/hooks/useFavorites.test.ts src/components/ChargerList.test.tsx
```

To drive the UI, open `/`, click the heart on the first charger, reload, and confirm the same charger is still marked favorite and appears in the favorites modal.

## Gotchas

- Favorites are client-only; the server HTML always renders without favorites.
- The hook logs to the console on load and save; that is existing behavior, not an error.
