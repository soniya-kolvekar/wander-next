// // routes/events.js
// const express = require('express');
// const router = express.Router();
// const { getEvents } = require('../controllers/events');

// router.get('/', getEvents);

// module.exports = router;


// src/routes/events.js
const express = require('express');
const router = express.Router();

const { getEvents } = require('../controllers/events');

router.get('/', getEvents);

module.exports = router;
