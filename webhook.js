
const config = {
  name: "webhook",
  version: "1.0.1",
  author: "Hamim Developer"
};

async function handleWebhook(req, res) {
  console.log("[EGO WEBHOOK]", req.body);

  return res.status(200).json({
    success: true,
    message: "Webhook received"
  });
}

module.exports = {
  config,
  handleWebhook
};
