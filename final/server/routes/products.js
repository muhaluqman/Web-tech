const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// GET /api/products - all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
});

// GET /api/products/:id - one product
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Product id must be a number" });
  }

  const product = await Product.findOne({ id: id });
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.status(200).json(product);
});

module.exports = router;
