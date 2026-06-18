// const express = require('express');
// const route = express.Router();


// route.get('/movie', async (req,res) => {
//     const apikey = process.env.API_KEY;
//     try {
//         const response = await axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=${apikey}&page=1`)
//         const data = await response.json();
//         console.log(data);
        
//     } catch (error) {
//         res.status(404).json({message: 'Not found'});
//         console.error(error);
//     }
// })
// module.exports = route;


const express = require('express');
const axios = require('axios');

const route = express.Router();

route.get('/movie', async (req, res) => {
    const apiKey = process.env.API_KEY;

    try {
        const response = await axios.get(
            `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&page=1`
        );

        res.status(200).json(response.data.results);
        //console.log(response.data.results);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching movies' });
    }
});

route.get('/movie/:id', async (req,res) =>{
    const apiKey = process.env.API_KEY;
    try {
        const id = req.params.id;
        const response = await axios.get(
            `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&page=1&${id}`
        );

        res.status(200).json(response.data.results);
        //console.log(response.data.results);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching movies' });
    }
})

module.exports = route;