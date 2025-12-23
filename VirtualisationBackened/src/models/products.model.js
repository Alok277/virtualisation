const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, maxLength: 100, trim: true },
  price: { type: Number, required: true },
  actualPrice: { type: Number, required: true, min: 0 },
  offeredPercentage: { type: Number, min: 0, max: 100 },

  images: [{ type: String }],
  category: {
    type: String,
    enum: ["hardware", "software", "service"],
    required: true,
  },
  stock: {
    type: Number,
    default: 0,
  },
  isActive: { type: Boolean, default: true },
});

module.exports = mongoose.model("Products", productSchema);
