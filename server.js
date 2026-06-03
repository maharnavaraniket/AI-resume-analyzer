// server.js — Local dev proxy server
// Run alongside Vite: `node server.js`
// Requires: npm install express dotenv

import express from "express";
import { config } from "dotenv";

config(); // loads .env

const app = express();
app.use(express.json());

app.post("/api/analyze", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) return res.status(400).json({ error: "Missing prompt" });

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    const result = data.content?.map((b) => b.text || "").join("") || "";
    res.json({ result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(3001, () => console.log("🔒 Proxy server running on http://localhost:3001"));
