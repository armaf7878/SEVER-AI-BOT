const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URL);
  isConnected = true;
  console.log("Connected To DB !");
};

module.exports = connectDB;
