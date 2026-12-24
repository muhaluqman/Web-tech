# F1 Store server

Express (Node.js) backend with a MongoDB database (using Mongoose).

## What it expects

- Node.js 18 or newer
- MongoDB running on `127.0.0.1:27017` (MongoDB Community Server; Compass is just the viewer)
- A `.env` file in this folder (see below). The database `f1store` is created automatically.

## How to run

1. Make sure MongoDB is running. In Compass, connecting to `mongodb://127.0.0.1:27017` should work.

2. Create your private settings file. In the `server` folder, copy `.env.example` to a new file named `.env`:

   ```
   copy .env.example .env
   ```

   Then open `.env` and change `JWT_SECRET` to any long random text. `MONGO_URI` can stay as it is for a local MongoDB.

3. Install and add the products (once):

   ```
   npm install
   npm run seed
   ```

4. Start the server:

   ```
   npm start
   ```

5. Open http://localhost:3000

## Keeping secrets off GitHub

- `.env` holds the private settings and is listed in `.gitignore`, so it is never uploaded.
- `.env.example` is uploaded on purpose: it only has fake placeholder values.
- If you use MongoDB Atlas, its connection string contains your password. Put it only in `.env`.

## API

| Method | URL | Needs login | Success | Errors |
| ------ | --- | ----------- | ------- | ------ |
| GET | `/api/products` | no | 200 | |
| GET | `/api/products/:id` | no | 200 | 400 bad id, 404 not found |
| POST | `/api/auth/register` | no | 201 | 400 missing fields, 409 email taken |
| POST | `/api/auth/login` | no | 200 + token | 400 missing fields, 401 wrong login |
| POST | `/api/orders` | **yes** | 201 | 400 bad cart, 401 not logged in |

Login sends back a token. The browser keeps it and sends it as `Authorization: Bearer <token>` on protected routes.

## Files

- `server.js` — connects to MongoDB, adds the middleware and routes, starts Express
- `seed.js` — loads `seed/products.json` into the `products` collection
- `config/` — settings from `.env` (`config.js`) and the database connection (`db.js`)
- `models/` — `Product.js`, `User.js`, `Order.js` (what each collection looks like)
- `middlewares/logger.js` — prints every request
- `middlewares/auth.js` — checks the token (returns 401 without a valid one)
- `routes/` — `products.js`, `auth.js`, `orders.js`

## Collections

`users` (email, hashed password), `products`, `orders` (user, total, and the list of items with size, qty, price)
