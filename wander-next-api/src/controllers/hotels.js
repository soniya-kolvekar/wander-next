// controllers/hotels.js
const supabase = require("../controllers/_supabaseClient");

async function getHotels(req, res) {
  try {
    const { category, location } = req.query;
    console.log("Fetching hotels, category:", category || "All", "location:", location || "Any");

    // Build Supabase query
    let query = supabase.from('hotels').select('*').order('rating', { ascending: false });

    // Apply category filter
    if (category && category !== 'All') {
      query = query.eq('category', category);
    }

    // Apply location filter (optional)
    if (location) {
      query = query.ilike('location', `%${location}%`);
    }

    // Execute query
    const { data, error } = await query;

    // Debug logging
    console.log("Supabase data returned:", data);
    console.log("Supabase error returned:", error);

    if (error) {
      return res.status(500).json({ error: "Failed to fetch hotels from Supabase", details: error });
    }

    res.json(data); // send actual data
  } catch (err) {
    console.error("Backend error:", err);
    res.status(500).json({ error: "Internal server error", details: err.message });
  }
}

module.exports = { getHotels };
