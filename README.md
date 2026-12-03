# CampusStore 🎒

CampusStore is a mobile **campus-essentials browsing app** built with Expo, React Native, Expo Router and TypeScript. Students can explore stationery, snacks, study gear, bottles and room essentials sold at the North Campus pick-up counter.

> This is a browsing interface only — no login, cart, checkout, backend, storage or payments. The ADD button shows a "cart coming soon" alert.

## Screenshots

| Home + search preview | Category products (FlatList) | Valid but empty category |
|---|---|---|
| ![Home](docs/screenshots/home-search.png) | ![Category](docs/screenshots/category-products.png) | ![Empty](docs/screenshots/empty-category.png) |

| Invalid category ID | Explore tab |
|---|---|
| ![Not found](docs/screenshots/category-not-found.png) | ![Explore](docs/screenshots/explore.png) |

<sub>Captured from the Expo web preview at a 390 px phone viewport. On web, the template's tab bar floats at the top; on iOS/Android the native tab bar sits at the bottom.</sub>

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS), or press `a` / `i` for an emulator/simulator. Press `w` for the web preview. If the app shows stale content, restart with `npx expo start -c`.

Checks:

```bash
npx tsc --noEmit   # type-check
npx expo lint      # lint
```

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)  — native tab navigator, Stack header hidden
│   ├── Home     /          (tabs)/index.tsx
│   │     └── tap CategoryCard → handleCategoryPress → router.push('/category/[id]')
│   └── Explore  /explore   (tabs)/explore.tsx
│         └── tap category row → router.push('/category/[id]')
└── category/[id]  /category/1 … /category/6   (pushed on top of the tabs, has a Back button)
      ├── useLocalSearchParams → id
      ├── categories.find(...)  → one Category or undefined
      ├── products.filter(...)  → Product[] for that category
      ├── valid + products   → 2-column FlatList of ProductCard → ADD → Alert
      ├── valid + 0 products → ListEmptyComponent ("No products here yet")
      └── invalid id         → separate "Category not found" view
```

## Folder tree

```text
src/
├── app/
│   ├── _layout.tsx            # root Stack
│   ├── (tabs)/
│   │   ├── _layout.tsx        # native tabs (AppTabs)
│   │   ├── index.tsx          # Home: header, controlled search, category grid
│   │   └── explore.tsx        # Explore: every category with product counts
│   └── category/
│       └── [id].tsx           # dynamic category screen (FlatList of products)
├── components/
│   ├── CategoryCard.tsx       # reusable category card (props + onPress callback)
│   ├── ProductCard.tsx        # reusable product card (props + onAdd callback)
│   ├── app-tabs.tsx           # native tab navigator (from Expo template)
│   ├── app-tabs.web.tsx       # web version of the tabs (from Expo template)
│   └── …                      # other Expo template helpers (animated splash, themed text/view)
├── data/
│   ├── categories.ts          # Category type + 6 categories
│   └── products.ts            # Product type + 14 products
├── constants/theme.ts         # template theme colours used by the tab bar
└── hooks/                     # template colour-scheme hooks
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must equal an existing Category.id
  name: string;
  price: number;      // numeric; "₹" is added only in the UI
  quantity: string;   // pack size, e.g. "Pack of 5" — not a cart count
  image: string;
};

// Component props
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;   onAdd: (product: Product) => void };
```

Catalog: 6 categories (Stationery, Snacks, Study Gear, Bottles & Flasks, Room Essentials, Lab Supplies) and 14 products — Stationery 4, Snacks 4, Study Gear 2, Bottles & Flasks 2, Room Essentials 2, **Lab Supplies 0** (kept empty on purpose to demonstrate the empty state).

## Test scenarios

| # | Scenario | Steps | Expected |
|---|---|---|---|
| 1 | App launch | Open the app | Home shows header, location row, search box and "Shop by Category" grid; no crash |
| 2 | Controlled search | Type `sticky notes` | Text appears, ✕ clear button appears, "Searching for: sticky notes" preview shows; categories are not filtered |
| 3 | Clear search | Tap ✕ | Input empties, preview and ✕ disappear |
| 4 | Whitespace only | Type spaces | No "Searching for" preview (uses `trim()`) |
| 5 | Category routing | Tap each of the 6 cards | Opens `/category/1` … `/category/6` with the matching header title |
| 6 | Correct products | Open Stationery, Snacks, Study Gear, Bottles & Flasks, Room Essentials | Only that category's products (4/4/2/2/2), two cards per row, count in the header |
| 7 | ADD placeholder | Tap ADD on "Neon Highlighters" | Alert: "Neon Highlighters can't be added yet. The cart is coming soon!" — no counters or cart |
| 8 | Valid empty category | Open Lab Supplies | Header shows "0 products available" and the "No products here yet" empty card |
| 9 | Invalid category | Open `/category/999` (or `/category/abc`) | Separate "Category not found" view with "Back to Home"; header title "Category" |
| 10 | Back navigation | From any category press Back | Returns to Home with the search text still in place |
| 11 | Tabs | Switch Home ↔ Explore | Both tabs work; Explore rows open the correct category |
| 12 | Image fallback | Turn off network and open a category | Cards show "Image unavailable" (products) or the category initial instead of a blank box |
| 13 | Small phone | Run on a small device / scroll | Text stays readable, Home `ScrollView` and category `FlatList` scroll |

## Milestones

| Tag | Milestone |
|---|---|
| `assignment-1` | Static home shell |
| `assignment-2` | Controlled search + reusable category grid |
| `assignment-3` | Stack + Tabs + dynamic category detail screen |
| `assignment-4` | Typed products + category filtering + reusable product card |
| `assignment-5` | FlatList product catalog + empty/invalid states + final polish |

### Assignment 1 — Static home shell

- Replaced the Expo starter Home screen with the CampusStore Home screen.
- Header with app name, tagline "Ready for your next class", campus location and an "Open till 10 PM" pill — laid out with `flexDirection: 'row'` rows.
- Search box with an informative placeholder (uncontrolled for now).
- `ScrollView` with the "Shop by Category" title, intro text, a "How CampusStore works" card and a campus tip.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; every piece of text is inside `<Text>`.

### Assignment 2 — Controlled search + data-driven categories

- Search is now a **controlled** `TextInput`: `searchQuery` state with `value` / `onChangeText`.
- A ✕ clear button appears only when the input is non-empty; a "Searching for: …" preview appears only when `searchQuery.trim()` is non-empty (no filtering yet).
- New `src/data/categories.ts` exports the `Category` type and 6 campus categories.
- New reusable `src/components/CategoryCard.tsx` — props `category: Category` and `onPress: (category: Category) => void`, accessible `Pressable` with image + name.
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

### Assignment 3 — Category navigation

- Root `src/app/_layout.tsx` is now a **Stack** (navy header, white tint). The `(tabs)` group is one Stack screen with `headerShown: false`.
- `src/app/(tabs)/_layout.tsx` keeps the existing native tab navigator (`AppTabs`) — Home and Explore moved into `(tabs)/`.
- New dynamic route `src/app/category/[id].tsx` — one screen for every category.
- Home uses `useRouter()` and `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of the A2 alert.
- Category screen reads the id with typed `useLocalSearchParams<{ id: string }>()` and looks it up with `categories.find(item => item.id === id)`.
- Header title is `category?.name ?? 'Category'`; invalid ids such as `/category/999` show "Category not found" without crashing.

### Assignment 4 — Product data and reusable cards

- New `src/data/products.ts` with the `Product` type and 14 campus products; every `categoryId` matches a real `Category.id`.
- `price` is a `number` in data; the `₹` symbol is only added in the UI.
- New reusable `src/components/ProductCard.tsx` — props `product: Product` and `onAdd: (product: Product) => void`; shows image, name (max 2 lines), pack size, ₹ price and an ADD `Pressable`.
- Category screen used `products.filter(product => product.categoryId === id)` and rendered the matches with `ScrollView` + `map`.
- ADD shows a product-specific "Cart coming soon" `Alert` — no cart state, counters or storage.

### Assignment 5 — Complete browsing experience

- Category products now render in a **`FlatList`**: `data={categoryProducts}`, `renderItem={({ item }) => …}`, `keyExtractor={(item) => item.id}`, `numColumns={2}`, `columnWrapperStyle` for even two-column rows.
- `ListHeaderComponent` shows the category image, name and product count.
- `ListEmptyComponent` explains a **valid category with zero products** (Lab Supplies) and offers "Browse other categories".
- An **invalid id** returns early with a *different* "Category not found" view (no FlatList).
- Safe-area edges: Home/Explore use `top`, the category screen uses `bottom` (the Stack header handles the top).
- Polish: `CategoryCard` and `ProductCard` fall back to an accessible placeholder if a remote image fails to load (`onError` + `useState`).
- Polish: the Explore tab replaces the Expo starter content with a campus Explore screen (category list with product counts, routing to the same `[id]` screen). Unused template components were removed.
- README now documents the navigation flow, folder tree, TypeScript models, test scenarios and screenshots.
