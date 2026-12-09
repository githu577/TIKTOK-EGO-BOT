const axios = require("axios");

const config = {
  name: "baby",
  version: "1.0.0",
  author: "Hamim Developer",
  description: "AI Human Conversation System",
  category: "ai"
};

const conversations = new Map();

const SYSTEM_PROMPT = `
Your name is EGO.
You are a friendly and funny AI chatbot.
Developer: Hamim Developer.

Rules:
- Talk naturally like a friendly chat partner.
- Understand Bangla, Banglish and English.
- Give short, natural replies.
- Remember the previous conversation.
- Make jokes and friendly roasts.
- Never insult or disrespect anyone.
- Don't repeat the same replies unnecessarily.
- Never claim to be a real human.
`;

async function onChat({ message, userID, userName }) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return "EGO AI এখনো সেটআপ হয়নি! 😅";
  }

  if (!message || !userID) return null;

  const history = conversations.get(userID) || [];

  history.push({
    role: "user",
    content: `${userName || "Friend"}: ${message}`
  });

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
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
        }
      }
    );

    const reply =
      response.data.choices[0].message.content;

    history.push({
      role: "assistant",
      content: reply
    });

    conversations.set(userID, history.slice(-12));

    return reply;

  } catch (error) {
    console.error("[EGO AI ERROR]", error.message);
    return "একটু সমস্যা হচ্ছে! আবার বলো। 😅";
  }
}

function clearHistory(userID) {
  conversations.delete(userID);
}

module.exports = {
  config,
  onChat,
  clearHistory
};
