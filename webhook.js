
const crypto = require("crypto");

const config = {
  name: "webhook",
  version: "1.0.0",
  author: "Hamim Developer"
};

function verifySignature(req) {
  const secret = process.env.TIKTOK_CLIENT_SECRET;

  if (!secret) return false;

  const signature = req.headers["x-tt-signature"];

  if (!signature) return false;

  const body = req.rawBody;

  if (!body) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  const received = Buffer.from(signature, "hex");
  const calculated = Buffer.from(expected, "hex");

  return (
    received.length === calculated.length &&
    crypto.timingSafeEqual(received, calculated)
  );
}

async function handleWebhook(req, res) {
  if (!verifySignature(req)) {
    return res.status(401).json({
      success: false,
      error: "Invalid signature"
    });
  }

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
