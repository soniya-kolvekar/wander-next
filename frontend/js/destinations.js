

document.addEventListener("DOMContentLoaded", () => {
  const destinationsContainer = document.getElementById("destinationsContainer");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let destinationsData = [];

  // Fetch destinations from backend API
  async function fetchDestinations(category = "All") {
    try {
      const url = category === "All"
        ? "http://localhost:8081/api/destinations"
        : `http://localhost:8081/api/destinations?category=${category}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Network response was not ok");

      const data = await res.json();
      destinationsData = data.map(d => ({
        name: d.name,
        category: d.category,
        img: d.image_url,
        desc: d.description
      }));

      renderDestinations();
    } catch (err) {
      console.error("Error fetching destinations:", err);
      destinationsContainer.innerHTML = "<p>Failed to load destinations.</p>";
    }
  }

  // Render destinations
  function renderDestinations() {
    destinationsContainer.innerHTML = "";

    if (destinationsData.length === 0) {
      destinationsContainer.innerHTML = "<p>No destinations found.</p>";
      return;
    }

    destinationsData.forEach(dest => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${dest.img}" alt="${dest.name}">
        <div class="card-content">
          <h3>${dest.name}</h3>
          <p>${dest.desc}</p>
          <a href="#" class="view-btn">View More Details</a>
        </div>
      `;
      destinationsContainer.appendChild(card);
    });
  }

  // Filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelector(".filter-btn.active").classList.remove("active");
      btn.classList.add("active");
      fetchDestinations(btn.dataset.category);
    });
  });

  // Initial fetch
  fetchDestinations();
});
