const express = require("express");
const requireAdmin = require("../../middlewares/auth");

const router = express.Router();

router.get("/login", (req, res) => {
  res.render("auth/login", { errors: req.flash("error") });
});

router.post("/login", (req, res) => {
  const password = req.body?.password;

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("auth/login", { errors: ["Wrong password"] });
  }

  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

router.post("/logout", requireAdmin, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

module.exports = router;
