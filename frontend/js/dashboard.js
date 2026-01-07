// 🔐 AUTH CHECK
const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
}

// 📦 LOAD TRIPS
async function loadTrips() {
  const tripsDiv = document.getElementById("trips");

  try {
    const res = await fetch("http://127.0.0.1:5000/api/trips/my", {
      headers: {
        Authorization: "Bearer " + token
      }
    });

    const trips = await res.json();

    tripsDiv.innerHTML = "";

    if (!trips || trips.length === 0) {
      tripsDiv.innerText = "No trips yet.";
      return;
    }

    trips.forEach(trip => {
      const card = document.createElement("div");

      card.className = "trip-card";
      card.style.border = "1px solid #ddd";
      card.style.padding = "15px";
      card.style.marginBottom = "10px";
      card.style.cursor = "pointer";

      card.innerHTML = `
        <strong>${trip.destination}</strong><br/>
        ${trip.days} days<br/>
        <small>${new Date(trip.createdAt).toDateString()}</small>
      `;

      // ✅ FIXED CLICK HANDLER
      card.addEventListener("click", () => {
        // ❗ IMPORTANT: relative path only
        window.location.href = `trip.html?id=${trip._id}`;
      });

      tripsDiv.appendChild(card);
    });

  } catch (err) {
    console.error(err);
    tripsDiv.innerText = "Error loading trips";
  }
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

// ➕ CREATE NEW TRIP
function goToPlanner() {
  window.location.href = "planner.html";
}

// 🚀 INIT
loadTrips();
