const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const express = require("express");
const connectDB = require("./config/db");
const { LOW_STOCK_LIMIT } = require("./config/shop");
const { notFound, errorHandler } = require("./middlewares/errors");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.locals.lowStockLimit = LOW_STOCK_LIMIT;

app.use(express.static(path.join(__dirname, "public")));
app.use("/", shopRoutes);
app.use(notFound);
app.use(errorHandler);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
