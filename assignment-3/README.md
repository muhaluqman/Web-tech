# Assignment 3 — Making It Interactive

Same reference site as Assignment 2 (the official F1 Store).

## Running

`fetch()` does not work when a page is opened directly from the file system, so serve the folder that contains both `assignment-2/` and `assignment-3/` (the pages load images from `assignment-2/content/`).

```
python -m http.server
```

Then open `http://localhost:8000/assignment-3/views/shop/index.html`.

## Structure

- `views/shop/` — `index.html`, `product.html`, `cart.html`, `checkout.html`
- `public/css/` — `style.css`, `product.css` (from Assignment 2), `cart.css` (red accents, cart and checkout)
- `public/js/` — `cart.js` (shared cart), `products.js` (home grid), `product.js` (product page), `cart-page.js`, `checkout.js`
- `public/data/products.json` — product data loaded with `fetch`
