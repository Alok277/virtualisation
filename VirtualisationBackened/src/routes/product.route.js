const express = require("express");
const {
  getProducts,
  addProducts,
} = require("../controllers/product.controller");

const router = express.Router();

router.get("/", getProducts);
router.post("/", addProducts);

module.exports = router;
