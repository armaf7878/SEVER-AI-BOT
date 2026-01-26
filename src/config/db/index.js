const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function connect(){
    try {
        await mongoose.connect(process.env.MONGODB_URL, {
            serverSelectionTimeoutMS: 2000
        });

        console.log("Connected To DB !");
        next();
        console.log("Connected To DB 2!");
    } catch (error) {
        console.log("Connected Failed", error);
    }
}

module.exports = {connect};