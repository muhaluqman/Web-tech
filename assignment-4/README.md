# Assignment 4 — A Real Backend: API, Database, and Login

Same reference site as Assignment 2 (the official F1 Store).

The Assignment 3 frontend now talks to a real Express + MongoDB backend instead of reading `products.json`.

## Running

See `server/README.md` for the full steps. Short version:

```
cd server
npm install
(copy .env.example to .env)
npm run seed
npm start
```

Then open `http://localhost:3000`.

Keep this `assignment-4/` folder next to `assignment-2/` (the pages load images from `assignment-2/content/`).

## Structure

- `server/` — backend (Express, MongoDB, JWT login)
- `views/shop/` — `index.html`, `product.html`, `cart.html`, `checkout.html`
- `views/auth/` — `login.html`, `register.html`
- `public/css/` — same CSS as Assignment 3
- `public/js/` — Assignment 3 scripts, now using `fetch("/api/...")`, plus `login.js` and `register.js`
