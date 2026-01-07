const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateItinerary(destination, days, mood) {
  try {
    const prompt = `
Create a ${days}-day travel itinerary for ${destination}.
Mood: ${mood || "general"}.
Return each day as a short sentence.
`;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    const text = response.output_text;

    // Convert text into array of days
    return text
      .split("\n")
      .filter(line => line.trim() !== "");
  } catch (err) {
    console.error("AI ERROR:", err);
    throw err;
  }
}

module.exports = { generateItinerary };
