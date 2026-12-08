# Glowra — Beauty & Skincare E-Commerce Template

Pure HTML / CSS / vanilla JS. No build step, no dependencies (only Google Fonts).

## Pages
index · shop (filter / search / sort) · product (`?id=`) · cart (promo code `GLOW10`) · about · contact

## Customise
- **Colours / fonts:** `:root` tokens at the top of `css/style.css`
- **Brand name, nav, footer:** `js/main.js` (`BRAND`, `renderLayout`)
- **Products & categories:** `js/products.js`. Product art is generated SVG; swap for `<img>` tags when using real photos
- **Checkout:** hook your payment gateway in `initCart` (`#checkout` click handler)

Cart and wishlist persist in `localStorage`. Animations respect `prefers-reduced-motion`.
Open `index.html` directly, or run `python3 -m http.server`.
