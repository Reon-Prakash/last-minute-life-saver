const path = require("path");
// Tell dotenv to look in the parent directory for the .env file
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const express = require("express");
const cors = require("cors");
const { getAIResponse } = require("./gemini");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

app.post("/api/plan", async (req, res) => {
  try {
    const { task, deadline } = req.body;
    const prompt = `Task: ${task}, Deadline: ${deadline}. Break this down into actionable steps and estimate risk of missing it.`;
    const response = await getAIResponse(prompt);
    res.json({ plan: response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
