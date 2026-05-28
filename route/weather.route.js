const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try{
        res.status(201).json({Message: "Everything is nice"});
    }catch(err){
        res.status(400).json({message: err.message});
    }
});

module.exports = router;