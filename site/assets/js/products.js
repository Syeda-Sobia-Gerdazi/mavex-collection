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
      "inStock": true,
      "type": "EDP",
      "description": "A majestic oud by Louis Vuitton master perfumer Jacques Cavallier Belletrud. Rich Assam oud is softened by benzoin and incense, lifted by a juicy touch of raspberry — smoky, leathery and deeply sensual.",
      "notes": {
        "top": [
          "Raspberry"
        ],
        "heart": [
          "Incense",
          "Benzoin"
        ],
        "base": [
          "Oud wood"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "A luminous, modern signature built on an unexpected pairing of amber and Chinese black tea. Sparkling citron and Calabrian bergamot open onto neroli, ginger and cinnamon for a fresh scent with lasting warmth.",
      "notes": {
        "top": [
          "Calabrian bergamot",
          "Sicilian citron"
        ],
        "heart": [
          "Neroli",
          "Ginger",
          "Ceylon cinnamon"
        ],
        "base": [
          "Chinese black tea",
          "Ambroxan"
        ]
      }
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
      "inStock": true,
      "type": "Extrait",
      "description": "Part of Louis Vuitton’s Les Extraits collection, in the sculptural bottle designed by architect Frank Gehry. Fresh ginger meets a sparkling cocktail of grapefruit, bergamot and orange — bright, radiant and joyful.",
      "notes": {
        "top": [
          "Grapefruit",
          "Bergamot",
          "Orange"
        ],
        "heart": [
          "Ginger"
        ]
      }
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
      "inStock": true,
      "description": "From Louis Vuitton’s Pure Perfumes collection, created to be worn alone or layered with other fragrances. A natural ambergris infusion with Ambroxan gives a warm, woody and softly mineral, sea-salt glow.",
      "notes": {
        "base": [
          "Ambergris",
          "Ambroxan"
        ]
      }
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
      "inStock": true,
      "description": "A pure, concentrated expression of Assam oud by Jacques Cavallier Belletrud, wrapped in soft white musks. Woody, ambery and gently animalic — rare oud in its most refined form.",
      "notes": {
        "base": [
          "Assam oud",
          "White musks"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "A tribute to the perfume culture of the Middle East and the companion to Ombre Nomade. Grasse Centifolia rose is set against oud wood and ambergris — opulent, warm and unforgettable.",
      "notes": {
        "heart": [
          "Centifolia rose"
        ],
        "base": [
          "Oud wood",
          "Ambergris"
        ]
      }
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
      "inStock": true,
      "description": "An energetic, fresh fragrance from Louis Vuitton. Sparkling Sicilian mandarin and bergamot meet Sichuan pepper and lavender, settling on an earthy Java vetiver — vibrant, spicy and clean.",
      "notes": {
        "top": [
          "Sicilian mandarin",
          "Italian bergamot"
        ],
        "heart": [
          "Sichuan pepper",
          "Lavender",
          "Neroli"
        ],
        "base": [
          "Java vetiver"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "One of Louis Vuitton’s first fragrances for men. Crackling ginger and fresh grapefruit are softened by a warm amber note — a fresh, spicy scent that captures a sense of open horizons.",
      "notes": {
        "top": [
          "Grapefruit",
          "Ginger"
        ],
        "heart": [
          "Labdanum"
        ],
        "base": [
          "Ambroxan",
          "Ambergris"
        ]
      }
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
      "inStock": true,
      "description": "The fragrance of freedom from Yves Saint Laurent. French lavender meets Moroccan orange blossom, warmed by Madagascan vanilla and musk — a bold, elegant floral with a daring edge.",
      "notes": {
        "top": [
          "Mandarin",
          "Lavender",
          "Neroli"
        ],
        "heart": [
          "Orange blossom",
          "Jasmine sambac"
        ],
        "base": [
          "Madagascan vanilla",
          "White musks"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "A fruity floral twist on Libre. Juicy raspberry and mandarin open onto lavender, orange blossom and a sunny coconut accord, finished with bourbon vanilla — playful, bright and addictive.",
      "notes": {
        "top": [
          "Raspberry",
          "Mandarin",
          "Lavandin"
        ],
        "heart": [
          "Lavender",
          "Orange blossom",
          "Coconut"
        ],
        "base": [
          "Bourbon vanilla",
          "Amber",
          "Musks"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "Chanel’s irresistibly modern classic. Lively orange opens onto a feminine heart of jasmine and rose, resting on sensual patchouli and vetiver — fresh, confident and timeless.",
      "notes": {
        "top": [
          "Orange",
          "Bergamot"
        ],
        "heart": [
          "Jasmine",
          "Rose"
        ],
        "base": [
          "Patchouli",
          "Vetiver"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "The Eau de Parfum version of Chance Eau Tendre — softer, rounder and more floral. Grapefruit and quince lead to jasmine and rose, wrapped in delicate white musk.",
      "notes": {
        "top": [
          "Grapefruit",
          "Quince"
        ],
        "heart": [
          "Jasmine",
          "Rose"
        ],
        "base": [
          "White musk"
        ]
      }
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
      "inStock": true,
      "type": "EDP",
      "description": "The Eau de Parfum version of Chance Eau Tendre — softer, rounder and more floral. Grapefruit and quince lead to jasmine and rose, wrapped in delicate white musk.",
      "notes": {
        "top": [
          "Grapefruit",
          "Quince"
        ],
        "heart": [
          "Jasmine",
          "Rose"
        ],
        "base": [
          "White musk"
        ]
      }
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
      "inStock": true,
      "type": "EDT",
      "description": "The fresh, energetic side of Chance. Zesty citron and soft jasmine meet the vibrant warmth of teak wood — a sparkling, spirited Eau de Toilette for every day.",
      "notes": {
        "top": [
          "Citron"
        ],
        "heart": [
          "Jasmine"
        ],
        "base": [
          "Teak wood"
        ]
      }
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
      "inStock": true,
      "type": "EDT",
      "description": "The fresh, energetic side of Chance. Zesty citron and soft jasmine meet the vibrant warmth of teak wood — a sparkling, spirited Eau de Toilette for every day.",
      "notes": {
        "top": [
          "Citron"
        ],
        "heart": [
          "Jasmine"
        ],
        "base": [
          "Teak wood"
        ]
      }
    }
  ];

  if (typeof module !== "undefined" && module.exports) {
    module.exports = PRODUCTS;
  } else {
    root.MAVEX_PRODUCTS = PRODUCTS;
  }
})(this);
