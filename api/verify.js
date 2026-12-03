import { products } from "../src/data/products.js";
import { paidContent } from "../server/paidContent.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return res.status(500).json({ error: "Payments are not set up yet" });
  }

  const reference = String(req.query.reference || "").trim();
  if (!reference) {
    return res.status(400).json({ error: "Payment reference is missing" });
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${secret}` } },
    );
    const data = await response.json();

    if (!response.ok || !data.status) {
      return res
        .status(404)
        .json({ paid: false, error: data.message || "Payment not found" });
    }

    const tx = data.data;
    if (tx.status !== "success") {
      return res
        .status(402)
        .json({ paid: false, error: "This payment was not completed" });
    }

    const ids = Array.isArray(tx.metadata && tx.metadata.ids)
      ? tx.metadata.ids
      : [];
    const chosen = ids.map((id) => products.find((p) => p.id === id));

    if (ids.length === 0 || chosen.some((p) => !p)) {
      return res
        .status(400)
        .json({ paid: false, error: "Order details are missing" });
    }

    const expected = Math.round(
      chosen.reduce((sum, p) => sum + p.price, 0) * 100,
    );
    if (tx.amount !== expected || tx.currency !== "NGN") {
      return res
        .status(400)
        .json({ paid: false, error: "The payment does not match the order" });
    }

    const items = {};
    for (const id of ids) {
      items[id] = paidContent[id] || {};
    }

    return res.status(200).json({ paid: true, reference, items });
  } catch {
    return res
      .status(502)
      .json({ paid: false, error: "Could not reach the payment service" });
  }
}
