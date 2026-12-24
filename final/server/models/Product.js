const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: { type: Number, unique: true }, // the same product id used in the frontend
  name: String,
  brand: String,
  category: String,
  price: Number,
  type: String,
  description: String,
  sizes: [String],
  images: [String],
});

module.exports = mongoose.model("Product", productSchema);
