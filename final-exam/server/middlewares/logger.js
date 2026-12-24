// Custom middleware 1: prints every request, then passes it on.
module.exports = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};
