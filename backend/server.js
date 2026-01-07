require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// existing routes
app.use("/api/destinations", require("./routes/destinations"));
app.use("/api/flights", require("./routes/flights"));

// new auth route
app.use("/api/auth", require("./routes/auth"));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`WanderIQ backend running on port ${PORT}`);
});

app.use("/api/trips", require("./routes/trips"));

