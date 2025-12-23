const {
  fetchProducts,
  createProducts,
} = require("../services/product.service");

const getProducts = async (req, res) => {
  const json = await fetchProducts();
  res.json(json);
};

const addProducts = async (req, res) => {
  try {
    const product = await createProducts(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getProducts, addProducts };
