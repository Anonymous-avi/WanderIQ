const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

const params = new URLSearchParams(window.location.search);
const tripId = params.get("id");

if (!tripId) {
  alert("Invalid trip");
  window.location.href = "dashboard.html";
}

async function loadTrip() {
  const res = await fetch(`http://127.0.0.1:5000/api/trips/${tripId}`, {
    headers: { Authorization: "Bearer " + token }
  });

  const trip = await res.json();

  document.getElementById("trip-destination").innerText = trip.destination;
  document.getElementById("trip-days").innerText = `${trip.days} days`;
  document.getElementById("trip-mood").innerText = trip.mood || "N/A";

  const ul = document.getElementById("trip-itinerary");
  ul.innerHTML = "";

  trip.itinerary.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>Day ${index + 1}</strong> — ${item}`;
    ul.appendChild(li);
  });
}

// delete trip
document.getElementById("delete-btn").addEventListener("click", async () => {
  if (!confirm("Delete this trip?")) return;

  await fetch(`http://127.0.0.1:5000/api/trips/${tripId}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token }
  });

  window.location.href = "dashboard.html";
});

function goBack() {
  window.location.href = "dashboard.html";
}

loadTrip();
