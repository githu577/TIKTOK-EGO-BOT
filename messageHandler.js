const { handleMessage } = require("./autoReply");

const config = {
  name: "messageHandler",
  version: "1.0.0",
  author: "Hamim Developer"
};

async function processMessage(data) {
  try {
    const reply = await handleMessage({
      message: data.message,
      userID: data.userID,
      userName: data.userName || "Friend",
      isGroup: Boolean(data.isGroup)
    });

    return {
      success: Boolean(reply),
      reply
    };
  } catch (error) {
    console.error("[EGO MESSAGE ERROR]", error.message);

    return {
      success: false,
      reply: null
    };
  }
}

module.exports = {
  config,
  processMessage
};
