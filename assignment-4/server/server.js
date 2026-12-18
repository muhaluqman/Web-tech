const express = require("express");
const path = require("path");
const config = require("./config/config");
const connectDB = require("./config/db");
const logger = require("./middlewares/logger");

const app = express();

app.use(logger); // custom middleware: log every request
app.use(express.json()); // lets us read JSON sent with fetch

// API routes
app.use("/api/products", require("./routes/products"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));

// Frontend files (the pages load images from assignment-2/content)
app.use("/public", express.static(path.join(__dirname, "..", "public")));
app.use("/views", express.static(path.join(__dirname, "..", "views")));
app.use("/assignment-2", express.static(path.join(__dirname, "..", "..", "assignment-2")));
app.get("/", (req, res) => res.redirect("/views/shop/index.html"));

// If anything crashes inside a route, answer with a 500 instead of hanging.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: "Something went wrong on the server" });
});

// Connect to MongoDB first, then start listening.
connectDB()
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(config.port, () => {
      console.log("Server running at http://localhost:" + config.port);
    });
  })
  .catch((err) => console.error("Could not connect to MongoDB:", err.message));
