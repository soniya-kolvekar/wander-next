const express = require('express');
const router = express.Router();

// const apiRouter = require('./src/routes/api');

const destCtrl = require('../controllers/destinations');
const hotelsCtrl = require('../controllers/hotels');
const eventsCtrl = require('../controllers/events');
const bookingCtrl = require('../controllers/bookings');

router.get('/destinations', destCtrl.getDestinations);
router.get('/hotels', hotelsCtrl.getHotels);
router.get('/events', eventsCtrl.getEvents);

router.post('/bookings', bookingCtrl.createBooking);
router.get('/bookings/:id', bookingCtrl.getBooking); // fetch booking by id for confirmation

router.post('/event-registrations', bookingCtrl.createEventRegistration);

module.exports = router;
