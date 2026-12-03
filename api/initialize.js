import { products } from "../src/data/products.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return res.status(500).json({ error: "Payments are not set up yet" });
  }

  const { email, ids } = req.body || {};
  if (!email || !Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ error: "Email and items are required" });
  }

  const chosen = ids.map((id) => products.find((p) => p.id === id));
  if (chosen.some((p) => !p)) {
    return res.status(400).json({ error: "Unknown item in order" });
  }

  const total = chosen.reduce((sum, p) => sum + p.price, 0);
  if (total <= 0) {
    return res.status(400).json({ error: "Nothing to pay for" });
  }

  const protocol = req.headers["x-forwarded-proto"] || "https";
  const origin = `${protocol}://${req.headers.host}`;

  try {
    const response = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          amount: Math.round(total * 100),
          currency: "NGN",
          callback_url: `${origin}/payment-complete`,
          metadata: { ids },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok || !data.status) {
      return res
        .status(502)
        .json({ error: data.message || "Could not start payment" });
    }

    return res.status(200).json({
      url: data.data.authorization_url,
      reference: data.data.reference,
    });
  } catch {
    return res
      .status(502)
      .json({ error: "Could not reach the payment service" });
  }
}
