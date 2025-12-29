const express = require("express");
const {
  getProducts,
  addProducts,
} = require("../controllers/product.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", getProducts);
router.post("/", protect, addProducts);

module.exports = router;
