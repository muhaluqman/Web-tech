// Custom middleware 2: only lets the request through if it has a valid token.
const jwt = require("jsonwebtoken");
const config = require("../config/config");

module.exports = (req, res, next) => {
  // The browser sends:  Authorization: Bearer <token>
  const header = req.headers.authorization || "";
  const token = header.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Please log in first" });
  }

  try {
    req.user = jwt.verify(token, config.jwtSecret); // { id, email }
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
};
