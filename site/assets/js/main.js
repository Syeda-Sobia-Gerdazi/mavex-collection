/* MAVEX Collection — site script (header/footer, cart, pages) */
(function () {
  "use strict";

  var PRODUCTS = window.MAVEX_PRODUCTS || [];
  var FREE_SHIPPING_FROM = 50;   // £ — is se upar delivery free
  var SHIPPING_FEE = 4.95;       // £ — warna yeh delivery charge
  var CONTACT_EMAIL = "mavexcollection@gmail.com"; // apna asli email daalein
  var INSTAGRAM_URL = "https://www.instagram.com/mavexcollection/";
  var TIKTOK_URL = "";  // TikTok ka link yahan daalein, khaali ho to icon nahi dikhega
  // Contact form ke messages email par: web3forms.com se mufat "access key" le kar yahan daalein.
  // Khaali ho to form customer ki email app khol deta hai.
  var CONTACT_FORM_KEY = "";
  var GIFT_WRAP_PRICE = 3.95;    // £ — gift wrapping (create-checkout.js mein bhi yahi)

  var page = document.body.getAttribute("data-page");
  var uid = 0;

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function money(n) { return "£" + Number(n).toFixed(2); }
  function byId(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }
  function params() { return new URLSearchParams(location.search); }
  // Saaf links: har perfume ka /perfume/<id>/ aur har brand ka /brands/<naam>/ page
  function purl(id) { return "/perfume/" + encodeURIComponent(id) + "/"; }
  function bslug(b) { return String(b).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function burl(b) { return "/brands/" + bslug(b) + "/"; }
  var genderLabel = { men: "For Him", women: "For Her", unisex: "Unisex" };
  function allNotes(p) { var n = p.notes || {}; return [].concat(n.top || [], n.heart || [], n.base || []); }
  function metaLine() { return Array.prototype.filter.call(arguments, Boolean).map(esc).join(" · "); }
  function notesHtml(p) {
    var n = p.notes || {};
    var parts = [["Top", n.top], ["Heart", n.heart], ["Base", n.base]].filter(function (x) { return x[1] && x[1].length; });
    if (!parts.length) return "";
    return '<div class="notes">' + parts.map(function (x) {
      return '<div class="note"><h4>' + x[0] + '</h4><p>' + x[1].map(esc).join(", ") + '</p></div>';
    }).join("") + '</div>';
  }

  /* ---------- icons ---------- */
  var ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    moon: '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    sun: '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.3 4.5 5 4.8"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="9" width="18" height="12" rx="1"/><path d="M2 9h20M12 9v12M12 9c-2-4-6-5-6-2s4 2 6 2c2 0 6 1 6-2s-4-2-6 2"/></svg>'
  };
  // Logo wala saanp aur sitara — sections ke beech nishani
  var ORNAMENT = '<span class="ornament" aria-hidden="true"><svg viewBox="0 0 40 96" fill="none">' +
    '<path d="M20 2c-6 6 6 10 0 16s-6 10 0 16 6 10 0 16" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>' +
    '<path d="M20 56l2.2 8.3L30 67l-7.8 2.7L20 78l-2.2-8.3L10 67l7.8-2.7z" fill="currentColor"/>' +
    '<path d="M20 80v14" stroke="currentColor" stroke-width="1"/></svg></span>';
  function payIcons() {
    return '<span class="pay visa" title="Visa">VISA</span>' +
      '<span class="pay mc" title="Mastercard"><i></i><i></i></span>' +
      '<span class="pay apple" title="Apple Pay">Apple Pay</span>' +
      '<span class="pay gpay" title="Google Pay"><b>G</b> Pay</span>';
  }

  /* ---------- bottle drawing (jab tak asli photo na ho) ---------- */
  function bottle(p) {
    var n = ++uid, c = p.color || "#555", shape = p.shape || "square";
    var g = "g" + n, k = "k" + n;
    var body, cap, neck, labelY;
    if (shape === "tall") {
      cap = '<rect x="80" y="22" width="40" height="46" rx="4" fill="url(#' + k + ')"/>';
      neck = '<rect x="88" y="66" width="24" height="14" fill="#bfa36a" opacity=".7"/>';
      body = '<rect x="58" y="78" width="84" height="170" rx="8" fill="url(#' + g + ')" stroke="rgba(255,255,255,.25)"/>';
      labelY = 160;
    } else if (shape === "round") {
      cap = '<rect x="78" y="36" width="44" height="44" rx="22" fill="url(#' + k + ')"/>';
      neck = '<rect x="88" y="76" width="24" height="22" fill="#bfa36a" opacity=".7"/>';
      body = '<ellipse cx="100" cy="172" rx="74" ry="76" fill="url(#' + g + ')" stroke="rgba(255,255,255,.25)"/>';
      labelY = 172;
    } else {
      cap = '<rect x="76" y="34" width="48" height="44" rx="4" fill="url(#' + k + ')"/>';
      neck = '<rect x="88" y="76" width="24" height="16" fill="#bfa36a" opacity=".7"/>';
      body = '<rect x="40" y="90" width="120" height="158" rx="12" fill="url(#' + g + ')" stroke="rgba(255,255,255,.25)"/>';
      labelY = 168;
    }
    var brand = esc(String(p.brand).toUpperCase());
    var name = esc(p.name);
    return '<svg class="bottle" viewBox="0 0 200 260" role="img" aria-label="' + esc(p.brand + " " + p.name) + '">' +
      '<defs>' +
      '<linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".55"/><stop offset="1" stop-color="' + c + '"/></linearGradient>' +
      '<linearGradient id="' + k + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a22"/><stop offset=".5" stop-color="#f3cf63"/><stop offset="1" stop-color="#8a5a24"/></linearGradient>' +
      '</defs>' +
      body + neck + cap +
      '<rect x="' + (shape === "round" ? 52 : shape === "tall" ? 66 : 50) + '" y="' + (labelY - 70) + '" width="10" height="120" rx="5" fill="#fff" opacity=".12"/>' +
      '<text x="100" y="' + (labelY - 6) + '" text-anchor="middle" fill="rgba(255,255,255,.75)" font-family="Jost, sans-serif" font-size="8" letter-spacing="2.5">' + brand + '</text>' +
      '<text x="100" y="' + (labelY + 12) + '" text-anchor="middle" fill="#fff" font-family="Cormorant Garamond, serif" font-size="15">' + name + '</text>' +
      '</svg>';
  }
  function media(p) {
    return p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.brand + " " + p.name) + '" loading="lazy">' : bottle(p);
  }

  /* ---------- cart (browser mein save hota hai) ---------- */
  var Cart = {
    key: "mavex_cart",
    get: function () {
      try {
        var c = JSON.parse(localStorage.getItem(this.key)) || [];
        return c.filter(function (i) { return byId(i.id); });
      } catch (e) { return []; }
    },
    save: function (c) { localStorage.setItem(this.key, JSON.stringify(c)); updateCount(); },
    add: function (id, qty) {
      var c = this.get(), it = c.find(function (i) { return i.id === id; });
      if (it) it.qty = Math.min(10, it.qty + qty); else c.push({ id: id, qty: Math.min(10, qty) });
      this.save(c);
    },
    set: function (id, qty) {
      var c = this.get();
      if (qty <= 0) c = c.filter(function (i) { return i.id !== id; });
      else { var it = c.find(function (i) { return i.id === id; }); if (it) it.qty = Math.min(10, qty); }
      this.save(c);
    },
    clear: function () { this.save([]); },
    count: function () { return this.get().reduce(function (s, i) { return s + i.qty; }, 0); },
    subtotal: function () { return this.get().reduce(function (s, i) { return s + byId(i.id).price * i.qty; }, 0); }
  };

  var Gift = {
    key: "mavex_gift",
    get: function () { try { return JSON.parse(localStorage.getItem(this.key)) || { on: false, note: "" }; } catch (e) { return { on: false, note: "" }; } },
    set: function (g) { localStorage.setItem(this.key, JSON.stringify(g)); }
  };

  function updateCount() {
    var el = $(".cart-count");
    if (!el) return;
    var n = Cart.count();
    el.textContent = n;
    el.setAttribute("data-zero", n === 0 ? "true" : "false");
  }

  var toastTimer;
  function toast(msg) {
    var t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = "<span>" + esc(msg) + '</span><a href="cart.html">View bag</a>';
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
  }

  /* ---------- header & footer ---------- */
  function wordmark() {
    return '<span class="wordmark"><span class="w-main grad-text">MAVEX</span><span class="w-sub">COLLECTION</span></span>';
  }
  function renderChrome() {
    var links = [["index.html", "Home", "home"], ["shop.html", "Shop", "shop"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
    var header = $("#site-header");
    if (header) {
      header.outerHTML =
        '<div class="announce">Free UK delivery over <span>£' + FREE_SHIPPING_FROM + '</span> <b class="announce-extra">&nbsp;·&nbsp; 100% original, sealed fragrances</b></div>' +
        '<header class="site-header"><div class="container nav">' +
        '<button class="icon-btn menu-toggle" aria-label="Menu" aria-expanded="false">' + ICON.menu + '</button>' +
        '<a href="index.html" aria-label="MAVEX Collection home">' + wordmark() + '</a>' +
        '<ul class="nav-links">' + links.map(function (l) {
          return '<li><a href="' + l[0] + '"' + (page === l[2] ? ' class="active"' : "") + '>' + l[1] + '</a></li>';
        }).join("") + '</ul>' +
        '<div class="nav-actions">' +
        '<button class="icon-btn theme-toggle" type="button" aria-label="Switch dark / white theme">' + ICON.moon + ICON.sun + '</button>' +
        '<a class="icon-btn bag-link" href="cart.html" aria-label="Shopping bag">' + ICON.bag + '<span class="cart-count" data-zero="true">0</span></a></div>' +
        '</div></header>';
      $(".theme-toggle").addEventListener("click", function () {
        var light = document.documentElement.getAttribute("data-theme") !== "light";
        if (light) document.documentElement.setAttribute("data-theme", "light");
        else document.documentElement.removeAttribute("data-theme");
        try { localStorage.setItem("mavex_theme", light ? "light" : "dark"); } catch (e) {}
      });
      var toggle = $(".menu-toggle"), nav = $(".nav-links");
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var footer = $("#site-footer");
    if (footer) {
      footer.outerHTML =
        '<footer class="site-footer"><div class="container">' +
        '<div class="footer-grid">' +
        '<div class="footer-about">' + wordmark() +
        '<p>Original designer and niche fragrances, carefully curated and delivered sealed to your door.</p>' +
        '<div class="socials"><a href="' + INSTAGRAM_URL + '" aria-label="Instagram" target="_blank" rel="noopener">' + ICON.insta + '</a>' +
        (TIKTOK_URL ? '<a href="' + TIKTOK_URL + '" aria-label="TikTok" target="_blank" rel="noopener">' + ICON.tiktok + '</a>' : '') +
        '<a href="mailto:' + CONTACT_EMAIL + '" aria-label="Email">' + ICON.mail + '</a></div></div>' +
        '<div><h4>Shop</h4><ul><li><a href="shop.html">All Fragrances</a></li><li><a href="shop.html?gender=men">For Him</a></li><li><a href="shop.html?gender=women">For Her</a></li><li><a href="shop.html?gender=unisex">Unisex</a></li></ul></div>' +
        '<div><h4>Brands</h4><ul>' + Array.from(new Set(PRODUCTS.map(function (p) { return p.brand; }))).sort().map(function (b) { return '<li><a href="' + burl(b) + '">' + esc(b) + '</a></li>'; }).join("") + '</ul></div>' +
        '<div><h4>Help</h4><ul><li><a href="policies.html#shipping">Delivery</a></li><li><a href="policies.html#returns">Returns</a></li><li><a href="policies.html#authenticity">Authenticity</a></li><li><a href="contact.html">Contact Us</a></li></ul></div>' +
        '<div><h4>Legal</h4><ul><li><a href="policies.html#terms">Terms &amp; Conditions</a></li><li><a href="policies.html#privacy">Privacy Policy</a></li><li><a href="about.html">About MAVEX</a></li></ul></div>' +
        '</div>' +
        '<div class="footer-pay"><span>Secure payments</span><div class="pay-row">' + payIcons() + '</div></div>' +
        '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' MAVEX Collection. All rights reserved.</span>' +
        '<span>All brand names and trademarks belong to their respective owners. MAVEX Collection is an independent retailer.</span></div>' +
        '</div></footer>';
    }
    updateCount();
  }

  /* ---------- bag: items + summary (side cart aur cart page dono) ---------- */
  function itemRow(i) {
    var p = byId(i.id);
    return '<div class="cart-item">' +
      '<a class="cart-thumb" href="' + purl(p.id) + '">' + media(p) + '</a>' +
      '<div><span class="card-brand">' + esc(p.brand) + '</span><h3 class="card-name">' + esc(p.name) + '</h3><span class="card-meta">' + metaLine(p.type, p.size, money(p.price)) + '</span></div>' +
      '<div class="cart-right"><div class="qty"><button type="button" data-dec="' + esc(p.id) + '" aria-label="Decrease">−</button><span>' + i.qty + '</span><button type="button" data-inc="' + esc(p.id) + '" aria-label="Increase">+</button></div>' +
      '<span class="price">' + money(p.price * i.qty) + '</span>' +
      '<button type="button" class="remove" data-remove="' + esc(p.id) + '">Remove</button></div>' +
      '</div>';
  }
  function summaryHtml() {
    var sub = Cart.subtotal(), g = Gift.get();
    var ship = sub >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
    var wrap = g.on ? GIFT_WRAP_PRICE : 0;
    return '<div class="summary-row"><span>Subtotal</span><span>' + money(sub) + '</span></div>' +
      (g.on ? '<div class="summary-row"><span>Gift wrapping</span><span>' + money(GIFT_WRAP_PRICE) + '</span></div>' : "") +
      '<div class="summary-row"><span>UK delivery</span><span>' + (ship === 0 ? "Free" : money(ship)) + '</span></div>' +
      '<div class="summary-row total"><span>Total</span><span>' + money(sub + ship + wrap) + '</span></div>' +
      (ship > 0 ? '<p class="ship-note">Add ' + money(FREE_SHIPPING_FROM - sub) + ' more for free UK delivery.</p>' : '<p class="ship-note">You qualify for free UK delivery.</p>') +
      '<label class="gift">' + '<input type="checkbox" class="js-gift"' + (g.on ? " checked" : "") + '>' + ICON.gift +
      '<span><strong>Gift wrap this order</strong> · ' + money(GIFT_WRAP_PRICE) + '<small>Wrapped with care, with your personal message</small></span></label>' +
      '<textarea class="field gift-note js-note" maxlength="200" rows="2" placeholder="Your gift message (optional)"' + (g.on ? "" : " hidden") + '>' + esc(g.note || "") + '</textarea>' +
      '<button type="button" class="btn btn-gold btn-block js-checkout">Secure checkout</button>' +
      '<p class="form-msg js-msg" role="alert"></p>' +
      '<div class="secure">' + ICON.lock + 'Payments processed securely by Stripe</div>' +
      '<div class="pay-row center">' + payIcons() + '</div>';
  }

  var drawer;
  function ensureDrawer() {
    if (drawer) return drawer;
    var wrap = document.createElement("div");
    wrap.innerHTML = '<div class="drawer-overlay"></div>' +
      '<aside class="drawer" role="dialog" aria-modal="true" aria-label="Your bag" aria-hidden="true">' +
      '<div class="drawer-head"><h3>Your bag <span class="drawer-count"></span></h3><button type="button" class="icon-btn drawer-close" aria-label="Close bag">' + ICON.close + '</button></div>' +
      '<div class="drawer-body"></div><div class="drawer-foot"></div></aside>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
    drawer = $(".drawer");
    $(".drawer-overlay").addEventListener("click", closeDrawer);
    $(".drawer-close").addEventListener("click", closeDrawer);
    return drawer;
  }
  function renderDrawer() {
    ensureDrawer();
    var items = Cart.get();
    $(".drawer-count").textContent = items.length ? "(" + Cart.count() + ")" : "";
    if (!items.length) {
      $(".drawer-body").innerHTML = '<div class="drawer-empty">' + ORNAMENT + '<p>Your bag is empty.</p><a class="btn btn-ghost" href="shop.html">Shop the collection</a></div>';
      $(".drawer-foot").innerHTML = "";
      return;
    }
    $(".drawer-body").innerHTML = items.map(itemRow).join("");
    $(".drawer-foot").innerHTML = summaryHtml();
  }
  function openDrawer() {
    if (page === "cart") { refreshBags(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    renderDrawer();
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    setTimeout(function () { var c = $(".drawer-close"); if (c) c.focus(); }, 50);
  }
  function closeDrawer() {
    if (!drawer) return;
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
  }
  var cartPageRender = null;
  function refreshBags() {
    if (drawer && document.body.classList.contains("drawer-open")) renderDrawer();
    if (cartPageRender) cartPageRender();
  }

  document.addEventListener("click", function (e) {
    var bag = e.target.closest(".bag-link");
    if (bag && page !== "cart") { e.preventDefault(); openDrawer(); return; }
    var b = e.target.closest("[data-inc],[data-dec],[data-remove]");
    if (b) {
      var id = b.getAttribute("data-inc") || b.getAttribute("data-dec") || b.getAttribute("data-remove");
      var it = Cart.get().find(function (i) { return i.id === id; });
      if (!it) return;
      if (b.hasAttribute("data-inc")) Cart.set(id, it.qty + 1);
      else if (b.hasAttribute("data-dec")) Cart.set(id, it.qty - 1);
      else Cart.set(id, 0);
      refreshBags();
      return;
    }
    var c = e.target.closest(".js-checkout");
    if (c) checkout(c, c.parentNode.querySelector(".js-msg"));
  });
  document.addEventListener("change", function (e) {
    if (!e.target.matches(".js-gift")) return;
    var g = Gift.get(); g.on = e.target.checked; Gift.set(g); refreshBags();
  });
  document.addEventListener("input", function (e) {
    if (!e.target.matches(".js-note")) return;
    var g = Gift.get(); g.note = e.target.value.slice(0, 200); Gift.set(g);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeDrawer(); closeLightbox();
  });

  /* ---------- animations: scroll par narmi se nazar aana ---------- */
  // Seedha scroll position se check: har browser mein chalta hai, koi cheez chhupi nahi rehti.
  var pending = [];
  function checkReveal() {
    var limit = window.innerHeight * 0.96;
    pending = pending.filter(function (el) {
      if (!el.isConnected) return false;
      if (el.getBoundingClientRect().top < limit) { el.classList.add("in"); return false; }
      return true;
    });
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; checkReveal(); scrollHooks.forEach(function (f) { f(); }); });
  }
  var scrollHooks = [];
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", onScroll);
  var REVEAL = ".section-head, .card, .tile, .story > *, .trust-item, .note, .prose > *, .spot-copy, .spot-card, .contact-grid > *, .pdp-info > *, .page-head .container > *";
  function reveal(scope) {
    (scope || document).querySelectorAll(REVEAL).forEach(function (el) {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--d", (Math.min(idx, 6) * 80) + "ms");
      pending.push(el);
    });
    checkReveal();
    (scope || document).querySelectorAll("img").forEach(function (img) {
      if (img.classList.contains("fade") || img.closest(".site-header")) return;
      img.classList.add("fade");
      if (img.complete) img.classList.add("loaded");
      else img.addEventListener("load", function () { img.classList.add("loaded"); }, { once: true });
    });
  }
  function decorate() {
    document.querySelectorAll(".divider").forEach(function (d) { d.outerHTML = ORNAMENT; });
    reveal();
  }

  /* ---------- photo zoom (lightbox) ---------- */
  var lb;
  function openLightbox(src, alt) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = '<button type="button" class="icon-btn lb-close" aria-label="Close">' + ICON.close + '</button><div class="lb-stage"><img alt=""></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", closeLightbox);
    }
    var img = lb.querySelector("img"); img.src = src; img.alt = alt || "";
    lb.classList.add("open");
    document.body.classList.add("lb-open");
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open");
    document.body.classList.remove("lb-open");
  }

  /* ---------- sizes (ek perfume, kai size) ---------- */
  // Jin products ka "group" ek ho, woh ek hi perfume ke alag size hain.
  function variants(p) {
    if (!p.group) return [p];
    return PRODUCTS.filter(function (x) { return x.group === p.group; })
      .sort(function (a, b) { return (parseFloat(a.size) || 0) - (parseFloat(b.size) || 0); });
  }
  function primaries(list) {
    var seen = {};
    return list.filter(function (p) { if (!p.group) return true; if (seen[p.group]) return false; seen[p.group] = 1; return true; });
  }

  /* ---------- product card ---------- */
  function card(p) {
    var vs = variants(p), multi = vs.length > 1;
    var sold = vs.every(function (v) { return v.inStock === false; });
    var prices = vs.map(function (v) { return v.price; });
    var minP = Math.min.apply(null, prices), same = prices.every(function (x) { return x === minP; });
    var sizes = vs.map(function (v) { return v.size; }).join(" / ");
    var href = purl(p.id);
    return '<article class="card">' +
      '<a class="card-media" href="' + purl(p.id) + '">' + media(p) +
      (sold ? '<span class="badge sold">Sold out</span>' : '<span class="badge">Authentic</span>') + '</a>' +
      '<div class="card-body">' +
      '<span class="card-brand">' + esc(p.brand) + '</span>' +
      '<a href="' + purl(p.id) + '"><h3 class="card-name">' + esc(p.name) + '</h3></a>' +
      '<span class="card-meta">' + metaLine(p.type, sizes, genderLabel[p.gender]) + '</span>' +
      '<div class="card-foot"><span class="price">' + (same ? "" : '<small class="from">From </small>') + money(minP) + '</span>' +
      (multi && !sold
        ? '<a class="add-mini" href="' + href + '">Choose size</a>'
        : '<button class="add-mini" data-add="' + esc(p.id) + '"' + (sold ? " disabled" : "") + '>' + (sold ? "Sold out" : "Add") + '</button>') + '</div>' +
      '</div></article>';
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add]");
    if (!btn) return;
    var p = byId(btn.getAttribute("data-add"));
    if (!p || p.inStock === false) return;
    Cart.add(p.id, 1);
    openDrawer();
  });

  /* ---------- pages ---------- */
  function home() {
    var el = $("#featured");
    if (el) el.innerHTML = primaries(PRODUCTS.filter(function (p) { return p.featured; })).slice(0, 4).map(card).join("");
    var rail = $("#lv-rail");
    if (rail) {
      rail.innerHTML = primaries(PRODUCTS.filter(function (p) { return p.brand === "Louis Vuitton"; })).map(function (p) {
        return '<a class="spot-card" href="' + purl(p.id) + '"><span class="spot-media">' + media(p) + '</span>' +
          '<span class="spot-name">' + esc(p.name) + '</span><span class="spot-price">' + money(p.price) + '</span></a>';
      }).join("");
    }
    document.querySelectorAll(".tile[data-gender]").forEach(function (t) {
      var g = t.getAttribute("data-gender");
      var list = primaries(PRODUCTS.filter(function (p) { return p.gender === g; }));
      var cnt = t.querySelector(".tile-count");
      if (cnt) cnt.textContent = list.length ? list.length + (list.length === 1 ? " fragrance" : " fragrances") : "";
      var box = t.querySelector(".tile-bottles");
      var pics = list.filter(function (p) { return p.image; }).sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); }).slice(0, 3);
      if (box) box.innerHTML = pics.map(function (p) { return '<img src="' + esc(p.image) + '" alt="" loading="lazy">'; }).join("");
    });
    var track = $("#brands-track");
    if (track) {
      var brands = Array.from(new Set(PRODUCTS.map(function (p) { return p.brand; })));
        var html = brands.map(function (b) { return '<a href="' + burl(b) + '">' + esc(b.toUpperCase()) + "</a>"; }).join("");
      track.innerHTML = html + html.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');
    }
  }

  function shop() {
    var grid = $("#shop-grid"), brandSel = $("#brand"), famSel = $("#family"), sortSel = $("#sort"), search = $("#search");
    var state = { gender: params().get("gender") || "all" };
    Array.from(new Set(PRODUCTS.map(function (p) { return p.brand; }))).sort().forEach(function (b) {
      var o = document.createElement("option"); o.value = b; o.textContent = b; brandSel.appendChild(o);
    });
    Array.from(new Set(PRODUCTS.map(function (p) { return p.family; }).filter(Boolean))).sort().forEach(function (f) {
      var o = document.createElement("option"); o.value = f; o.textContent = f; famSel.appendChild(o);
    });
    if (params().get("brand")) brandSel.value = params().get("brand");
    if (params().get("family")) famSel.value = params().get("family");
    var chips = document.querySelectorAll(".chip");
    function setChips() {
      chips.forEach(function (c) { c.classList.toggle("active", c.getAttribute("data-gender") === state.gender); });
    }
    function render() {
      var q = search.value.trim().toLowerCase();
      var list = primaries(PRODUCTS).filter(function (p) {
        return (state.gender === "all" || p.gender === state.gender) &&
          (!brandSel.value || p.brand === brandSel.value) &&
          (!famSel.value || p.family === famSel.value) &&
          (!q || (p.brand + " " + p.name + " " + (p.family || "") + " " + allNotes(p).join(" ")).toLowerCase().indexOf(q) !== -1);
      });
      var s = sortSel.value;
      if (s === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (s === "high") list.sort(function (a, b) { return b.price - a.price; });
      if (s === "name") list.sort(function (a, b) { return (a.brand + a.name).localeCompare(b.brand + b.name); });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">No fragrances match your search.</p>';
      $("#result-count").textContent = list.length + (list.length === 1 ? " fragrance" : " fragrances");
      reveal(grid);
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        state.gender = c.getAttribute("data-gender");
        setChips(); render();
        var u = new URL(location.href);
        if (state.gender === "all") u.searchParams.delete("gender"); else u.searchParams.set("gender", state.gender);
        history.replaceState(null, "", u);
      });
    });
    [brandSel, famSel, sortSel].forEach(function (el) { el.addEventListener("change", render); });
    search.addEventListener("input", render);
    setChips(); render();
  }

  // Google ke liye: description, canonical link aur product ki details (price, stock, brand)
  function seoProduct(p) {
    var SITE = "https://mavexcollection.co.uk/";
    var url = "https://mavexcollection.co.uk" + purl(p.id);
    var desc = p.description || ("Buy " + p.brand + " " + p.name + " " + (p.type ? p.type + " " : "") + p.size +
      " at MAVEX Collection. 100% original, brand new and factory sealed, with fast UK delivery.");
    function tag(sel, make) { var el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } return el; }
    tag('meta[name="description"]', function () { var m = document.createElement("meta"); m.name = "description"; return m; }).content = desc;
    tag('link[rel="canonical"]', function () { var l = document.createElement("link"); l.rel = "canonical"; return l; }).href = url;
    var data = {
      "@context": "https://schema.org/", "@type": "Product",
      name: p.brand + " " + p.name + " " + p.size, brand: { "@type": "Brand", name: p.brand },
      sku: p.id, description: desc,
      offers: { "@type": "Offer", url: url, priceCurrency: "GBP", price: p.price.toFixed(2),
        availability: p.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition" }
    };
    if (p.image) data.image = SITE + p.image;
    if (document.head.querySelector('script[type="application/ld+json"]')) return;
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  function product() {
    var root = $("#product-root");
    var p = byId(document.body.getAttribute("data-product-id") || params().get("id"));
    if (!p) {
      root.innerHTML = '<div class="center-box"><h1>Fragrance not found</h1><p class="muted">This product may no longer be available.</p><div class="actions"><a class="btn btn-gold" href="shop.html">Browse the collection</a></div></div>';
      return;
    }
    document.title = p.brand + " " + p.name + (p.type ? " " + p.type : "") + " " + p.size + " | Original | MAVEX Collection";
    seoProduct(p);
    var sold = p.inStock === false, qty = 1, vs = variants(p);
    var sizePicker = vs.length > 1
      ? '<div class="sizes" role="group" aria-label="Size">' + vs.map(function (v) {
          return '<a class="size' + (v.id === p.id ? " active" : "") + (v.inStock === false ? " out" : "") + '" href="' + purl(v.id) + '"' +
            (v.id === p.id ? ' aria-current="true"' : "") + '>' + esc(v.size) + '</a>';
        }).join("") + '</div>'
      : "";
    root.innerHTML =
      '<div class="breadcrumb"><a href="index.html">Home</a> / <a href="' + burl(p.brand) + '">' + esc(p.brand) + '</a> / ' + esc(p.name) + '</div>' +
      '<div class="pdp">' +
      '<div class="pdp-media' + (p.image ? " zoomable" : "") + '">' + media(p) + (p.image ? '<span class="zoom-hint">Tap to zoom</span>' : "") + '</div>' +
      '<div class="pdp-info">' +
      '<a class="card-brand" href="' + burl(p.brand) + '">' + esc(p.brand) + '</a>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<div class="pdp-tags">' + [p.type, vs.length > 1 ? "" : p.size, genderLabel[p.gender], p.family].filter(Boolean).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") + '</div>' +
      sizePicker +
      '<div class="pdp-price">' + money(p.price) + '</div>' +
      (p.description ? '<p class="muted">' + esc(p.description) + '</p>' : "") +
      notesHtml(p) +
      '<div class="buy-row">' +
      '<div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><span id="qty">1</span><button type="button" data-q="1" aria-label="Increase quantity">+</button></div>' +
      '<button class="btn btn-gold" id="add-btn"' + (sold ? " disabled" : "") + '>' + (sold ? "Sold out" : "Add to bag") + '</button>' +
      '</div>' +
      '<div class="assure">' +
      '<div>' + ICON.shield + '100% authentic, sourced from authorised suppliers</div>' +
      '<div>' + ICON.box + 'Brand new, boxed and factory sealed</div>' +
      '<div>' + ICON.truck + 'Free UK delivery on orders over £' + FREE_SHIPPING_FROM + '</div>' +
      '<div>' + ICON.lock + 'Secure checkout powered by Stripe</div>' +
      '</div></div></div>' +
      '<section class="section" style="padding-top:40px"><div class="section-head"><div class="divider"></div><h2>You may also like</h2></div><div class="grid" id="related"></div></section>';

    root.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        qty = Math.max(1, Math.min(10, qty + Number(b.getAttribute("data-q"))));
        $("#qty").textContent = qty;
      });
    });
    $("#add-btn").addEventListener("click", function () {
      Cart.add(p.id, qty);
      openDrawer();
    });

    // photo zoom: desktop par mouse se, har jagah click/tap par bara
    var pm = $(".pdp-media");
    if (p.image) {
      var pimg = pm.querySelector("img");
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        pm.addEventListener("mousemove", function (e) {
          var r = pm.getBoundingClientRect();
          pimg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
          pm.classList.add("zooming");
        });
        pm.addEventListener("mouseleave", function () { pm.classList.remove("zooming"); });
      }
      pm.addEventListener("click", function () { openLightbox(p.image, p.brand + " " + p.name); });
    }

    // mobile: neeche chipka "Add to bag"
    var bar = document.createElement("div");
    bar.className = "sticky-buy";
    bar.innerHTML = '<div class="sb-info"><span class="sb-name">' + esc(p.name) + '</span><span class="sb-meta">' + esc(p.size) + ' · ' + money(p.price) + '</span></div>' +
      '<button type="button" class="btn btn-gold sb-btn"' + (sold ? " disabled" : "") + '>' + (sold ? "Sold out" : "Add to bag") + '</button>';
    document.body.appendChild(bar);
    bar.querySelector(".sb-btn").addEventListener("click", function () { Cart.add(p.id, qty); openDrawer(); });
    var addBtn = $("#add-btn");
    scrollHooks.push(function () { bar.classList.toggle("show", addBtn.getBoundingClientRect().bottom < 0); });
    var others = primaries(PRODUCTS).filter(function (x) { return x.id !== p.id && !(p.group && x.group === p.group); });
    var related = others.filter(function (x) { return x.gender === p.gender; })
      .concat(others.filter(function (x) { return x.gender !== p.gender; }))
      .slice(0, 4);
    $("#related").innerHTML = related.map(card).join("");
  }

  function cart() {
    var root = $("#cart-root");
    function render() {
      var items = Cart.get();
      if (!items.length) {
        root.innerHTML = '<div class="center-box"><h2>Your bag is empty</h2><p class="muted">Discover original fragrances from the world’s finest houses.</p><div class="actions"><a class="btn btn-gold" href="shop.html">Shop the collection</a></div></div>';
        return;
      }
      root.innerHTML =
        '<div class="cart-layout"><div>' +
        items.map(itemRow).join("") +
        '</div>' +
        '<aside class="summary"><h3>Order summary</h3>' + summaryHtml() + '</aside></div>';
      reveal(root);
    }
    cartPageRender = render;
    render();
  }

  function checkout(btn, msg) {
    var items = Cart.get();
    if (!items.length) return;
    btn.disabled = true; btn.textContent = "Redirecting…"; msg.textContent = "";
    fetch("/api/create-checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: items, gift: Gift.get() })
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.url) throw new Error(res.d.error || "Checkout is unavailable right now.");
        location.href = res.d.url;
      })
      .catch(function (err) {
        msg.textContent = (err && err.message && err.message !== "Failed to fetch") ? err.message : "Checkout is unavailable right now. Please try again shortly.";
        btn.disabled = false; btn.textContent = "Secure checkout";
      });
  }

  function success() {
    if (params().get("session_id")) { Cart.clear(); Gift.set({ on: false, note: "" }); }
  }

  function contact() {
    if (params().get("sent")) {
      var box = $("#sent-box");
      if (box) box.hidden = false;
    }
    document.querySelectorAll("[data-email]").forEach(function (a) {
      a.href = "mailto:" + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL;
    });
    var form = $("#contact-form"), msg = $("#form-msg");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      if (d.get("botcheck")) return;
      var name = String(d.get("name") || ""), email = String(d.get("email") || ""), order = String(d.get("order") || ""), text = String(d.get("message") || "");
      if (!CONTACT_FORM_KEY) {
        // Form service abhi nahi laga: email app khol do, sab kuch pehle se likha hua
        location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("Website enquiry from " + name) +
          "&body=" + encodeURIComponent(text + "\n\n" + name + " (" + email + ")" + (order ? "\nOrder: " + order : ""));
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; msg.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: CONTACT_FORM_KEY, subject: "MAVEX website enquiry from " + name, from_name: "MAVEX Collection website",
          name: name, email: email, order: order, message: text })
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res.success) throw new Error(res.message || "failed");
        form.reset(); msg.textContent = "";
        var box = $("#sent-box"); if (box) { box.hidden = false; box.scrollIntoView({ behavior: "smooth", block: "center" }); }
      }).catch(function () {
        msg.textContent = "Sorry, your message could not be sent. Please email us at " + CONTACT_EMAIL + ".";
      }).then(function () { btn.disabled = false; });
    });
  }

  renderChrome();
  function brandPage() {
    var b = document.body.getAttribute("data-brand"), grid = $("#brand-grid");
    if (!grid) return;
    var list = primaries(PRODUCTS.filter(function (p) { return p.brand === b; }));
    grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">New arrivals from this house are coming soon.</p>';
    reveal(grid);
  }

  var pages = { brand: brandPage, home: home, shop: shop, product: product, cart: cart, success: success, contact: contact };
  if (pages[page]) pages[page]();
  decorate();
})();
