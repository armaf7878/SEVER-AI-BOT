const express = require('express');
const app = express();
const dotenv = require('dotenv');

//Env config
dotenv.config();
//Parse json
app.use(express.json());
//Route Init
const route = require('./routes/index');
route(app);
//Connect DB
const db = require('./config/db/index');
await db.connect();

app.get('/', (req,res) => res.json({text:"Sever Okay Not Like You !"}));
console.log("Connected To DB 3!");
module.exports = app;

