# Fresh New You refactor design

## Direction

Keep the skincare brand and its original photography while replacing the busy pink and lime presentation with a soft neutral editorial layout. Use generous spacing, clear type hierarchy, muted rose and botanical accents, and product photography as the visual lead. The landing page should move visitors directly into browsing; shop pages should make category and product information easy to scan on desktop and mobile.

## Code and behavior

Migrate the React UI and shared application logic to typed TypeScript/TSX. Consolidate the nearly identical category pages into one reusable catalog route. Define product, cart, user, and form types at boundaries. Preserve Firebase authentication, Firestore products, and admin create/edit flows when Firebase is configured. Keep a clear demo catalog for environments without Firebase configuration so the portfolio page remains usable. Remove placeholder copy, dead code, excessive debug output, and invalid nested interactive elements.

Checkout keeps its current cart-and-payment visual layout. The payment area remains a clearly labeled demo that does not submit or log card details. Show clear loading, empty, and error states. The old contact widget and its unconfigured email server are retired; they were not part of the requested storefront, Firebase, or admin flows.

## Verification

Check TypeScript, production build, and focused tests for catalog filtering, cart totals, and route behavior. Inspect desktop and mobile renders and manually exercise catalog, detail, cart, sign-in entry, and admin gate. Firebase sign-in and admin writes require the user’s connected Firebase configuration for live verification.
