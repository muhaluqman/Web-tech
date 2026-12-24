const express = require("express");
const mongoose = require("mongoose");
const Product = require("../../models/Product");
const { PAGE_SIZE } = require("../../config/shop");

const router = express.Router();

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 },
};

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function readText(value) {
  return typeof value === "string" ? value.trim() : "";
}

router.get("/", async (req, res) => {
  const q = readText(req.query.q).slice(0, 100);
  const category = readText(req.query.category);
  const sort = Object.hasOwn(SORTS, req.query.sort) ? req.query.sort : "newest";

  const filter = {};
  if (q) {
    filter.name = { $regex: escapeRegex(q), $options: "i" };
  }
  if (category) {
    filter.category = category;
  }

  const total = await Product.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  let page = Number(req.query.page);
  if (!Number.isInteger(page) || page < 1) {
    page = 1;
  }
  page = Math.min(page, totalPages);

  const products = await Product.find(filter)
    .sort(SORTS[sort])
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE);
  const categories = await Product.distinct("category");
  const storeIsEmpty = (await Product.countDocuments()) === 0;

  const pageUrl = (number) => {
    const params = new URLSearchParams({ q, category, sort, page: number });
    return `/?${params.toString()}#products`;
  };

  res.render("index", {
    products,
    categories,
    storeIsEmpty,
    total,
    totalPages,
    page,
    q,
    category,
    sort,
    pageUrl,
  });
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
