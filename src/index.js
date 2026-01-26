const express = require('express');
const app = express();
const dotenv = require('dotenv');

//Env config
dotenv.config();
//Parse json
app.use(express.json());
//Connect DB
const db = require('./config/db/index');
db.connect();
//Route Init
const route = require('./routes/index');
route(app);


app.get('/', (req,res) => res.json({text:"Sever Okay Not Like You !"}));
console.log("Connected To DB 3!");
module.exports = app;

