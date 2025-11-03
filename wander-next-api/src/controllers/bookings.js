const supabase = require('./_supabaseClient');
const { makeBookingNumber, makeRegistrationNumber } = require('../utils/genNumber');

// validate inputs with express-validator if desired; here simple checks
async function createBooking(req, res, next) {
  try {
    const {
      customer_name,
      customer_email,
      customer_phone,
      booking_type,
      reference_id,
      booking_date
    } = req.body;

    // Basic validation
    if (!customer_name || !customer_email || !customer_phone || !booking_type || !reference_id || !booking_date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (!['Hotel','Event'].includes(booking_type)) {
      return res.status(400).json({ error: 'booking_type must be "Hotel" or "Event"' });
    }

    // 1) insert placeholder row to get id
    const insertPayload = {
      customer_name,
      customer_email,
      customer_phone,
      booking_type,
      reference_id,
      booking_date,
      booking_number: null
    };

    const { data: inserted, error: insertErr } = await supabase
      .from('bookings')
      .insert(insertPayload)
      .select('*')
      .single();

    if (insertErr) throw insertErr;

    // 2) generate booking number using id and update
    const booking_number = makeBookingNumber(inserted.id);

    const { data: updated, error: updateErr } = await supabase
      .from('bookings')
      .update({ booking_number })
      .eq('id', inserted.id)
      .select('*')
      .single();

    if (updateErr) throw updateErr;

    res.status(201).json(updated);
  } catch (err) { next(err); }
}

async function createEventRegistration(req, res, next) {
  try {
    const { customer_name, customer_email, customer_phone, event_id } = req.body;
    if (!customer_name || !customer_email || !customer_phone || !event_id) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Insert into a dedicated table or reuse bookings — here we'll insert into bookings with type 'Event'
    const insertPayload = {
      customer_name,
      customer_email,
      customer_phone,
      booking_type: 'Event',
      reference_id: event_id,
      booking_date: new Date().toISOString().slice(0,10),
      booking_number: null
    };

    const { data: inserted, error: insertErr } = await supabase
      .from('bookings')
      .insert(insertPayload)
      .select('*')
      .single();

    if (insertErr) throw insertErr;

    const booking_number = makeRegistrationNumber(inserted.id);
    const { data: updated, error: updateErr } = await supabase
      .from('bookings')
      .update({ booking_number })
      .eq('id', inserted.id)
      .select('*')
      .single();

    if (updateErr) throw updateErr;

    res.status(201).json(updated);
  } catch (err) { next(err); }
}

async function getBooking(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid id' });
    const { data, error } = await supabase.from('bookings').select('*').eq('id', id).single();
    if (error) return res.status(404).json({ error: error.message });
    res.json(data);
  } catch (err) { next(err); }
}

module.exports = { createBooking, createEventRegistration, getBooking };
