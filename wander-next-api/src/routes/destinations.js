// src/routes/destinations.js
const express = require('express');
const router = express.Router();
const { getDestinations } = require('../controllers/destinations');

router.get('/', getDestinations);

module.exports = router;
