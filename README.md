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
| `assignment-3` | Stack + Tabs + dynamic category detail screen |
| `assignment-4` | Typed products + category filtering + reusable product card |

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

### Assignment 3 — Category navigation

- Root `src/app/_layout.tsx` is now a **Stack** (navy header, white tint). The `(tabs)` group is one Stack screen with `headerShown: false`.
- `src/app/(tabs)/_layout.tsx` keeps the existing native tab navigator (`AppTabs`) — Home and Explore moved into `(tabs)/`.
- New dynamic route `src/app/category/[id].tsx` — one screen for every category (no per-category files).
- Home uses `useRouter()` and `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of the A2 alert.
- Category screen reads the id with typed `useLocalSearchParams<{ id: string }>()` and looks it up with `categories.find(item => item.id === id)`.
- Header title is `category?.name ?? 'Category'`; a valid category shows its name and a "Products coming next" placeholder.
- Invalid ids such as `/category/999` show "Category not found" with a Back to Home button — no crash.

### Assignment 4 — Product data and reusable cards

- New `src/data/products.ts` exports the `Product` type `{ id, categoryId, name, price, quantity, image }` and **14 campus products** — at least 2 in each of 5 categories. Every `categoryId` matches a real `Category.id`; Lab Supplies (`'6'`) is intentionally empty.
- `price` is a `number` in data; the `₹` symbol is only added in the UI. `quantity` is the pack size (e.g. `Pack of 5`), not a cart count.
- New reusable `src/components/ProductCard.tsx` — props `product: Product` and `onAdd: (product: Product) => void`; shows image, name (max 2 lines), pack size, ₹ price and an ADD `Pressable`.
- Category screen uses `products.filter(product => product.categoryId === id)` and renders the matches with `ScrollView` + `map` (`key={product.id}`) in a 2-column grid, plus a product count.
- ADD shows a product-specific "Cart coming soon" `Alert` — no cart state, counters or storage.
- Unknown category handling from A3 is unchanged.
