// Custom middleware 2: catches any error thrown in a route and sends a clean JSON reply.
module.exports = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
};
