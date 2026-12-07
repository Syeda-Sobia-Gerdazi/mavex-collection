# MAVEX Collection — Website Guide

## Folder mein kya hai
| File | Kaam |
|---|---|
| `index.html` | Homepage |
| `shop.html` | Saare perfumes, filters ke saath |
| `product.html` | Har perfume ka page (`product.html?id=...`) |
| `cart.html` | Shopping bag aur checkout |
| `success.html` | Payment ke baad "Thank you" page |
| `about.html`, `contact.html`, `policies.html` | About, contact form, delivery/returns/privacy |
| `site/assets/js/products.js` | **Products ki list. Products yahin badalte hain** |
| `site/assets/js/main.js` | Site ka code (upar email aur social links hain) |
| `site/assets/css/style.css` | Design aur rang |
| `netlify/functions/create-checkout.js` | Stripe payment (server par chalta hai) |

## 1. Site apne computer par dekhna
`site/index.html` par double click karein. Checkout yahan nahi chalega, woh site live hone ke baad chalega.

## 2. Products badalna: Admin panel
**https://mavexcollection.co.uk/admin** kholein → **Login with GitHub** (account: Syeda-Sobia-Gerdazi).
- **Naya perfume:** Perfumes → **New Perfume** → details bharein → photo upload → **Publish → Publish now**.
- **Price ya photo badalni ho:** list mein perfume par click → badlein → **Publish**.
- **Stock khatam ho jaye:** "Stock mein hai" band karein → Publish. Site par "Sold out" aa jayega.
- 1–2 minute mein tabdeeli site par aa jati hai (Netlify → Deploys mein dekh sakte hain).
- Photo square ho aur background saaf safed ya transparent ho to sab se achhi lagti hai.
- Data mein ghalti ho (jaise price khaali) to Netlify deploy rok deta hai aur purani site chalti rehti hai. Netlify → Deploys mein laal "Failed" par click karke wajah dekh sakte hain.

Kisi aur ko admin dena ho: GitHub repository → **Settings → Collaborators → Add people**. Us ke paas apna GitHub account hona chahiye.

Kaise kaam karta hai: har perfume `content/products/` mein ek JSON file hai. Har deploy par `scripts/build-products.js` un se `site/assets/js/products.js` banata hai. Website aur checkout dono products aur prices wahin se lete hain. `products.js` ko seedha edit na karein.

## 3. Email aur social links
`site/assets/js/main.js` ke shuru mein `CONTACT_EMAIL`, `INSTAGRAM_URL` aur `TIKTOK_URL` badal dein.
Delivery charge (`SHIPPING_FEE`) aur free delivery ki had (`FREE_SHIPPING_FROM`) bhi wahin hain. Agar inhein badlein to `netlify/functions/create-checkout.js` mein bhi wahi values daalein.

## 4. Site live karna (Netlify, free) — ho chuka hai
Site GitHub (Syeda-Sobia-Gerdazi/mavex-collection, public) se judi hai. Public is liye hai ke Netlify free plan private repo se build nahi karta. Is mein koi password ya key nahi rakhni. GitHub par har tabdeeli khud live ho jati hai.
1. (Pehle ka tareeqa, ab zaroorat nahi) GitHub repository banayein.
2. **netlify.com** par GitHub se sign up karein → **Add new site → Import an existing project** → apni repository chunein → **Deploy**.
3. Netlify aapko ek address dega, jaise `mavex-xyz.netlify.app`.

## 5. Stripe (payment) lagana
1. **stripe.com** par account banayein aur business details aur UK bank account daalein.
2. Stripe Dashboard → **Developers → API keys** → **Secret key** copy karein (`sk_test_...` ya `sk_live_...`).
3. Netlify → Site → **Site configuration → Environment variables** → Add:
   - Key: `STRIPE_SECRET_KEY`
   - Value: aapki secret key
4. Netlify mein **Deploys → Trigger deploy** karein.
5. **Test:** pehle `sk_test_` key ke saath test karein. Card number `4242 4242 4242 4242`, koi bhi future date aur koi bhi CVC daalein.
6. Sab theek chale to `sk_live_` key laga dein. Ab asli payments aayengi.

⚠️ Secret key kabhi kisi ko na dein aur kisi file mein na likhein. Sirf Netlify ke environment variable mein rakhein.

**Orders kahan dekhein:** Stripe Dashboard → **Payments**. Wahan customer ka naam, address, phone aur products sab hote hain.
Customer ko receipt bhejne ke liye: Stripe → **Settings → Customer emails → Successful payments** ON karein.

## 6. GoDaddy domain lagana
1. Netlify → **Domain management → Add a domain** → `mavexcollection.co.uk` likhein.
2. GoDaddy → My Products → domain → **DNS** mein:
   - `A` record: Name `@` → Value `75.2.60.5`
   - `CNAME` record: Name `www` → Value `aapki-site.netlify.app`
3. Kuch ghanton mein site aapke domain par khul jayegi. Netlify SSL (https) khud laga deta hai.

## 7. Contact form
Netlify contact form ke messages khud jama karta hai: Netlify → **Forms**. Wahan email notification bhi on kar sakte hain.

## 8. Doosre mulkon mein shipping
`netlify/functions/create-checkout.js` mein `ALLOWED_COUNTRIES` mein mulk add karein, jaise `["GB", "IE"]`.
Pehle courier se perfume shipping confirm kar lein, aur `site/policies.html` mein delivery ka hissa bhi update karein.

## Launch se pehle checklist
- [ ] Asli products, prices aur photos
- [ ] Contact email aur social links
- [ ] `policies.html` apne business ke mutabiq check kiya (returns, delivery ka waqt)
- [ ] Stripe test payment kamyab
- [ ] Domain connect aur https chal raha hai
