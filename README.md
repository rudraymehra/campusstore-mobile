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
| `assignment-2` | Controlled search + reusable category grid |

### Assignment 1 — Static home shell

- Replaced the Expo starter Home screen with the CampusStore Home screen (`src/app/index.tsx`).
- Header with app name, tagline "Ready for your next class", campus location and an "Open till 10 PM" pill — laid out with `flexDirection: 'row'` rows.
- Search box with an informative placeholder (uncontrolled for now).
- `ScrollView` with the "Shop by Category" title, intro text, a "How CampusStore works" card and a campus tip.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; every piece of text is inside `<Text>`.

### Assignment 2 — Controlled search + data-driven categories

- Search is now a **controlled** `TextInput`: `searchQuery` state with `value` / `onChangeText`.
- A ✕ clear button appears only when the input is non-empty; a "Searching for: …" preview appears only when `searchQuery.trim()` is non-empty (no filtering yet).
- New `src/data/categories.ts` exports the `Category` type and 6 campus categories (Stationery, Snacks, Study Gear, Bottles & Flasks, Room Essentials, Lab Supplies).
- New reusable `src/components/CategoryCard.tsx` — props `category: Category` and `onPress: (category: Category) => void`, accessible `Pressable` with image + name.
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name (navigation comes in A3).
