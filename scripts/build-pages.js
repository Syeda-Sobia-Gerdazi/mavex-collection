/*
  Google (SEO) ke liye pages banata hai. "npm run build" par build-products.js ke baad chalta hai.

  - site/perfume/<id>/index.html   har perfume ka apna page (naam, price, taaruf pehle se HTML mein)
  - site/brands/<brand>/index.html har brand ka page (content/brands/*.json ka text + perfumes)
  - site/sitemap.xml               Google ke liye saare pages ki list

  Yeh files khud banti hain (git mein nahi jatin). Inhein seedha edit na karein.
*/
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE_DIR = path.join(ROOT, "site");
const SITE = "https://mavexcollection.co.uk";
const PRODUCTS = require(path.join(SITE_DIR, "assets", "js", "products.js"));
const TEMPLATE = fs.readFileSync(path.join(SITE_DIR, "product.html"), "utf8");
const FREE_SHIPPING_FROM = 50;

const genderLabel = { men: "For Him", women: "For Her", unisex: "Unisex" };
const genderWords = { men: "men", women: "women", unisex: "men and women" };

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function bslug(b) {
  return String(b).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
const purl = (id) => `/perfume/${encodeURIComponent(id)}/`;
const burl = (b) => `/brands/${bslug(b)}/`;
const money = (n) => "£" + Number(n).toFixed(2);
const abs = (u) => SITE + (u.startsWith("/") ? u : "/" + u);
const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

function variants(p) { return p.group ? PRODUCTS.filter((x) => x.group === p.group).sort((a, b) => (parseFloat(a.size) || 0) - (parseFloat(b.size) || 0)) : [p]; }

function productDescription(p) {
  if (p.description) return p.description;
  const kind = [p.family ? p.family.toLowerCase() : "", "fragrance"].filter(Boolean).join(" ");
  return `Buy ${p.brand} ${p.name}${p.type ? " " + p.type : ""} ${p.size}, a ${kind} for ${genderWords[p.gender] || "everyone"}. ` +
    `100% original, brand new and factory sealed from MAVEX Collection, with free UK delivery over £${FREE_SHIPPING_FROM}.`;
}
function metaDesc(s) { return s.length > 158 ? s.slice(0, 155).replace(/\s+\S*$/, "") + "…" : s; }

// Template ka head badal kar naya page banana
function page({ title, description, canonical, image, ogType, bodyAttrs, main, extraHead }) {
  let html = TEMPLATE;
  const set = (re, val) => { if (!re.test(html)) throw new Error("template mein nahi mila: " + re); html = html.replace(re, () => val); };
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  set(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}">`);
  set(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}">`);
  set(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}">`);
  set(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${esc(image)}">`);
  set(/<meta charset="utf-8">/, `<meta charset="utf-8">\n<base href="/">`);
  set(/<\/head>/, `<link rel="canonical" href="${esc(canonical)}">\n<meta property="og:url" content="${esc(canonical)}">\n<meta property="og:type" content="${ogType}">\n<meta property="og:site_name" content="MAVEX Collection">\n<meta name="twitter:card" content="summary_large_image">\n${extraHead || ""}\n</head>`);
  set(/<body data-page="product">/, `<body ${bodyAttrs}>`);
  set(/<main class="container" id="product-root"><\/main>/, main);
  return html;
}

function write(rel, html) {
  const file = path.join(SITE_DIR, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// Purane bane hue pages hata do (taa ke hataye gaye perfume ka page na bacha rahe)
for (const d of ["perfume", "brands"]) fs.rmSync(path.join(SITE_DIR, d), { recursive: true, force: true });

/* ---------- har perfume ka page ---------- */
for (const p of PRODUCTS) {
  const vs = variants(p);
  const desc = productDescription(p);
  const url = abs(purl(p.id));
  const fullName = `${p.brand} ${p.name}${p.type ? " " + p.type : ""} ${p.size}`;
  const img = p.image ? abs(p.image) : abs("assets/img/logo.jpeg");
  const notes = p.notes || {};
  const notesHtml = ["top", "heart", "base"].filter((k) => notes[k] && notes[k].length)
    .map((k) => `<div><span>${k[0].toUpperCase() + k.slice(1)} notes</span>${esc(notes[k].join(", "))}</div>`).join("");

  const ld = [{
    "@context": "https://schema.org/", "@type": "Product",
    name: fullName, image: [img], description: desc, sku: p.id,
    brand: { "@type": "Brand", name: p.brand },
    ...(p.family ? { category: `${p.family} fragrance` } : {}),
    offers: {
      "@type": "Offer", url, priceCurrency: "GBP", price: p.price.toFixed(2),
      availability: p.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "MAVEX Collection" }
    }
  }, {
    "@context": "https://schema.org/", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: p.brand, item: abs(burl(p.brand)) },
      { "@type": "ListItem", position: 3, name: p.name, item: url }
    ]
  }];

  // Yeh HTML Google ko foran nazar aata hai. Browser mein main.js ise poore page se badal deta hai.
  const main = `<main class="container" id="product-root">
<div class="breadcrumb"><a href="index.html">Home</a> / <a href="${burl(p.brand)}">${esc(p.brand)}</a> / ${esc(p.name)}</div>
<div class="pdp">
<div class="pdp-media">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.brand + " " + p.name)}" width="1000" height="1000">` : ""}</div>
<div class="pdp-info">
<a class="card-brand" href="${burl(p.brand)}">${esc(p.brand)}</a>
<h1>${esc(p.name)}</h1>
<div class="pdp-tags">${[p.type, p.size, genderLabel[p.gender], p.family].filter(Boolean).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
${vs.length > 1 ? `<div class="sizes">${vs.map((v) => `<a class="size${v.id === p.id ? " active" : ""}" href="${purl(v.id)}">${esc(v.size)}</a>`).join("")}</div>` : ""}
<div class="pdp-price">${money(p.price)}</div>
<p class="muted">${esc(desc)}</p>
${notesHtml ? `<div class="notes">${notesHtml}</div>` : ""}
<p class="muted">${p.inStock === false ? "Currently sold out." : "In stock — 100% authentic, brand new and factory sealed."}</p>
</div>
</div>
</main>`;

  write(`perfume/${p.id}/index.html`, page({
    title: `${fullName} | Original | MAVEX Collection`,
    description: metaDesc(desc), canonical: url, image: img, ogType: "product",
    bodyAttrs: `data-page="product" data-product-id="${esc(p.id)}"`,
    main, extraHead: ld.map(jsonld).join("\n")
  }));
}

/* ---------- har brand ka page ---------- */
const brandInfo = {};
const BRAND_DIR = path.join(ROOT, "content", "brands");
if (fs.existsSync(BRAND_DIR)) {
  for (const f of fs.readdirSync(BRAND_DIR).filter((x) => x.endsWith(".json"))) {
    const b = JSON.parse(fs.readFileSync(path.join(BRAND_DIR, f), "utf8"));
    if (b.name) brandInfo[b.name] = b;
  }
}
const brands = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
for (const b of brands) {
  const info = brandInfo[b] || {};
  const list = PRODUCTS.filter((p) => p.brand === b);
  const firstOfGroup = list.filter((p, i) => !p.group || list.findIndex((x) => x.group === p.group) === i);
  const url = abs(burl(b));
  const headline = info.headline || `${b} perfumes`;
  const desc = metaDesc(info.description || `Shop original ${b} perfumes in the UK at MAVEX Collection. 100% authentic, brand new and factory sealed, with free UK delivery over £${FREE_SHIPPING_FROM}.`);
  const intro = info.intro || `Discover our selection of original ${b} fragrances — every bottle 100% authentic, brand new and factory sealed.`;
  const img = firstOfGroup.find((p) => p.image) ? abs(firstOfGroup.find((p) => p.image).image) : abs("assets/img/logo.jpeg");

  const ld = [{
    "@context": "https://schema.org/", "@type": "CollectionPage", name: headline, description: desc, url,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: firstOfGroup.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(purl(p.id)), name: `${p.brand} ${p.name}` }))
    }
  }, {
    "@context": "https://schema.org/", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: b, item: url }
    ]
  }];

  const cards = firstOfGroup.map((p) => `<article class="card"><a class="card-media" href="${purl(p.id)}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.brand + " " + p.name)}" loading="lazy">` : ""}</a>` +
    `<div class="card-body"><span class="card-brand">${esc(p.brand)}</span><a href="${purl(p.id)}"><h3 class="card-name">${esc(p.name)}</h3></a>` +
    `<div class="card-foot"><span class="price">${money(p.price)}</span></div></div></article>`).join("\n");

  const main = `<main>
<section class="page-head"><div class="container"><span class="eyebrow">The house of</span><h1>${esc(headline)}</h1><p>${esc(intro)}</p></div></section>
<section class="section" style="padding-top:40px"><div class="container">
<div class="grid" id="brand-grid">
${cards}
</div>
<p style="text-align:center;margin-top:44px"><a class="btn btn-ghost" href="shop.html">View all fragrances</a></p>
</div></section>
</main>`;

  write(`brands/${bslug(b)}/index.html`, page({
    title: `${headline} UK | 100% Original | MAVEX Collection`,
    description: desc, canonical: url, image: img, ogType: "website",
    bodyAttrs: `data-page="brand" data-brand="${esc(b)}"`,
    main, extraHead: ld.map(jsonld).join("\n")
  }));
}

/* ---------- sitemap ---------- */
const today = new Date().toISOString().slice(0, 10);
const urls = [
  ["/", "1.0"],
  ["/shop.html", "0.9"],
  ...brands.map((b) => [burl(b), "0.8"]),
  ...PRODUCTS.map((p) => [purl(p.id), "0.8"]),
  ["/about.html", "0.5"],
  ["/contact.html", "0.5"],
  ["/policies.html", "0.3"]
];
fs.writeFileSync(path.join(SITE_DIR, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(([u, pr]) => `  <url><loc>${esc(SITE + u)}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n") +
  `\n</urlset>\n`);

console.log(`pages: ${PRODUCTS.length} perfumes, ${brands.length} brands, sitemap ${urls.length} URLs`);
