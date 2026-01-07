const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
}

function goBack() {
  window.location.href = "dashboard.html";
}
function generateItinerary(days, mood, destination) {
  const basePlans = {
    Relax: [
      "Arrival & hotel check-in",
      "Beach time & relaxation",
      "Spa & wellness day",
      "Local sightseeing",
      "Leisure & café hopping",
      "Shopping & souvenirs",
      "Departure & wrap-up"
    ],
    Adventure: [
      "Arrival & orientation",
      "Trekking / adventure activity",
      "Outdoor exploration",
      "Local sightseeing",
      "Adventure sports",
      "Free exploration",
      "Departure"
    ],
    Nature: [
      "Arrival & nature walk",
      "Scenic viewpoints",
      "Local sightseeing",
      "Nature exploration",
      "Photography & leisure",
      "Free day",
      "Departure"
    ],
    Party: [
      "Arrival & night out",
      "Beach clubs / nightlife",
      "Local sightseeing",
      "Party & events",
      "Free exploration",
      "Shopping & chill",
      "Departure"
    ],
    Spiritual: [
      "Arrival & temple visit",
      "Spiritual exploration",
      "Meditation & reflection",
      "Local sightseeing",
      "Cultural experience",
      "Free time",
      "Departure"
    ]
  };

  const template = basePlans[mood] || basePlans["Relax"];
  const itinerary = [];

  for (let i = 0; i < days; i++) {
    if (i < template.length) {
      itinerary.push(`${template[i]} in ${destination}`);
    } else {
      itinerary.push(`Explore ${destination} at your own pace`);
    }
  }

  return itinerary;
}

async function createPlan() {
  const destination = document.getElementById("destination").value;
  const days = Number(document.getElementById("days").value);
  const mood = document.getElementById("mood").value;
  const output = document.getElementById("output");

  if (!destination || !days || !mood) {
    output.innerText = "Please fill all fields";
    return;
  }

  output.innerText = "Generating smart itinerary...";

  // ✅ SMART ITINERARY
  const itinerary = generateItinerary(days, mood, destination);

  try {
    const res = await fetch("http://127.0.0.1:5000/api/trips/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({
        destination,
        days,
        mood,
        itinerary
      })
    });

    const data = await res.json();

    if (!res.ok) {
      output.innerText = data.msg || "Error creating trip";
      return;
    }

    // Preview itinerary
    output.innerText = itinerary
      .map((item, index) => `Day ${index + 1}: ${item}`)
      .join("\n");

  } catch (err) {
    console.error(err);
    output.innerText = "Server error";
  }
}
