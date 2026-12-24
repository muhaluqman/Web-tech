# Lab Final - F1 Store

- Name: Muhammad Luqman
- Roll number: FA24-BCS-074
- N = 74
- P = 12 (products seeded)
- S = 6 (products per page)
- L = 4 (a stock below this, but above 0, shows "Low stock")

## How to run

1. Start MongoDB.
2. Copy `.env.example` to `.env` and set these variables:
   - `PORT` - server port (3000 if not set)
   - `MONGO_URI` - MongoDB connection string
   - `ADMIN_PASSWORD` - password for the admin panel
   - `SESSION_SECRET` - long random string used to sign the session cookie
3. Run:

```
npm install
npm run seed
npm start
```

4. Open `http://localhost:3000`. The admin panel is at `/admin/login`.

## Routes

- `GET /` - home page with search, category filter, sort and pagination
- `GET /products/:id` - product page
- `GET /admin/login` - login form
- `POST /admin/login` - check the password and start the admin session
- `POST /admin/logout` - destroy the session
- `GET /admin` - redirect to the product list
- `GET /admin/products` - table of all products
- `GET /admin/products/new` - form for a new product
- `POST /admin/products` - create a product
- `GET /admin/products/:id/edit` - form to edit a product
- `POST /admin/products/:id` - update a product
- `POST /admin/products/:id/delete` - delete a product

## Files changed

Compared with the baseline commit (Assignment 4 copy).

### Added

- `app.js`
- `config/db.js`
- `config/shop.js`
- `middlewares/auth.js`
- `middlewares/errors.js`
- `models/Product.js`
- `routes/admin/index.js`
- `routes/auth/index.js`
- `routes/shop/index.js`
- `seed.js`
- `views/404.ejs`
- `views/500.ejs`
- `views/admin/products/form.ejs`
- `views/admin/products/index.ejs`
- `views/auth/login.ejs`
- `views/index.ejs`
- `views/partials/admin-bar.ejs`
- `views/partials/footer.ejs`
- `views/partials/header.ejs`
- `views/partials/stock-label.ejs`
- `views/product.ejs`

### Modified

- `.env.example`
- `.gitignore`
- `README.md`
- `package-lock.json`
- `package.json`
- `public/css/cart.css`

### Removed

- `MuhammadLuqman_FA24-BCS-074-B_Assignment04.pdf`
- `public/js/cart-page.js`
- `public/js/cart.js`
- `public/js/checkout.js`
- `public/js/login.js`
- `public/js/product.js`
- `public/js/products.js`
- `public/js/register.js`
- `server.js`
- `server/README.md`
- `server/config/config.js`
- `server/config/db.js`
- `server/middlewares/auth.js`
- `server/middlewares/errorHandler.js`
- `server/middlewares/logger.js`
- `server/models/Cart.js`
- `server/models/Order.js`
- `server/models/Product.js`
- `server/models/User.js`
- `server/routes/auth.js`
- `server/routes/cart.js`
- `server/routes/orders.js`
- `server/routes/products.js`
- `server/seed.js`
- `server/seed/products.json`
- `views/auth/login.html`
- `views/auth/register.html`
- `views/shop/cart.html`
- `views/shop/checkout.html`
- `views/shop/index.html`
- `views/shop/product.html`

## AI tools used

- Claude (Anthropic)
