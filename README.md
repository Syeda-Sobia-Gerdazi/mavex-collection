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
| `functions/api/create-checkout.js` | Stripe payment (Cloudflare par chalta hai) |
| `functions/_middleware.js` | www → asal domain, purane links ka redirect |

## 1. Site apne computer par dekhna
`site/index.html` par double click karein. Checkout yahan nahi chalega, woh site live hone ke baad chalega.

## 2. Products badalna: Admin panel
**https://mavexcollection.co.uk/admin** kholein → **Login with GitHub** (account: Syeda-Sobia-Gerdazi).
- **Naya perfume:** Perfumes → **New Perfume** → details bharein → photo upload → **Publish → Publish now**.
- **Price ya photo badalni ho:** list mein perfume par click → badlein → **Publish**.
- **Stock khatam ho jaye:** "Stock mein hai" band karein → Publish. Site par "Sold out" aa jayega.
- 1–2 minute mein tabdeeli site par aa jati hai (Cloudflare → Workers & Pages → mavex-collection → Deployments mein dekh sakte hain).
- Photo square ho aur background saaf safed ya transparent ho to sab se achhi lagti hai.
- Data mein ghalti ho (jaise price khaali) to build ruk jata hai aur purani site chalti rehti hai. Cloudflare → Deployments mein "Failed" par click karke wajah dekh sakte hain.

Kisi aur ko admin dena ho: GitHub repository → **Settings → Collaborators → Add people**. Us ke paas apna GitHub account hona chahiye.

Kaise kaam karta hai: har perfume `content/products/` mein ek JSON file hai. Har deploy par `scripts/build-products.js` un se `site/assets/js/products.js` banata hai. Website aur checkout dono products aur prices wahin se lete hain. `products.js` ko seedha edit na karein.

## 3. Email aur social links
`site/assets/js/main.js` ke shuru mein `CONTACT_EMAIL`, `INSTAGRAM_URL` aur `TIKTOK_URL` badal dein.
Delivery charge (`SHIPPING_FEE`) aur free delivery ki had (`FREE_SHIPPING_FROM`) bhi wahin hain. Agar inhein badlein to `functions/api/create-checkout.js` mein bhi wahi values daalein.

## 4. Hosting: Cloudflare Pages (free) — ho chuka hai
Site GitHub (Syeda-Sobia-Gerdazi/mavex-collection, public) se judi hai. Is mein koi password ya key nahi rakhni. GitHub par har tabdeeli khud live ho jati hai.
- Cloudflare account: mavexcollection@gmail.com → **Workers & Pages → mavex-collection**.
- Build: `npm run build`, folder `site`. Free plan mein mahine ke 500 builds.
- Test address: `mavex-collection.pages.dev`.
- Netlify ab sirf admin panel ke GitHub login ke liye rakha hai. Use delete na karein.

## 5. Stripe (payment) lagana
1. **stripe.com** par account banayein aur business details aur UK bank account daalein.
2. Stripe Dashboard → **Developers → API keys** → **Secret key** copy karein (`sk_test_...` ya `sk_live_...`).
3. Cloudflare → **Workers & Pages → mavex-collection → Settings → Variables and Secrets → Add**:
   - Type: **Secret**
   - Name: `STRIPE_SECRET_KEY`
   - Value: aapki secret key
4. Cloudflare → **Deployments** → sab se upar wale deploy par **⋯ → Retry deployment**.
5. **Test:** pehle `sk_test_` key ke saath test karein. Card number `4242 4242 4242 4242`, koi bhi future date aur koi bhi CVC daalein.
6. Sab theek chale to `sk_live_` key laga dein. Ab asli payments aayengi.

⚠️ Secret key kabhi kisi ko na dein aur kisi file mein na likhein. Sirf Cloudflare ke secret mein rakhein.

**Orders kahan dekhein:** Stripe Dashboard → **Payments**. Wahan customer ka naam, address, phone aur products sab hote hain.
Customer ko receipt bhejne ke liye: Stripe → **Settings → Customer emails → Successful payments** ON karein.

## 6. Domain (GoDaddy + Cloudflare) — ho chuka hai
Domain GoDaddy par registered hai (renewal wahin). Nameservers Cloudflare ke hain (seamus / susan.ns.cloudflare.com), is liye DNS records ab **Cloudflare → mavexcollection.co.uk → DNS** mein badalte hain, GoDaddy mein nahi. https Cloudflare khud lagata hai.

## 7. Contact form
`site/assets/js/main.js` mein `CONTACT_FORM_KEY` khaali ho to form customer ka email app khol deta hai. **web3forms.com** se free access key le kar wahan daal dein to messages seedha mavexcollection@gmail.com par aayenge.

## 8. Doosre mulkon mein shipping
`functions/api/create-checkout.js` mein `ALLOWED_COUNTRIES` mein mulk add karein, jaise `["GB", "IE"]`.
Pehle courier se perfume shipping confirm kar lein, aur `site/policies.html` mein delivery ka hissa bhi update karein.

## Launch se pehle checklist
- [ ] Asli products, prices aur photos
- [ ] Contact email aur social links
- [ ] `policies.html` apne business ke mutabiq check kiya (returns, delivery ka waqt)
- [ ] Stripe test payment kamyab
- [ ] Domain connect aur https chal raha hai
