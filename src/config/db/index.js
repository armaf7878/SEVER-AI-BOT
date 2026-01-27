const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    return;
  }
  try{
    await mongoose.connect(process.env.MONGODB_URL);
    isConnected = true;
    console.log("Connected To DB !");
  }
  catch(error){
    console.log("Failed Connect DB !", error);
  }

};

module.exports = connectDB;
