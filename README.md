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

## 2. Products badalna
`site/assets/js/products.js` ko Notepad ya VS Code mein kholein. Har product ek `{ ... }` block hai.
- Naya product: koi block copy karke neeche paste karein aur `id`, naam, price waghera badal dein. `id` har product ki alag honi chahiye.
- Photo lagani ho: photo `site/assets/img/products/` folder mein rakhein aur product mein yeh line daalein:
  `image: "assets/img/products/aventus.jpg",`
  Photo square ho aur background saaf ya transparent ho to sab se achhi lagti hai.
- Stock khatam ho jaye: `inStock: false`
- **Yeh abhi SAMPLE products aur prices hain. Launch se pehle apne asli products daalein.**

## 3. Email aur social links
`site/assets/js/main.js` ke shuru mein `CONTACT_EMAIL`, `INSTAGRAM_URL` aur `TIKTOK_URL` badal dein.
Delivery charge (`SHIPPING_FEE`) aur free delivery ki had (`FREE_SHIPPING_FROM`) bhi wahin hain. Agar inhein badlein to `netlify/functions/create-checkout.js` mein bhi wahi values daalein.

## 4. Site live karna (Netlify, free)
1. **github.com** par account banayein aur is folder ko ek naye (private) repository mein upload karein.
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
