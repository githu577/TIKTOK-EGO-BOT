const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("🔥 TIKTOK GOAT BOT is ONLINE!");
});

app.get("/status", (req, res) => {
  res.json({
    bot: "TIKTOK GOAT BOT",
    developer: "Hamim Developer",
    status: "ONLINE"
  });
});

app.listen(PORT, () => {
  console.log("TIKTOK GOAT BOT Started!");
  console.log("Developer: Hamim Developer");
});
