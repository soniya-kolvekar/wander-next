
const supabase = require("../controllers/_supabaseClient");

async function getDestinations(req, res) {
  try {
    const { category } = req.query;
    console.log("Fetching destinations, category:", category || "All");

    // For debugging, fetch all columns
    let query = supabase.from('destinations').select('*').order('name');

    // Apply category filter if needed
    if (category && category !== 'All') {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    // Debug logging
    console.log("Supabase data returned:", data);
    console.log("Supabase error returned:", error);

    if (error) {
      return res
        .status(500)
        .json({ error: "Failed to fetch destinations from Supabase", details: error });
    }

    res.json(data); // send actual data
  } catch (err) {
    console.error("Backend error:", err);
    res.status(500).json({ error: "Internal server error", details: err.message });
  }
}

module.exports = { getDestinations };
