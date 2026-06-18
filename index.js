const express = require('express');
const {config} = require('dotenv');
require('dotenv').config();
const db = require('./db');

const authRoutes = require('./routes/auth');
const movieRoutes =require('./routes/movie');

const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api', authRoutes);
app.use('/api', movieRoutes);


const port = process.env.PORT;
app.listen(port, () =>{
    console.log(`Server running at ${port}`);
})