# CampusStore 🎒

CampusStore is a mobile **campus-essentials browsing app** built with Expo, React Native, Expo Router and TypeScript. Students can explore stationery, snacks, study gear, bottles and room essentials sold at the North Campus pick-up counter.

> This is a browsing interface only — no login, cart, checkout, backend or payments.

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS), or press `a` / `i` for an emulator/simulator. Press `w` for the web preview.

Checks:

```bash
npx tsc --noEmit   # type-check
npx expo lint      # lint
```

## Milestones

| Tag | Milestone |
|---|---|
| `assignment-1` | Static home shell |

### Assignment 1 — Static home shell

- Replaced the Expo starter Home screen with the CampusStore Home screen (`src/app/index.tsx`).
- Header with app name, tagline "Ready for your next class", campus location and an "Open till 10 PM" pill — laid out with `flexDirection: 'row'` rows.
- Search box with an informative placeholder (uncontrolled for now).
- `ScrollView` with the "Shop by Category" title, intro text, a "How CampusStore works" card and a campus tip.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; every piece of text is inside `<Text>`.
