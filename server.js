const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

const LM_STUDIO_API = "http://127.0.0.1:1234/v1/chat/completions";

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const {
      model,
      messages,
      systemPrompt,
      temperature = 0.8,
      top_p = 0.9,
      max_tokens = 300,
    } = req.body;

    const finalMessages = [
      { role: "system", content: systemPrompt },
      ...(messages || []),
    ];

    const response = await fetch(LM_STUDIO_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer lm-studio",
      },
      body: JSON.stringify({
        model,
        messages: finalMessages,
        temperature,
        top_p,
        max_tokens,
        stream: false,
      }),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({
      error: {
        message: error.message || "后端请求模型失败",
      },
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});