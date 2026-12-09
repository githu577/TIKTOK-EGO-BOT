
const axios = require("axios");
const botConfig = require("./config");

const config = {
  name: "baby",
  version: "1.1.0",
  author: "Hamim Developer",
  description: "EGO AI Advanced Memory System",
  category: "ai"
};

// User-wise conversation memory
const conversations = new Map();

const SYSTEM_PROMPT = `
Your name is ${botConfig.nickName}.
You are EGO, a friendly AI chatbot.
Developer: ${botConfig.developer}.

Rules:
- Talk naturally in Bangla, Banglish and English.
- Give short, friendly and meaningful replies.
- Remember previous messages in the current conversation.
- Understand context before answering.
- Never claim to be a real human.
- Never invent personal information.
`;

async function onChat({ message, userID, userName }) {
  if (!botConfig.ai.enabled) return "EGO AI এখন বন্ধ আছে।";
  if (!message || !userID) return null;

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return "GROQ_API_KEY পাওয়া যায়নি!";

  const id = String(userID);
  const history = conversations.get(id) || [];

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history,
    {
      role: "user",
      content: `${userName || "Friend"}: ${String(message)}`
    }
  ];

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: botConfig.ai.model,
        messages: messages.slice(-13),
        temperature: 0.8,
        max_tokens: 300
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    const reply =
      response.data.choices?.[0]?.message?.content?.trim();

    if (!reply) throw new Error("Empty AI response");

    history.push(
      { role: "user", content: String(message) },
      { role: "assistant", content: reply }
    );

    conversations.set(id, history.slice(-12));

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
  conversations.delete(String(userID));
  return true;
}

function getHistory(userID) {
  return conversations.get(String(userID)) || [];
}

module.exports = {
  config,
  onChat,
  clearHistory,
  getHistory
};
