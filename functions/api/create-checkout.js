/*
  Stripe Checkout session banata hai (Cloudflare Pages Function: /api/create-checkout).
  Prices hamesha products se li jati hain (browser se nahi),
  taa ke koi customer price badal kar sasta order na kar sake.

  Cloudflare Pages par secret chahiye:  STRIPE_SECRET_KEY
*/
import PRODUCTS from "../_products.js";

const FREE_SHIPPING_FROM = 50; // £ (main.js ke saath match hona chahiye)
const SHIPPING_FEE = 4.95;     // £
const GIFT_WRAP_PRICE = 3.95;  // £ (main.js ke saath match hona chahiye)
const ALLOWED_COUNTRIES = ["GB"]; // baad mein: ["GB", "IE", "FR", ...]

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

// Stripe API form-encoding: { a: { b: 1 } } -> a[b]=1, arrays -> a[0][b]=1
function encode(obj, prefix, out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") encode(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export async function onRequestPost({ request, env }) {
  const key = env.STRIPE_SECRET_KEY;
  if (!key) return json(500, { error: "Checkout is not configured yet." });

  let items, gift;
  try {
    const body = await request.json();
    items = body.items;
    gift = body.gift;
  } catch (e) {
    return json(400, { error: "Invalid request." });
  }
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return json(400, { error: "Your bag is empty." });
  }

  const lineItems = [];
  let subtotal = 0;
  for (const item of items) {
    const product = PRODUCTS.find((p) => p.id === item.id);
    const qty = Number(item && item.qty);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 10) {
      return json(400, { error: "Your bag contains an invalid item. Please refresh and try again." });
    }
    if (product.inStock === false) {
      return json(400, { error: `${product.brand} ${product.name} is sold out.` });
    }
    const unitAmount = Math.round(product.price * 100);
    subtotal += unitAmount * qty;
    lineItems.push({
      quantity: qty,
      price_data: {
        currency: "gbp",
        unit_amount: unitAmount,
        product_data: {
          name: [product.brand, product.name, product.type, product.size].filter(Boolean).join(" "),
          metadata: { product_id: product.id }
        }
      }
    });
  }

  const freeShipping = subtotal >= FREE_SHIPPING_FROM * 100;
  const giftWrap = !!(gift && gift.on === true);
  const giftNote = giftWrap && typeof gift.note === "string" ? gift.note.replace(/\s+/g, " ").trim().slice(0, 200) : "";
  if (giftWrap) {
    lineItems.push({
      quantity: 1,
      price_data: { currency: "gbp", unit_amount: Math.round(GIFT_WRAP_PRICE * 100), product_data: { name: "Gift wrapping" } }
    });
  }
  const origin = new URL(request.url).origin;

  const params = encode({
    mode: "payment",
    metadata: { gift_wrap: giftWrap ? "yes" : "no", gift_note: giftNote },
    line_items: lineItems,
    shipping_address_collection: { allowed_countries: ALLOWED_COUNTRIES },
    phone_number_collection: { enabled: true },
    shipping_options: [{
      shipping_rate_data: {
        type: "fixed_amount",
        display_name: freeShipping ? "Free UK delivery" : "UK delivery",
        fixed_amount: { amount: freeShipping ? 0 : Math.round(SHIPPING_FEE * 100), currency: "gbp" },
        delivery_estimate: { minimum: { unit: "business_day", value: 2 }, maximum: { unit: "business_day", value: 4 } }
      }
    }],
    success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart.html`
  });

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });
    const data = await res.json();
    if (!res.ok) {
      console.error("Stripe error:", data && data.error && data.error.message);
      return json(500, { error: "We could not start checkout. Please try again shortly." });
    }
    return json(200, { url: data.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    return json(500, { error: "We could not start checkout. Please try again shortly." });
  }
}

export const onRequest = () => json(405, { error: "Method not allowed" });
