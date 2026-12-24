// Run once with:  npm run seed
// Fills the products collection from seed/products.json.
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./seed/products.json");

async function seed() {
  await connectDB();

  for (const p of products) {
    // update the product if it exists, otherwise add it
    await Product.updateOne({ id: p.id }, p, { upsert: true });
  }

  console.log("Database ready: " + products.length + " products.");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
