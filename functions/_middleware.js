/*
  Har request se pehle chalta hai:
  - www.mavexcollection.co.uk  ->  mavexcollection.co.uk
  - purane links product.html?id=X -> /perfume/X/
*/
const DOMAIN = "mavexcollection.co.uk";

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === "www." + DOMAIN) {
    url.hostname = DOMAIN;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  // Google Search Console ki tasdeeq: file bilkul isi address par, bina redirect ke
  if (url.pathname === "/google78b894b63b0a3938.html") {
    return new Response("google-site-verification: google78b894b63b0a3938.html", { headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  if ((url.pathname === "/product.html" || url.pathname === "/product") && url.searchParams.get("id")) {
    return Response.redirect(`${url.origin}/perfume/${encodeURIComponent(url.searchParams.get("id"))}/`, 301);
  }
  return next();
}
