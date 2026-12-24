const express = require("express");
const mongoose = require("mongoose");
const Product = require("../../models/Product");

const router = express.Router();

const CATEGORIES = Product.schema.path("category").enumValues;
const FIELDS = ["name", "price", "category", "image", "description", "stock"];

function readForm(body = {}) {
  return Object.fromEntries(
    FIELDS.map((field) => [field, typeof body[field] === "string" ? body[field] : ""]),
  );
}

function renderForm(res, { status = 200, title, action, values, errors = [] }) {
  res.status(status).render("admin/products/form", {
    title,
    action,
    values,
    errors,
    categories: CATEGORIES,
  });
}

function errorMessages(error) {
  return Object.values(error.errors).map((item) => item.message);
}

async function findProduct(req, res, next) {
  const { id } = req.params;
  const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

  if (!product) {
    return res.status(404).render("404", { message: "Product not found" });
  }

  res.locals.product = product;
  next();
}

router.get("/", (req, res) => {
  res.redirect("/admin/products");
});

router.get("/products", async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1, _id: -1 });
  res.render("admin/products/index", { products, messages: req.flash("success") });
});

router.get("/products/new", (req, res) => {
  renderForm(res, {
    title: "Add product",
    action: "/admin/products",
    values: { ...readForm(), stock: 10 },
  });
});

router.post("/products", async (req, res) => {
  const values = readForm(req.body);

  try {
    await Product.create(values);
  } catch (error) {
    if (error.name !== "ValidationError") {
      throw error;
    }
    return renderForm(res, {
      status: 422,
      title: "Add product",
      action: "/admin/products",
      values,
      errors: errorMessages(error),
    });
  }

  req.flash("success", "Product created");
  res.redirect("/admin/products");
});

router.get("/products/:id/edit", findProduct, (req, res) => {
  const { product } = res.locals;
  renderForm(res, {
    title: "Edit product",
    action: `/admin/products/${product.id}`,
    values: product,
  });
});

router.post("/products/:id", findProduct, async (req, res) => {
  const { product } = res.locals;
  const values = readForm(req.body);

  try {
    await Product.findByIdAndUpdate(product.id, values, { runValidators: true });
  } catch (error) {
    let errors;
    if (error.name === "ValidationError") {
      errors = errorMessages(error);
    } else if (error.name === "CastError") {
      errors = [`${error.path === "price" ? "Price" : "Stock"} must be a number`];
    } else {
      throw error;
    }
    return renderForm(res, {
      status: 422,
      title: "Edit product",
      action: `/admin/products/${product.id}`,
      values,
      errors,
    });
  }

  req.flash("success", "Product updated");
  res.redirect("/admin/products");
});

router.post("/products/:id/delete", findProduct, async (req, res) => {
  await res.locals.product.deleteOne();
  req.flash("success", "Product deleted");
  res.redirect("/admin/products");
});

module.exports = router;
