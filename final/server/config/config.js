// Reads the secret settings from the .env file (which is NOT uploaded to GitHub).
require("dotenv").config();

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("Missing .env file. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

module.exports = {
  port: 3000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
};
