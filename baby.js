
const axios = require("axios");
const botConfig = require("./config");

const config = {
  name: "baby",
  version: "1.0.1",
  author: "Hamim Developer",
  description: "EGO AI Conversation System",
  category: "ai"
};

const conversations = new Map();

const SYSTEM_PROMPT = `
Your name is ${botConfig.nickName}.
You are a friendly AI chatbot.
Developer: ${botConfig.developer}.
Talk naturally in Bangla, Banglish and English.
Give short, friendly replies.
Never claim to be a real human.
`;

async function onChat({ message, userID, userName }) {
  if (!botConfig.ai.enabled) return "AI এখন বন্ধ আছে।";
  if (!message || !userID) return null;

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return "GROQ_API_KEY পাওয়া যায়নি!";

  const history = conversations.get(userID) || [];

  history.push({
    role: "user",
    content: `${userName || "Friend"}: ${message}`
  });

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: botConfig.ai.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.slice(-12)
        ],
        temperature: 0.85,
        max_tokens: 250
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    const reply = response.data.choices?.[0]?.message?.content;

    if (!reply) throw new Error("Groq returned an empty reply");

    history.push({ role: "assistant", content: reply });
    conversations.set(userID, history.slice(-12));

    return reply;

  } catch (error) {
    console.error(
      "[EGO AI ERROR]",
      error.response?.data || error.message
    );

    return "AI-তে সমস্যা হচ্ছে! একটু পরে আবার বলো। 😅";
  }
}

function clearHistory(userID) {
  conversations.delete(userID);
}

module.exports = { config, onChat, clearHistory };
