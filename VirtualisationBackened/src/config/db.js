const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("mongoose is connected");
  } catch (error) {
    console.error("Mongoose failed", error);
    process.exit(1);
  }
};

module.exports = connectDb;
