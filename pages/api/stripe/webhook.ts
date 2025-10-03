import type { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";

export const config = { api: { bodyParser: false } }; // raw body for signature verify

function buffer(req: any): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    req.on("data", (c: Uint8Array) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const sig = req.headers["stripe-signature"];
  const apiKey = process.env.STRIPE_API_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !apiKey || !whSecret) return res.status(500).json({ error: "Stripe env missing" });

  const stripe = new Stripe(apiKey, { apiVersion: "2024-06-20" as any });
  try {
    const rawBody = await buffer(req);
    const event = stripe.webhooks.constructEvent(rawBody, sig as string, whSecret);

    // TODO: handle specific event types (no PII logs)
    switch (event.type) {
      case "payment_intent.succeeded":
      case "invoice.payment_succeeded":
      case "checkout.session.completed":
        break;
      default:
        break;
    }
    return res.status(200).json({ ok: true });
  } catch (e: any) {
    return res.status(400).json({ error: "Invalid signature or payload", detail: String(e?.message || e) });
  }
}
