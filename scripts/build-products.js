/*
  content/products/*.json  ->  site/assets/js/products.js

  Admin panel (Decap CMS) har perfume ko content/products/ mein ek JSON file
  ke taur par save karta hai. Netlify har deploy par yeh script chalata hai.
  Website aur checkout dono products.js se products aur prices lete hain.

  Data mein ghalti ho to script ruk jata hai aur deploy fail hota hai,
  taa ke tooti hui site live na ho. Purani site chalti rehti hai.
*/
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "content", "products");
const OUT = path.join(ROOT, "site", "assets", "js", "products.js");

const GENDERS = ["men", "women", "unisex"];
const errors = [];

// Khaali fields hata do (admin panel khaali optional fields "" ya [] save karta hai)
function clean(v) {
  if (Array.isArray(v)) {
    const a = v.map(clean).filter((x) => x !== undefined);
    return a.length ? a : undefined;
  }
  if (v && typeof v === "object") {
    const o = {};
    for (const k of Object.keys(v)) {
      const c = clean(v[k]);
      if (c !== undefined) o[k] = c;
    }
    return Object.keys(o).length ? o : undefined;
  }
  if (typeof v === "string") {
    const s = v.trim();
    return s === "" ? undefined : s;
  }
  return v === null ? undefined : v;
}

const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".json"));
const products = [];

for (const f of files) {
  let p;
  try {
    p = clean(JSON.parse(fs.readFileSync(path.join(SRC, f), "utf8"))) || {};
  } catch (e) {
    errors.push(`${f}: JSON theek nahi (${e.message})`);
    continue;
  }
  if (p.draft === true) continue; // draft = abhi site par na dikhao
  delete p.draft;

  const where = `${f} (${p.name || "naam nahi"})`;
  if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) errors.push(`${where}: id chhote letters, numbers aur dash mein honi chahiye`);
  for (const k of ["brand", "name", "size"]) if (!p[k]) errors.push(`${where}: "${k}" khaali hai`);
  if (typeof p.price === "string") p.price = Number(p.price);
  if (typeof p.price !== "number" || !isFinite(p.price) || p.price <= 0) errors.push(`${where}: price sahi number nahi`);
  else p.price = Math.round(p.price * 100) / 100;
  if (!GENDERS.includes(p.gender)) errors.push(`${where}: gender men / women / unisex mein se ho`);

  // "/assets/..." ko "assets/..." bana do, taa ke har jagah ek jaisa rahe
  if (p.image) p.image = p.image.replace(/^\/+/, "");
  if (p.image && !fs.existsSync(path.join(ROOT, "site", p.image))) errors.push(`${where}: photo nahi mili (${p.image})`);

  if (p.inStock === undefined) p.inStock = true;
  products.push(p);
}

const seen = new Set();
for (const p of products) {
  if (seen.has(p.id)) errors.push(`id "${p.id}" do dafa hai`);
  seen.add(p.id);
}

if (errors.length) {
  console.error("\nProducts mein ghalti hai, deploy roka gaya:\n - " + errors.join("\n - ") + "\n");
  process.exit(1);
}

products.sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999) || a.name.localeCompare(b.name));
const list = products.map(({ order, ...p }) => p);

const js = `/*
  MAVEX Collection — product list
  YEH FILE KHUD BANTI HAI. Ise seedha edit na karein.
  Products badalne ke liye admin panel (/admin) istemal karein,
  ya content/products/ ki JSON files badal kar "npm run build" chalayein.
*/
(function (root) {
  var PRODUCTS = ${JSON.stringify(list, null, 2).replace(/\n/g, "\n  ")};

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PRODUCTS;
  } else {
    root.MAVEX_PRODUCTS = PRODUCTS;
  }
})(this);
`;

fs.writeFileSync(OUT, js);
console.log(`products.js: ${list.length} products`);

// Google ke liye sitemap: saare pages aur har perfume ka page
const SITE = "https://mavexcollection.co.uk";
const today = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, "&amp;");
const urls = [
  ["/", "1.0"],
  ["/shop.html", "0.9"],
  ...list.map((p) => [`/product.html?id=${encodeURIComponent(p.id)}`, "0.8"]),
  ["/about.html", "0.5"],
  ["/contact.html", "0.5"],
  ["/policies.html", "0.3"]
];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, pr]) => `  <url><loc>${esc(SITE + u)}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "site", "sitemap.xml"), sitemap);
console.log(`sitemap.xml: ${urls.length} pages`);
