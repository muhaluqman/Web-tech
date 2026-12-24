const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const requireLogin = require("../middlewares/auth");
const router = express.Router();

// POST /api/orders - save the cart as an order (only for logged-in users)
router.post("/", requireLogin, async (req, res) => {
  const items = req.body && req.body.items;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Your cart is empty" });
  }

  // Check every item and take the price from the database (not from the browser).
  let total = 0;
  const lines = [];
  for (const item of items) {
    const productId = Number(item.id);
    const qty = Number(item.qty);
    if (!Number.isInteger(productId) || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ error: "Each item needs a valid id and a quantity of 1 or more" });
    }
    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(400).json({ error: "Product " + productId + " does not exist" });
    }
    total += product.price * qty;
    lines.push({ productId: productId, size: item.size || "", qty: qty, price: product.price });
  }

  // Save the order for the logged-in user.
  const order = await Order.create({ user: req.user.id, total: total, items: lines });
  res.status(201).json({ message: "Order placed", orderId: order.id, total: total });
});

module.exports = router;
