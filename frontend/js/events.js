// document.addEventListener("DOMContentLoaded", () => {
//   const eventsContainer = document.getElementById("events-list");

//   let eventsData = [];

//   // Fetch events from backend API
//   async function fetchEvents() {
//     try {
//       const res = await fetch("http://localhost:8081/api/events");
//       if (!res.ok) throw new Error("Network response was not ok");

//       const data = await res.json();
//       eventsData = data.map(ev => ({
//         name: ev.name,
//         date: ev.date,
//         location: ev.location,
//         img: ev.image_url,
//         description: ev.description
//       }));

//       renderEvents();
//     } catch (err) {
//       console.error("Error fetching events:", err);
//       eventsContainer.innerHTML = "<p>Failed to load events.</p>";
//     }
//   }

//   // Render event cards
//   function renderEvents() {
//     eventsContainer.innerHTML = "";

//     if (eventsData.length === 0) {
//       eventsContainer.innerHTML = "<p>No upcoming events found.</p>";
//       return;
//     }

//     eventsData.forEach(event => {
//       const card = document.createElement("div");
//       card.classList.add("event-card");

//       card.innerHTML = `
//         <img src="${event.img}" alt="${event.name}">
//         <div class="event-info">
//           <h3>${event.name}</h3>
//           <p class="event-meta">📅 ${event.date} | 📍 ${event.location}</p>
//           <p class="event-description">${event.description}</p>
//           <button class="register-btn">Register</button>
//         </div>
//       `;

//       eventsContainer.appendChild(card);
//     });
//   }

//   // Initial fetch
//   fetchEvents();
// });

document.addEventListener("DOMContentLoaded", () => {
  const eventsContainer = document.getElementById("events-list");

  let eventsData = [];

  // Fetch events from backend API
  async function fetchEvents() {
    try {
      const res = await fetch("http://localhost:8081/api/events");
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

      const data = await res.json();

      // Map and format the data
      eventsData = data.map(ev => ({
        name: ev.name || "Unnamed Event",
        date: formatDate(ev.date),
        location: ev.location || "Location not specified",
        img: ev.image_url || "default-event.jpg", // Fallback image
        description: ev.description || "No description available.",
        price: ev.ticket_price ? `₹${ev.ticket_price}` : "Free Entry"
      }));

      renderEvents();
    } catch (err) {
      console.error("Error fetching events:", err);
      eventsContainer.innerHTML = "<p>⚠ Failed to load events.</p>";
    }
  }

  // Render event cards
  function renderEvents() {
    eventsContainer.innerHTML = "";

    if (eventsData.length === 0) {
      eventsContainer.innerHTML = "<p>🎭 No upcoming events found.</p>";
      return;
    }

    eventsData.forEach(event => {
      const card = document.createElement("div");
      card.classList.add("event-card");

      card.innerHTML = `
        <img src="${event.img}" alt="${event.name}" onerror="this.src='default-event.jpg'">
        <div class="event-info">
          <h3>${event.name}</h3>
          <p class="event-meta">📅 ${event.date} | 📍 ${event.location}</p>
          <p class="event-description">${event.description}</p>
          <p class="event-price">🎟 ${event.price}</p>
          <button class="register-btn">Register</button>
        </div>
      `;

      eventsContainer.appendChild(card);
    });
  }

  // Helper: Format date to readable format
  function formatDate(dateStr) {
    if (!dateStr) return "Date not available";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  // Initial fetch
  fetchEvents();
});
