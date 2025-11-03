// src/routes/hotels.js
const express = require('express');
const router = express.Router();
const { getHotels } = require('../controllers/hotels');

router.get('/', getHotels);

module.exports = router;
