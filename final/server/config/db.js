// Connects to MongoDB.
const mongoose = require("mongoose");
const config = require("./config");

module.exports = () => mongoose.connect(config.mongoUri);
