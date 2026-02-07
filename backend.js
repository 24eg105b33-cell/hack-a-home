const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Load database.json
const database = JSON.parse(
  fs.readFileSync("./database.json", "utf-8")
);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.post("/generate", (req, res) => {
  const { room, style, budget } = req.body;

  if (!room || !style || !budget) {
    return res.status(400).json({ error: "Missing inputs" });
  }

let design =
  database?.[room]?.[style]?.[budget] ||
  database?.[room]?.[style]?.["Medium"] ||
  database?.[room]?.[style]?.["Low"];


  if (!design) {
    return res.json({
      image: "https://via.placeholder.com/600x400?text=Design+Not+Found",
      suggestions: {
        furniture: "No data available",
        colors: "No data available",
        lighting: "No data available"
      }
    });
  }

  res.json({
    image: design.image,
    suggestions: {
      furniture: design.furniture,
      colors: design.colors,
      lighting: design.lighting
    }
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
