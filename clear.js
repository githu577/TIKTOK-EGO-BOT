const { clearHistory } = require("./baby");

module.exports = {
  config: {
    name: "clear",
    version: "1.0.0",
    author: "Hamim Developer",
    description: "Clear EGO AI conversation memory",
    category: "ai"
  },

  onStart: async function ({ message, args, event }) {
    const userID = String(event.senderID);

    clearHistory(userID);

    return message.reply(
      "🧠 EGO AI memory cleared!\nএখন নতুন করে কথা শুরু করতে পারো।"
    );
  }
};
