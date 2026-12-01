# Fresh New You TypeScript Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Refresh Fresh New You as a responsive editorial skincare storefront with typed React code while preserving Firebase sign-in and admin product tools.

**Architecture:** Replace the legacy Create React App toolchain and duplicated page components with a Vite TypeScript app. Keep product, cart, auth, and admin responsibilities separate; use the modular Firebase SDK when configured and a clearly labeled demo catalog otherwise.

**Tech Stack:** React, TypeScript, Vite, Firebase Auth/Firestore/Storage, CSS.

**Spec:** `docs/refactor-design.md`

## Global Constraints

- Preserve Firebase sign-in and admin product create/edit flows when configured.
- Use a soft neutral editorial skincare look while retaining existing brand assets.
- Keep checkout's current cart-and-payment layout; its payment area is a non-submitting demo and must not log card details.
- GitHub Pages base path is `/fny/`.

## Review Focus

- Missing Firebase configuration shows a usable demo catalog rather than a broken loading state.
- Non-admin users cannot reach product mutation controls from the UI.
- Malformed product records do not crash the catalog.
- Cart quantities and totals remain correct after refresh.
- Checkout never logs or transmits card field values.

---

### Task 1: Typed app foundation and product data

**Files:** `package.json`, `vite.config.mts`, `tsconfig.json`, `index.html`, `app/main.tsx`, `app/types.ts`, `app/data/demoProducts.ts`, `app/lib/firebase.ts`, `app/lib/products.ts`.

**Interfaces:** `Product`, `CartItem`, `getProducts`, `createProduct`, `updateProduct`, `deleteProduct`, `firebaseEnabled`.

- [x] Add a Vite TypeScript toolchain and replace the old bundler configuration.
- [x] Define product models and validation for Firestore records.
- [x] Add Firebase modular initialization and demo catalog fallback.
- [x] Add focused tests for filtering and malformed records; run them.
- [x] Confirm `npm run typecheck` and `npm run build` work.

### Task 2: Storefront and visual refresh

**Files:** `app/App.tsx`, `app/components/Header.tsx`, `app/components/ProductCard.tsx`, `app/pages/Home.tsx`, `app/pages/Catalog.tsx`, `app/pages/ProductDetail.tsx`, `app/styles.css`.

**Interfaces:** React routes for `/`, `/All`, `/Body`, `/Face`, `/Lips`, and `/item/:id`.

- [x] Build shared navigation, hero, catalog, product detail, loading, and empty states.
- [x] Replace placeholder copy with concise, accurate mock storefront copy.
- [x] Implement the chosen editorial visual system and responsive layouts.
- [x] Run build and inspect desktop/mobile renders; fix observed issues.

### Task 3: Cart, checkout, auth, and admin

**Files:** `app/lib/cart.ts`, `app/context/CartContext.tsx`, `app/context/AuthContext.tsx`, `app/pages/Checkout.tsx`, `app/pages/SignIn.tsx`, `app/pages/SignUp.tsx`, `app/pages/AdminProductForm.tsx`.

**Interfaces:** `useCart()`, `useAuth()`, `/Checkout`, `/SignIn`, `/SignUp`, `/Create`, `/item/:id/edit`.

- [x] Add typed cart state with browser persistence and total calculations.
- [x] Preserve checkout layout and label payment controls as demo only; remove sensitive logging.
- [x] Connect Firebase auth and admin claim checks when configured.
- [x] Add admin product create/edit and image upload, gated in the UI.
- [x] Test cart behavior and admin gate; run build.

### Task 4: Documentation and release check

**Files:** `README.md`, `.github/workflows/deploy.yml`, `DESIGN.md`.

- [x] Document setup, Firebase environment variables, demo behavior, and GitHub Pages deployment.
- [x] Run clean install, typecheck, tests, and production build.
- [x] Inspect storefront and checkout in desktop/mobile browsers.
- [x] Run Impeccable detector and finish review; fix findings.
- [x] Commit the reviewed refactor on its branch for user review.
