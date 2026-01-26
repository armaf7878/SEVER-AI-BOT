const express = require('express');
const app = express();
const dotenv = require('dotenv');

//Env config
dotenv.config();
//Parse json
app.use(express.json());
//Connect DB
const connectDB  = require('./config/db/index');
app.use(async (req, res, next) => {
  await connectDB(); // ✅ chỉ connect khi có request
  next();
});
//Route Init
const route = require('./routes/index');
route(app);

app.get('/', (req,res) => res.json({text:"Sever Okay Not Like You !"}));
console.log("Connected To DB 3!");
module.exports = app;

