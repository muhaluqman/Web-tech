const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");

const connectDB = require("./server/config/db");
const logger = require("./server/middlewares/logger");
const errorHandler = require("./server/middlewares/errorHandler");

const authRoutes = require("./server/routes/auth");
const productRoutes = require("./server/routes/products");
const orderRoutes = require("./server/routes/orders");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

const sendView =
  (...segments) =>
  (req, res) =>
    res.sendFile(path.join(__dirname, "views", ...segments));

app.get("/", sendView("shop", "index.html"));
app.get("/product", sendView("shop", "product.html"));
app.get("/cart", sendView("shop", "cart.html"));
app.get("/checkout", sendView("shop", "checkout.html"));
app.get("/login", sendView("auth", "login.html"));
app.get("/register", sendView("auth", "register.html"));

app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});
app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
