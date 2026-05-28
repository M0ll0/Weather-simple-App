const express = require('express');
const weatherRoute= require('./route/weather.route');
const app = express();

app.route('/', weatherRoute);

app.listen(3000, () =>{
    console.log('Server is running, listening on port 3000.');
})