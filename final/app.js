const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");
const connectDB = require("./config/db");
const { LOW_STOCK_LIMIT } = require("./config/shop");
const { notFound, errorHandler } = require("./middlewares/errors");
const shopRoutes = require("./routes/shop");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const requireAdmin = require("./middlewares/auth");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.locals.lowStockLimit = LOW_STOCK_LIMIT;

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax" },
  }),
);
app.use(flash());
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin === true;
  next();
});

app.use("/", shopRoutes);
app.use("/admin", authRoutes);
app.use("/admin", requireAdmin, adminRoutes);
app.use(notFound);
app.use(errorHandler);

if (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD) {
  console.error("SESSION_SECRET and ADMIN_PASSWORD must be set in the .env file.");
  process.exit(1);
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
