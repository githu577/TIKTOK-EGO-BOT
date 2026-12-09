const { onChat } = require("./baby");
const botConfig = require("./config");

const config = {
  name: "autoReply",
  version: "1.0.0",
  author: "Hamim Developer"
};

async function handleMessage({
  message,
  userID,
  userName,
  isGroup = false
}) {
  if (!botConfig.settings.autoReply) return null;

  if (isGroup && !botConfig.settings.groupReply) {
    return null;
  }

  if (!isGroup && !botConfig.settings.inboxReply) {
    return null;
  }

  if (!message || !userID) return null;

  return await onChat({
    message,
    userID,
    userName
  });
}

module.exports = {
  config,
  handleMessage
};
