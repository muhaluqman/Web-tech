const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "McLaren Special Edition Singapore Driver Tee - Unisex",
    price: 119,
    category: "Apparel",
    image: "https://images.footballfanatics.com/mclaren-f1-team/mclaren-special-edition-singapore-driver-tee-unisex_ss5_p-203850621+pv-1+u-fa140de0z4tuognc03l6+v-0jjksyn99schv1mde9yv.jpg?_hv=2&w=800",
    description: "Celebrate race week in Singapore with the special edition McLaren driver tee.",
    stock: 15,
  },
  {
    name: "Oracle Red Bull Racing 2026 Team Full Zip Hoodie - Unisex",
    price: 76,
    category: "Apparel",
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-2026-team-full-zip-hoodie-unisex_ss5_p-203284852+u-giqeakh89roz4j8km2s3+v-f1iofm5cjtgnecprdol8.jpg?_hv=2&w=800",
    description: "Support your team in the upcoming race week with the 2026 team full zip hoodie.",
    stock: 3,
  },
  {
    name: "Oracle Red Bull Racing 2026 Team Set Up Polo",
    price: 100.8,
    category: "Apparel",
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-2026-team-set-up-polo_ss5_p-203284846+u-rl80itriba1kzjsfhgrx+v-dq0yskqigutewtqdsetq.jpg?_hv=2&w=800",
    description: "The 2026 team set up polo worn by the Red Bull Racing crew on race weekends.",
    stock: 0,
  },
  {
    name: "Max Verstappen Red Bull Racing 2026 Orange Lion Helmet - 1:4 Model",
    price: 92,
    category: "Collectibles",
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-max-verstappen-1:4-2026-orange-helmet_ss5_p-204169263+u-fg5vxder5s6vkjprsjh7+v-ohwl7w9werzax4swo9gp.jpg?_hv=2&w=800",
    description: "A 1:4 scale model of Max Verstappen's 2026 orange lion helmet.",
    stock: 8,
  },
  {
    name: "Oracle Red Bull Racing Classic Racing Jacket - Unisex",
    price: 166.4,
    category: "Apparel",
    image: "https://images.footballfanatics.com/red-bull-racing/oracle-red-bull-racing-classic-racing-jacket-unisex_ss5_p-203495680+u-6pwhr2a5mqklfdiwrdmm+v-qru7h6d6cvnwbzpcdbij.jpg?_hv=2&w=800",
    description: "A classic racing jacket in Red Bull Racing colours.",
    stock: 12,
  },
  {
    name: "Mercedes-AMG Petronas F1 Team Austin Driver Cap",
    price: 45,
    category: "Headwear",
    image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/6469d99593bd4c4b9a1414b6495796fa_9366/MERCEDES_-_AMG_PETRONAS_FORMULA_1_TEAM_AUSTIN_DRIVER_CAP_Brown_KT6607_01_00_standard.jpg",
    description: "The brown driver cap made for the Austin race weekend.",
    stock: 2,
  },
  {
    name: "Audi F1 Team Austin Cap",
    price: 40,
    category: "Headwear",
    image: "https://f1store.formula1.com/content/ws/all/f5c52c93-c40f-4f26-9082-2971f85efcaf__640X640.png",
    description: "An Audi F1 Team cap from the Austin race collection.",
    stock: 20,
  },
  {
    name: "Williams Racing Austin Specials Tee",
    price: 48,
    category: "Apparel",
    image: "https://f1store.formula1.com/content/ws/all/a0a316b0-8ed4-411a-8600-6b28e6a17348__640X640.png",
    description: "A Williams Racing tee from the Austin specials range.",
    stock: 6,
  },
  {
    name: "Mitchell & Ness Austin Collection Tee",
    price: 55,
    category: "Apparel",
    image: "https://f1store.formula1.com/content/ws/all/3a80df61-04ce-4846-addc-730b58833f75__640X640.png",
    description: "A Mitchell & Ness design made for the Austin Grand Prix.",
    stock: 9,
  },
  {
    name: "Scuderia Ferrari 2026 Teamwear Top",
    price: 95,
    category: "Apparel",
    image: "https://f1store.formula1.com/content/ws/all/45e0aa87-77a0-4eb5-b67c-2b52565fc7e1__800X1080.jpg?w=800",
    description: "Official Scuderia Ferrari teamwear from the 2026 collection.",
    stock: 0,
  },
  {
    name: "McLaren F1 Team 2026 Teamwear Top",
    price: 90,
    category: "Apparel",
    image: "https://f1store.formula1.com/content/ws/all/db583f59-4bc6-4a63-9961-8bb90c9713fe__800X1080.png?w=800",
    description: "Official McLaren teamwear from the 2026 collection.",
    stock: 1,
  },
  {
    name: "Mercedes-AMG Petronas F1 2026 Teamwear Top",
    price: 92.5,
    category: "Apparel",
    image: "https://f1store.formula1.com/content/ws/all/937a3b1b-cb93-4577-b548-91e09dd184e6__800X1080.png?w=800",
    description: "Official Mercedes teamwear from the 2026 collection.",
    stock: 14,
  },
];

async function seed() {
  await connectDB();
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
