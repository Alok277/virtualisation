const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/products.model");
const products = [
  {
    title: "VR Headset Pro",
    price: 49999,
    image: "https://example.com/vr1.png",
    type: "hardware",
  },
  {
    title: "AR Glasses",
    price: 29999,
    image: "https://example.com/ar.png",
    type: "hardware",
  },
  {
    title: "Virtual Tour Software",
    price: 9999,
    image: "https://example.com/software.png",
    type: "software",
  },
  {
    title: "VR Headset Pro",
    price: 49999,
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
    type: "hardware",
  },
  {
    title: "AR Glasses",
    price: 29999,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
    type: "hardware",
  },
  {
    title: "Virtual Tour Software",
    price: 9999,
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
    type: "software",
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected in seeders");
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("products seeded successfully");
    process.exit();
  } catch (error) {
    console.error("seeding Failed", error);
    process.exit(1);
  }
};

seedProducts();
