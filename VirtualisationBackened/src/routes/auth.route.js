const express = require("express");
const {
  signup,
  login,
  refresh,
  logout,
  forgotPassword,
  resetPassword,
} = require("../controllers/auth.controller");
const {
  signUpValidation,
  loginValidation,
} = require("../validations/auth.validation");
const validate = require("../middlewares/validate");

const router = express.Router();

router.post("/signup", validate(signUpValidation), signup);
router.post("/login", validate(loginValidation), login);
router.post("/refresh", refresh);
router.post("/logout", logout);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

module.exports = router;
