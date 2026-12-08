/*
  content/products/*.json  ->  site/assets/js/products.js

  Admin panel (Decap CMS) har perfume ko content/products/ mein ek JSON file
  ke taur par save karta hai. Cloudflare har deploy par yeh script chalata hai.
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

  // "More sizes": ek hi perfume ke doosre ml (jaise 50ml, 200ml) alag products ban jate hain,
  // ek hi group mein. Shop mein ek card dikhta hai aur product page par size ke buttons.
  const extra = Array.isArray(p.sizes) ? p.sizes : [];
  delete p.sizes;
  if (extra.length) {
    const num = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "");
    const base = p.id ? p.id.replace(new RegExp("-" + num(p.size).replace(/ml$/, "") + "(ml)?$"), "") : "";
    p.group = p.group || base;
    extra.forEach((s, i) => {
      const v = { ...p, size: s.size, price: typeof s.price === "string" ? Number(s.price) : s.price, inStock: s.inStock !== false, order: (p.order ?? 9999) + (i + 1) / 100 };
      const w = `${where} → size ${s.size || "?"}`;
      if (!s.size) errors.push(`${w}: size khaali hai`);
      if (typeof v.price !== "number" || !isFinite(v.price) || v.price <= 0) errors.push(`${w}: price sahi number nahi`);
      else v.price = Math.round(v.price * 100) / 100;
      v.id = `${base}-${num(s.size).replace(/ml$/, "")}`;
      if (v.id === p.id) errors.push(`${w}: yeh size main size jaisa hi hai`);
      products.push(v);
    });
  }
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

// Checkout function (Cloudflare) ke liye wahi list, taa ke prices server par yahin se aayein
fs.writeFileSync(path.join(ROOT, "functions", "_products.js"),
  "// YEH FILE KHUD BANTI HAI (scripts/build-products.js). Ise seedha edit na karein.\nexport default " + JSON.stringify(list, null, 2) + ";\n");
console.log(`products.js: ${list.length} products`);

