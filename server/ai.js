const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = "apf_nelx9zcne3oprum1snay7o02";

app.post("/api/summarize", async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  const trimmedText = text.slice(0, 1000);

  try {
    const response = await fetch("https://apifreellm.com/api/v1/chat", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Summarize this news in one short sentence (max 20 words):\n\n${trimmedText}`,
      }),
    });

    const data = await response.json();

    console.log("OPENROUTER RESPONSE:", data);

    const summary =
      data.response || JSON.stringify(data);

    res.json({ summary });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to summarize",
      details: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running at http://localhost:5000");
});