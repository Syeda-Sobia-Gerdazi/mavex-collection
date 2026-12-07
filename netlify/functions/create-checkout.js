/*
  Stripe Checkout session banata hai.
  Prices hamesha products.js se li jati hain (browser se nahi),
  taa ke koi customer price badal kar sasta order na kar sake.

  Netlify par environment variable chahiye:  STRIPE_SECRET_KEY
*/
const Stripe = require("stripe");
const PRODUCTS = require("../../site/assets/js/products.js");

const FREE_SHIPPING_FROM = 50; // £ (main.js ke saath match hona chahiye)
const SHIPPING_FEE = 4.95;     // £
const GIFT_WRAP_PRICE = 3.95;  // £ (main.js ke saath match hona chahiye)
const ALLOWED_COUNTRIES = ["GB"]; // baad mein: ["GB", "IE", "FR", ...]

const json = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
});

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed" });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return json(500, { error: "Checkout is not configured yet." });
  const stripe = Stripe(key);

  let items, gift;
  try {
    const body = JSON.parse(event.body || "{}");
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
    const qty = Number(item.qty);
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
      price_data: {
        currency: "gbp",
        unit_amount: Math.round(GIFT_WRAP_PRICE * 100),
        product_data: { name: "Gift wrapping" }
      }
    });
  }
  const origin = process.env.URL || event.headers.origin || `https://${event.headers.host}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      metadata: { gift_wrap: giftWrap ? "yes" : "no", gift_note: giftNote },
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ALLOWED_COUNTRIES },
      phone_number_collection: { enabled: true },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: freeShipping ? "Free UK delivery" : "UK delivery",
            fixed_amount: { amount: freeShipping ? 0 : Math.round(SHIPPING_FEE * 100), currency: "gbp" },
            delivery_estimate: {
              minimum: { unit: "business_day", value: 2 },
              maximum: { unit: "business_day", value: 4 }
            }
          }
        }
      ],
      success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart.html`
    });
    return json(200, { url: session.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    return json(500, { error: "We could not start checkout. Please try again shortly." });
  }
};
