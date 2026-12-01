# Fresh New You

A skincare storefront and portfolio project by **Mai C.** The refactor keeps the brand photography, product browsing, Firebase account flow, and admin catalog tools in a cleaner TypeScript and React app.

## Run locally

Use Node 24 and npm:

```sh
npm ci
npm run dev
```

Open `http://localhost:3012/fny/`. Without Firebase settings, the app shows a clearly labeled six-product demo catalog. You can browse, search, sort, add items to the browser-stored cart, and complete a **demo** checkout. The payment preview is disabled and does not collect card details or place an order.

## Firebase setup

Copy `.env.example` to `.env.local` and fill in the settings for your Firebase project. Vite exposes variables beginning with `VITE_` in the browser, so these must be Firebase **client configuration**, never service-account credentials or private keys.

When Firebase is configured, the app uses email/password Authentication, reads products from the Firestore `items` collection, and supports admin product create/edit/delete and image upload to Firebase Storage. Existing product fields are `title`, `description`, `price`, `category`, `img`, and `rating`. Category values are normalized to face, body, lips, or other.

An admin account must receive the `admin: true` **custom claim** from a trusted Firebase Admin SDK environment. Firestore and Storage rules must also enforce that claim for writes. The previous hard-coded admin email is intentionally not used as an authorization check. Enable Email/Password sign-in and add the deployed domain to Firebase Authentication authorized domains as needed. This repository contains no Firebase credentials or rules, so connected sign-in and admin writes have not been live-tested here.

## Checks and deployment

```sh
npm run typecheck
npm run format:check
npm test
npm run build
```

The GitHub Pages workflow builds `dist` with the `/fny/` base path. A copy of `index.html` becomes `404.html` so direct links to routes can load. To connect Firebase on Pages, set the `VITE_FIREBASE_*` repository secrets used by the workflow. The static Pages site otherwise remains the demo catalog.

## Notes

The original contact widget depended on an unconfigured email server. That server and widget were removed during cleanup. Checkout remains a portfolio demo in the original cart/payment layout.

Original project and design: **Mai C.** Copyright © 2020. [MIT License](https://choosealicense.com/licenses/mit/).
