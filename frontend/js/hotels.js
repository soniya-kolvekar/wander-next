

document.addEventListener("DOMContentLoaded", () => {
  const hotelsContainer = document.getElementById("hotelsContainer");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let hotelsData = [];

  // Fetch hotels from backend API
  async function fetchHotels(category = "All") {
    try {
      const url = category === "All"
        ? "http://localhost:8081/api/hotels"
        : `http://localhost:8081/api/hotels?category=${category}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      hotelsData = data.map(h => ({
        id: h.id,
        name: h.name,
        category: h.category,
        location: h.location,
        img: h.image_url,
        price_per_night: h.price_per_night,
        rating: h.rating
      }));

      renderHotels();
    } catch (err) {
      console.error("Error fetching hotels:", err);
      hotelsContainer.innerHTML = "<p>Failed to load hotels.</p>";
    }
  }

function renderHotels() {
  hotelsContainer.innerHTML = "";

  if (hotelsData.length === 0) {
    hotelsContainer.innerHTML = "<p>No hotels found.</p>";
    return;
  }

  hotelsData.forEach(hotel => {
    const card = document.createElement("div");
    card.classList.add("hotel-card");

    card.innerHTML = `
      <img src="${hotel.img}" alt="${hotel.name}">
      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p><strong>Location:</strong> ${hotel.location}</p>
        <p><strong>Price:</strong> ₹${hotel.price_per_night} / night</p>
        <p><strong>Rating:</strong> ⭐ ${hotel.rating}</p>
        <button class="book-btn">Book Now</button>
      </div>
    `;

    // Attach the click event here
    const bookBtn = card.querySelector(".book-btn");
    bookBtn.addEventListener("click", () => {
      window.location.href = `booking.html?id=${hotel.id}&name=${encodeURIComponent(hotel.name)}&image=${encodeURIComponent(hotel.img)}`;
    });

    hotelsContainer.appendChild(card);
  });
}



  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      fetchHotels(btn.dataset.category);
    });
  });

  // Initial fetch
  fetchHotels();
});



