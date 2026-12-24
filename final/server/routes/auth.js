const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config/config");
const router = express.Router();

// POST /api/auth/register - create an account
router.post("/register", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const existing = await User.findOne({ email: email });
  if (existing) {
    return res.status(409).json({ error: "That email is already registered" });
  }

  // Never store the real password, only its hash.
  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ email: email, passwordHash: passwordHash });
  res.status(201).json({ message: "Account created" });
});

// POST /api/auth/login - check the password and give back a token
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await User.findOne({ email: email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, config.jwtSecret, { expiresIn: "1d" });
  res.status(200).json({ token: token });
});

module.exports = router;
