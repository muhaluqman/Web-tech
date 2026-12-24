const express = require("express");
const mongoose = require("mongoose");
const Product = require("../../models/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.render("index", { products });
});

router.get("/products/:id", async (req, res) => {
  const { id } = req.params;
  const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

  if (!product) {
    return res.status(404).render("404", { message: "Product not found" });
  }

  const related = await Product.find({ _id: { $ne: product._id } }).limit(6);
  res.render("product", { product, related });
});

module.exports = router;
