
const express = require("express");
const { onChat } = require("./baby");
const { processMessage } = require("./messageHandler");
const { handleWebhook } = require("./webhook");
const config = require("./config");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => {
  res.send(`🔥 ${config.botName} ONLINE | ${config.developer}`);
});

app.get("/status", (req, res) => {
  res.json({
    name: config.botName,
    status: "ONLINE",
    ai: config.ai.enabled ? "ON" : "OFF",
    developer: config.developer
  });
});

app.post("/chat", async (req, res) => {
  try {
    const { message, userID, userName } = req.body || {};
    if (!message || !userID) {
      return res.status(400).json({
        success: false,
        error: "Message and userID required"
      });
    }

    const reply = await onChat({
      message: String(message),
      userID: String(userID),
      userName
    });

    res.json({ success: Boolean(reply), reply });
  } catch (error) {
    console.error("[CHAT ERROR]", error.message);
    res.status(500).json({ success: false });
  }
});

app.post("/message", async (req, res) => {
  try {
    const result = await processMessage(req.body || {});
    res.json(result);
  } catch (error) {
    console.error("[MESSAGE ERROR]", error.message);
    res.status(500).json({ success: false });
  }
});

app.post("/webhook", handleWebhook);

app.listen(PORT, () => {
  console.log(`${config.botName} ONLINE`);
  console.log(`Developer: ${config.developer}`);
});
