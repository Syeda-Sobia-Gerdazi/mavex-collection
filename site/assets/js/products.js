/*
  MAVEX Collection — product list
  YEH FILE KHUD BANTI HAI. Ise seedha edit na karein.
  Products badalne ke liye admin panel (/admin) istemal karein,
  ya content/products/ ki JSON files badal kar "npm run build" chalayein.
*/
(function (root) {
  var PRODUCTS = [
    {
      "id": "lv-ombre-nomade-100",
      "family": "Warm & Woody",
      "image": "assets/img/products/ombre-nomade.webp",
      "brand": "Louis Vuitton",
      "name": "Ombre Nomade",
      "size": "100ml",
      "price": 100,
      "gender": "unisex",
      "featured": true,
      "color": "#3a2418",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-imagination-100",
      "family": "Fresh",
      "image": "assets/img/products/imagination.webp",
      "brand": "Louis Vuitton",
      "name": "Imagination",
      "size": "100ml",
      "price": 100,
      "gender": "men",
      "featured": true,
      "color": "#2f4f6b",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-symphony-100",
      "family": "Fresh",
      "image": "assets/img/products/symphony.webp",
      "brand": "Louis Vuitton",
      "name": "Symphony",
      "size": "100ml",
      "price": 100,
      "gender": "unisex",
      "color": "#b8862f",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-pur-ambre-100",
      "family": "Warm & Woody",
      "image": "assets/img/products/pur-ambre.webp",
      "brand": "Louis Vuitton",
      "name": "Pur Ambre",
      "size": "100ml",
      "price": 100,
      "gender": "unisex",
      "color": "#a0561e",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-pur-oud-100",
      "family": "Warm & Woody",
      "image": "assets/img/products/pur-oud.webp",
      "brand": "Louis Vuitton",
      "name": "Pur Oud",
      "size": "100ml",
      "price": 100,
      "gender": "unisex",
      "color": "#2a1a12",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-les-sables-roses-100",
      "family": "Warm & Woody",
      "image": "assets/img/products/les-sables-roses.webp",
      "brand": "Louis Vuitton",
      "name": "Les Sables Roses",
      "size": "100ml",
      "price": 100,
      "gender": "unisex",
      "color": "#c98a8a",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-meteore-100",
      "family": "Fresh",
      "image": "assets/img/products/meteore.webp",
      "brand": "Louis Vuitton",
      "name": "Météore",
      "size": "100ml",
      "price": 100,
      "gender": "men",
      "color": "#4f7f8c",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "lv-limmensite-100",
      "family": "Fresh",
      "image": "assets/img/products/limmensite.webp",
      "brand": "Louis Vuitton",
      "name": "L'Immensité",
      "size": "100ml",
      "price": 100,
      "gender": "men",
      "color": "#3b6ea5",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "ysl-libre-edp-90",
      "family": "Floral",
      "image": "assets/img/products/libre.webp",
      "brand": "Yves Saint Laurent",
      "name": "Libre",
      "type": "EDP",
      "size": "90ml",
      "price": 100,
      "gender": "women",
      "featured": true,
      "color": "#c9a227",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "ysl-libre-berry-crush-90",
      "family": "Floral",
      "image": "assets/img/products/libre-berry-crush.webp",
      "brand": "Yves Saint Laurent",
      "name": "Libre Berry Crush",
      "size": "90ml",
      "price": 100,
      "gender": "women",
      "color": "#8e2a4f",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "chanel-coco-mademoiselle-100",
      "family": "Floral",
      "image": "assets/img/products/coco-mademoiselle.webp",
      "brand": "Chanel",
      "name": "Coco Mademoiselle",
      "size": "100ml",
      "price": 100,
      "gender": "women",
      "featured": true,
      "color": "#d6a77a",
      "shape": "square",
      "inStock": true
    },
    {
      "id": "chanel-chance-eau-tendre-100",
      "family": "Floral",
      "group": "chanel-chance-eau-tendre",
      "image": "assets/img/products/chance-eau-tendre.webp",
      "brand": "Chanel",
      "name": "Chance Eau Tendre",
      "size": "100ml",
      "price": 100,
      "gender": "women",
      "color": "#e3a3b6",
      "shape": "round",
      "inStock": true
    },
    {
      "id": "chanel-chance-eau-tendre-50",
      "family": "Floral",
      "group": "chanel-chance-eau-tendre",
      "image": "assets/img/products/chance-eau-tendre.webp",
      "brand": "Chanel",
      "name": "Chance Eau Tendre",
      "size": "50ml",
      "price": 100,
      "gender": "women",
      "color": "#e3a3b6",
      "shape": "round",
      "inStock": true
    },
    {
      "id": "chanel-chance-eau-fraiche-100",
      "family": "Fresh",
      "group": "chanel-chance-eau-fraiche",
      "image": "assets/img/products/chance-eau-fraiche.webp",
      "brand": "Chanel",
      "name": "Chance Eau Fraîche",
      "size": "100ml",
      "price": 100,
      "gender": "women",
      "color": "#c9d67a",
      "shape": "round",
      "inStock": true
    },
    {
      "id": "chanel-chance-eau-fraiche-50",
      "family": "Fresh",
      "group": "chanel-chance-eau-fraiche",
      "image": "assets/img/products/chance-eau-fraiche.webp",
      "brand": "Chanel",
      "name": "Chance Eau Fraîche",
      "size": "50ml",
      "price": 100,
      "gender": "women",
      "color": "#c9d67a",
      "shape": "round",
      "inStock": true
    }
  ];

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PRODUCTS;
  } else {
    root.MAVEX_PRODUCTS = PRODUCTS;
  }
})(this);
