// controllers/events.js
const supabase = require("../controllers/_supabaseClient");

async function getEvents(req, res) {
  try {
    const { data, error } = await supabase
      .from("events")
      .select("*"); // fetch all columns from your events table

    if (error) {
      return res.status(500).json({ error: "Failed to fetch events", details: error });
    }

    res.json(data);
  } catch (err) {
    console.error("Error fetching events:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = { getEvents };
