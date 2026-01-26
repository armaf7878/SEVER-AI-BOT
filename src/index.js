const express = require('express');
const app = express();
const port = 8000
const dotenv = require('dotenv');

//Parse Json 
app.use(express.json());
//Env config
dotenv.config();
//Parse json
app.use(express.json());
//Route Init
const route = require('./routes/index');
route(app);


app.get('/', (req,res) => res.json({text:"Sever Okay Not Like You !"}));
app.listen(port, () => console.log(`App Listening At http://127.0.0.1:${port}`));

