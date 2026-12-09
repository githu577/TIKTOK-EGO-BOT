
const express = require("express");
const { baby } = require("./baby");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("🔥 TIKTOK EGO BOT ONLINE | Hamim Developer");
});

app.get("/status", (req, res) => {
  res.json({
    name: "TIKTOK EGO BOT",
    status: "ONLINE",
    developer: "Hamim Developer"
  });
});

app.post("/chat", async (req, res) => {
  try {
    const { message, userID, userName } = req.body;

    if (!message || !userID) {
      return res.status(400).json({
        error: "Message and userID required"
      });
    }

    const reply = await baby({
      message,
      userID,
      userName
    });

    res.json({ reply });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "AI response failed"
    });
  }
});

app.listen(PORT, () => {
  console.log("TIKTOK EGO BOT ONLINE!");
  console.log("Developer: Hamim Developer");
});
