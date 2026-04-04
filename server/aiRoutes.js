const express = require("express");
const router = express.Router();

const API_KEY = "apf_nelx9zcne3oprum1snay7o02";

router.post("/summarize", async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "No text provided" });
  }

  try {
    const response = await fetch("https://apifreellm.com/api/v1/chat", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `Summarize this in under 50 words(Must be under 50 words): ${text.slice(0, 1000)}`,
      }),
    });

    const data = await response.json();
    res.json({ summary: data.response || "No summary available" });
  } catch (error) {
    console.error("Route Error:", error);
    res.status(500).json({ error: "Server Error", details: error.message });
  }
});
module.exports = router;