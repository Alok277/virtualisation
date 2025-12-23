const Products = require("../models/products.model");

const fetchProducts = async () => {
  return Products.find({ isActive: true });
};

const createProducts = async (data) => {
  if (data.actualPrice && data.offeredPercentage) {
    const discount = (data.actualPrice * data.offeredPercentage) / 100;
    data.price = Math.round(data.actualPrice - discount);
  } else {
    data.price = data.actualPrice;
  }
  const product = new Products(data);
  return await product.save();
};

module.exports = { fetchProducts, createProducts };
