
const express = require("express");
const { onChat } = require("./baby");
const config = require("./config");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json({ limit: "1mb" }));

// HOME
app.get("/", (req, res) => {
  res.send(`🔥 ${config.botName} ONLINE | ${config.developer}`);
});

// STATUS
app.get("/status", (req, res) => {
  res.json({
    name: config.botName,
    nickname: config.nickName,
    status: "ONLINE",
    ai: config.ai.enabled ? "ON" : "OFF",
    developer: config.developer
  });
});

// AI CHAT
app.post("/chat", async (req, res) => {
  try {
    const { message, userID, userName } = req.body || {};

    if (!message || !userID) {
      return res.status(400).json({
        success: false,
        error: "Message and userID required"
      });
    }

    if (!config.ai.enabled) {
      return res.json({
        success: false,
        reply: "EGO AI is currently OFF."
      });
    }

    const reply = await onChat({
      message: String(message),
      userID: String(userID),
      userName: userName || "Friend"
    });

    return res.json({
      success: true,
      reply
    });

  } catch (error) {
    console.error("[EGO ERROR]", error.message);

    return res.status(500).json({
      success: false,
      error: "AI response failed"
    });
  }
});

// SERVER
app.listen(PORT, () => {
  console.log(`${config.botName} ONLINE`);
  console.log(`Developer: ${config.developer}`);
});
