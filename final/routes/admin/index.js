const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.redirect("/admin/products");
});

router.get("/products", (req, res) => {
  res.render("admin/products/index");
});

module.exports = router;
