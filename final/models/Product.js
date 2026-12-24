const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    price: {
      type: Number,
      cast: "Price must be a number",
      required: [true, "Price is required"],
      min: [0, "Price cannot be below 0"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Apparel", "Headwear", "Collectibles"],
        message: "Category must be Apparel, Headwear or Collectibles",
      },
    },
    image: { type: String },
    description: { type: String },
    stock: {
      type: Number,
      cast: "Stock must be a number",
      required: [true, "Stock is required"],
      default: 10,
      min: [0, "Stock cannot be below 0"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
