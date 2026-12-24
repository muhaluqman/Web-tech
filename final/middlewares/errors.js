function notFound(req, res) {
  res.status(404).render("404", { message: "Page not found" });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).render("500");
}

module.exports = { notFound, errorHandler };
