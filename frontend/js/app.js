function searchFlights() {
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const results = document.getElementById("results");

  // clear previous results
  results.innerHTML = "";

  // validation
  if (!from || !to) {
    alert("Please enter both source and destination.");
    return;
  }

  if (from.toLowerCase() === to.toLowerCase()) {
    alert("Source and destination cannot be the same.");
    return;
  }

  const flights = [
    { airline: "IndiGo", price: 4800, time: "2h 00m" },
    { airline: "Air India", price: 5200, time: "2h 10m" },
    { airline: "Vistara", price: 6100, time: "2h 05m" }
  ];

  flights.sort((a, b) => a.price - b.price);

  flights.forEach((flight, index) => {
    const card = document.createElement("div");
    card.className = "flight-card";

    if (index === 0) {
      card.classList.add("best");
    }

    card.innerHTML = `
      <h3>${flight.airline}</h3>
      ${index === 0 ? `<span class="badge">Best Price</span>` : ""}
      <p>Price: ₹${flight.price}</p>
      <p>Duration: ${flight.time}</p>
      <button class="btn secondary">Book Now</button>
    `;

    results.appendChild(card);
  });
}
//DISCOVER LOGIC
let selectedMood = "";

function showDestinations(mood) {
  selectedMood = mood;

  document.getElementById("destinations").innerHTML = "";
  document.getElementById("category").style.display = "block";
}

function filterDestinations(region) {
  const container = document.getElementById("destinations");
  container.innerHTML = "";

  const data = {
    relax: {
      national: ["Goa 🇮🇳", "Kerala 🇮🇳", "Andaman 🇮🇳"],
      international: ["Bali 🇮🇩", "Maldives 🇲🇻", "Phuket 🇹🇭"]
    },
    adventure: {
      national: ["Manali 🇮🇳", "Leh 🇮🇳", "Rishikesh 🇮🇳"],
      international: ["Queenstown 🇳🇿", "Interlaken 🇨🇭", "Patagonia 🇦🇷"]
    },
    party: {
      national: ["Goa 🇮🇳", "Mumbai 🇮🇳"],
      international: ["Ibiza 🇪🇸", "Bangkok 🇹🇭", "Las Vegas 🇺🇸"]
    },
    nature: {
      national: ["Uttarakhand 🇮🇳", "Sikkim 🇮🇳"],
      international: ["Switzerland 🇨🇭", "Norway 🇳🇴"]
    },
    spiritual: {
      national: ["Varanasi 🇮🇳", "Rishikesh 🇮🇳"],
      international: ["Kyoto 🇯🇵", "Lhasa 🇨🇳"]
    }
  };

  data[selectedMood][region].forEach(place => {
    const card = document.createElement("div");
    card.className = "destination-card";

    card.innerHTML = `
      <h3>${place}</h3>
      <p>Perfect for your ${selectedMood} mood.</p>
      <a href="destination.html?place=${place.split(" ")[0].toLowerCase()}" class="btn secondary">
  View Details
</a>

    `;

    container.appendChild(card);
  });
}

function loadDestinationPage() {
  const params = new URLSearchParams(window.location.search);
  const placeKey = params.get("place");

  if (!placeKey) return;

  // ✅ YAHAN ADD KARNA HAI (fetch se pehle)
  document.getElementById("place-name").innerText = "Loading...";
  document.getElementById("place-desc").innerText = "Fetching destination details...";
  document.getElementById("spots").innerHTML = "";
  document.getElementById("itinerary").innerHTML = "";


  fetch(`http://localhost:5000/api/destinations/${placeKey}`)
    .then(res => {
      if (!res.ok) throw new Error("Destination not found");
      return res.json();
    })
    .then(data => {
      document.getElementById("place-name").innerText = data.name;
      document.getElementById("place-desc").innerText = data.desc;
      document.getElementById("cta-text").innerText =
        `Ready to plan your ${data.name} trip?`;

      // spots
      const spotsContainer = document.getElementById("spots");
      spotsContainer.innerHTML = "";
      data.spots.forEach(spot => {
        const div = document.createElement("div");
        div.className = "spot-card";
        div.innerText = spot;
        spotsContainer.appendChild(div);
      });

      // itinerary
      const itineraryContainer = document.getElementById("itinerary");
      itineraryContainer.innerHTML = "";
      data.itinerary.forEach((plan, i) => {
        const day = document.createElement("div");
        day.className = "day-card";
        day.innerHTML = `<h3>Day ${i + 1}</h3><p>${plan}</p>`;
        itineraryContainer.appendChild(day);
      });
    })
    .catch(err => {
      document.getElementById("place-name").innerText = "Not Found";
      document.getElementById("place-desc").innerText =
        "Destination data is unavailable.";
      console.error(err);
    });
}

if (window.location.pathname.includes("destination.html")) {
  loadDestinationPage();
}
