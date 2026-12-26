/* Lazy ES module fallback mirror of ./cafe.json and ./menu.json */
export const ASAGIRI_FALLBACK_DATA = {
  "cafe": {
    "brand": {
      "name": "Asagiri",
      "fullName": "Asagiri Matcha House",
      "japanese": "朝霧",
      "meaning": "Morning Mist",
      "tagline": "First-harvest Uji matcha, whisked to quiet perfection.",
      "announcement": "Spring Ichibancha Harvest · Single-cultivar Uji Samidori & Gokou stone-milled daily",
      "heroEyebrow": "UJI, KYOTO · STONE-MILLED DAILY",
      "heroHeadline": "Quiet mornings, whisked from first-harvest leaves.",
      "heroDescription": "We direct-source single-cultivar ceremonial tencha from partner family gardens in Uji and Wazuka, stone-milled in small batches and whisked to order alongside seasonal wagashi.",
      "heroStats": [
        {
          "value": "78°C",
          "label": "Soft Spring Water"
        },
        {
          "value": "21 Days",
          "label": "Shade-Grown Leaves"
        },
        {
          "value": "40g / hr",
          "label": "Granite Stone Mill"
        }
      ],
      "featuredPour": {
        "label": "Now Pouring",
        "title": "Uji Samidori",
        "notes": "Sweet walnut, cocoa nibs & velvet umami"
      }
    },
    "pillars": [
      {
        "id": "pillar-lattes",
        "title": "Whisked to Order",
        "subtitle": "Bowls & Oat Lattes",
        "description": "Every bowl is sifted through fine mesh and hand-whisked with a 100-prong bamboo chasen — never pre-batched.",
        "image": "./assets/iced-matcha-latte.svg",
        "imageAlt": "Layered iced ceremonial matcha oat latte in a clear fluted glass beside a pastel ceramic plate",
        "actionLabel": "Browse Drinks",
        "targetPage": "./menu.html",
        "filterCategory": "lattes"
      },
      {
        "id": "pillar-wagashi",
        "title": "Seasonal Wagashi",
        "subtitle": "Pastries & Confections",
        "description": "Delicate sakura nerikiri, yuzu butter shortbread, and airy matcha chiffon crafted each morning to soften and balance umami.",
        "image": "./assets/wagashi-pastries.svg",
        "imageAlt": "Minimalist Japanese wagashi sweets, pastel matcha chiffon slice, and yuzu shortbread on handmade ceramic plates",
        "actionLabel": "Explore Confections",
        "targetPage": "./menu.html",
        "filterCategory": "wagashi"
      },
      {
        "id": "pillar-space",
        "title": "A Quiet Room",
        "subtitle": "The Hinoki Counter",
        "description": "Sunlit pale cypress wood, sheer linen light, and a 10-seat laptop-free tea bar designed for unhurried stillness.",
        "image": "./assets/hinoki-counter-detail.svg",
        "imageAlt": "Sunlit pale hinoki wood tea counter with ceramic chawan, matte natsume tea caddy, and camellia stem in a stoneware vase",
        "actionLabel": "Plan a Visit",
        "targetPage": "./visit.html",
        "filterCategory": null
      }
    ],
    "cultivars": [
      {
        "id": "samidori",
        "name": "Samidori",
        "japanese": "さみどり",
        "translation": "Early Green",
        "origin": "Uji, Kyoto Prefecture",
        "harvest": "Early May · First Harvest (Ichibancha)",
        "shading": "21 days under woven reed screens (honzu)",
        "recommendedPrep": "Usucha & Signature Lattes",
        "badgeToken": "matcha",
        "summary": "A heritage Uji-native cultivar revered since 1954 for its serene poise. Samidori balances deep, rounded umami with virtually zero astringency, making it the quiet backbone of our house bowls.",
        "notes": [
          "Sweet Walnut",
          "Cocoa Nibs",
          "Steamed Cream",
          "Clean Finish"
        ],
        "ratings": {
          "umami": 4.4,
          "sweetness": 4.5,
          "creaminess": 4.3,
          "astringency": 1.2
        }
      },
      {
        "id": "okumidori",
        "name": "Okumidori",
        "japanese": "おくみどり",
        "translation": "Deep Green",
        "origin": "Wazuka Valley, Kyoto",
        "harvest": "Mid-May · Late-Budding First Harvest",
        "shading": "24 days shaded highland gardens",
        "recommendedPrep": "Koicha & Structured Oat Lattes",
        "badgeToken": "matcha",
        "summary": "Prized for its dark emerald brilliance and full-bodied calm. Okumidori yields a mellow, brothy depth with white-chocolate richness that holds its character gracefully both neat and over steamed oat milk.",
        "notes": [
          "White Chocolate",
          "Savory Broth",
          "Toasted Almond",
          "Velvet Body"
        ],
        "ratings": {
          "umami": 4.6,
          "sweetness": 4.1,
          "creaminess": 4.8,
          "astringency": 1.4
        }
      },
      {
        "id": "gokou",
        "name": "Gokou",
        "japanese": "ごこう",
        "translation": "Five Aromas",
        "origin": "Ujitawara, Kyoto Prefecture",
        "harvest": "Early May · Single-Estate Micro-Lot",
        "shading": "28 days traditional full shade",
        "recommendedPrep": "Pure Koicha & Meditative Usucha",
        "badgeToken": "yuzu",
        "summary": "One of Kyoto's rarest heritage cultivars, traditionally reserved for top-tier gyokuro. Stone-milled into single-cultivar matcha, Gokou unfolds with arresting warmth—roasted chestnut, heavy cream, and an enduring sweet-savory finish.",
        "notes": [
          "Roasted Chestnut",
          "Warm Cream",
          "Sweet Cocoa",
          "Lingering Umami"
        ],
        "ratings": {
          "umami": 5,
          "sweetness": 4.7,
          "creaminess": 4.9,
          "astringency": 1
        }
      },
      {
        "id": "saemidori",
        "name": "Saemidori",
        "japanese": "さえみどり",
        "translation": "Clear Green",
        "origin": "Uji & Southern Kyoto Foothills",
        "harvest": "Late April · Early Spring Flush",
        "shading": "21 days light-filtered shade",
        "recommendedPrep": "Bright Usucha & Cold-Whisked Bowls",
        "badgeToken": "sakura",
        "summary": "Born from crossing Yabukita with natural-gyokuro Asatsuyu, Saemidori glows with luminous jade clarity. Naturally fragrant with subtle floral vanilla and silky cashew sweetness, it is effortless for newcomers and cherished by purists.",
        "notes": [
          "Steamed Milk",
          "Soft Vanilla",
          "Spring Blossom",
          "Silky Cashew"
        ],
        "ratings": {
          "umami": 4.2,
          "sweetness": 4.9,
          "creaminess": 4.4,
          "astringency": 0.9
        }
      }
    ],
    "rituals": {
      "usucha": {
        "id": "usucha",
        "name": "Usucha",
        "japanese": "薄茶",
        "subtitle": "Thin Tea · Airy Micro-Foam",
        "image": "./assets/whisking-usucha.svg",
        "imageAlt": "Usucha thin tea preparation showing ceramic chawan with buoyant jade micro-foam, 100-prong bamboo chasen, and yuzamashi cooling pitcher",
        "timerSeconds": 18,
        "description": "Our everyday ceremonial pour. Crisp, buoyant, and crowned with a fine jade crema that carries fresh spring aromatics.",
        "metrics": {
          "matcha": "2.0 g",
          "water": "70 ml",
          "temperature": "78°C",
          "duration": "18 sec"
        },
        "tip": "Never use boiling water. Cooling filtered spring water to 78°C preserves delicate L-theanine sweetness and prevents scorching.",
        "steps": [
          {
            "number": "01",
            "title": "Warm the Chawan & Soften the Chasen",
            "detail": "Swirl warm water inside the ceramic tea bowl and soak the bamboo whisk tines for 45 seconds so they flex cleanly without snapping, then wipe dry."
          },
          {
            "number": "02",
            "title": "Sift Two Bamboo Scoops (2g)",
            "detail": "Press freshly opened ceremonial matcha through a fine mesh chakoshi directly into the bowl to eliminate static clumps."
          },
          {
            "number": "03",
            "title": "Pour 70ml Water at 78°C",
            "detail": "Cool boiled water in a yuzamashi pitcher before pouring gently down the bowl's edge so the powder suspends evenly."
          },
          {
            "number": "04",
            "title": "Whisk in a Brisk M-Motion",
            "detail": "Using the wrist rather than the arm, whisk back and forth for 15–20 seconds until a velvet jade micro-foam rises, then trace a gentle spiral to settle surface bubbles."
          }
        ]
      },
      "koicha": {
        "id": "koicha",
        "name": "Koicha",
        "japanese": "濃茶",
        "subtitle": "Thick Tea · Glossy Nectar",
        "image": "./assets/whisking-koicha.svg",
        "imageAlt": "Koicha thick tea preparation showing artisanal stoneware chawan with glossy dark-emerald matcha nectar, 80-prong chasen, and sakura nerikiri",
        "timerSeconds": 30,
        "description": "Reserved for formal tea gatherings and our rarest shaded cultivars like Gokou. Rich, luminous, and velvet-smooth like warm melted chocolate.",
        "metrics": {
          "matcha": "4.0 g",
          "water": "35 ml",
          "temperature": "75°C",
          "duration": "30 sec"
        },
        "tip": "Always enjoy a bite of sweet wagashi just before sipping koicha—its gentle bean-paste sweetness opens the palate to pure umami.",
        "steps": [
          {
            "number": "01",
            "title": "Pre-Warm the Thick-Walled Bowl",
            "detail": "A warm ceramic chawan retains heat across the smaller 35ml pour. Soften an 80-prong chasen in warm water and dry the bowl thoroughly."
          },
          {
            "number": "02",
            "title": "Sift Four Heaping Scoops (4g)",
            "detail": "Use only first-harvest, deeply shaded single-cultivar matcha (Gokou or Okumidori) so the concentrated ratio stays sweet and smooth."
          },
          {
            "number": "03",
            "title": "Add 35ml Cooled Water (75°C)",
            "detail": "Begin with a splash of 15ml to fold the powder into a smooth emerald paste before integrating the remaining 20ml."
          },
          {
            "number": "04",
            "title": "Knead Gently — Do Not Froth",
            "detail": "Move the chasen slowly in calm figure-eight and pressing folds for 30 seconds until glossy, ribbon-like, and completely free of foam."
          }
        ]
      }
    },
    "location": {
      "addressLine1": "418 NW 11th Avenue",
      "addressLine2": "Pearl District, Portland, OR 97209",
      "phone": "(503) 555-0148",
      "email": "hello@asagiritea.example",
      "instagram": "@asagiri.matcha",
      "etiquette": "Our 10-seat hinoki wood counter is laptop-free to preserve a calm space for unhurried conversation, reading, and quiet tea.",
      "hours": [
        {
          "days": "Monday – Friday",
          "open": "08:00",
          "close": "18:00",
          "display": "8:00 AM – 6:00 PM"
        },
        {
          "days": "Saturday – Sunday",
          "open": "09:00",
          "close": "18:30",
          "display": "9:00 AM – 6:30 PM"
        }
      ],
      "originCredit": "Direct-trade ceremonial tencha sourced from family estates in Uji & Wazuka, Kyoto."
    },
    "assets": {
      "hero": "./assets/hero-matcha-bowl.svg",
      "latte": "./assets/iced-matcha-latte.svg",
      "wagashi": "./assets/wagashi-pastries.svg",
      "hinoki": "./assets/hinoki-counter-detail.svg",
      "ritualUsucha": "./assets/whisking-usucha.svg",
      "ritualKoicha": "./assets/whisking-koicha.svg",
      "ritual": "./assets/whisking-usucha.svg",
      "interior": "./assets/tea-bar-interior.svg"
    }
  },
  "menu": {
    "categories": [
      {
        "id": "all",
        "label": "All Offerings"
      },
      {
        "id": "ceremonial",
        "label": "Ceremonial Bowls"
      },
      {
        "id": "lattes",
        "label": "Matcha Lattes"
      },
      {
        "id": "seasonal",
        "label": "Seasonal Specials"
      },
      {
        "id": "hojicha",
        "label": "Hojicha & Roasted"
      },
      {
        "id": "wagashi",
        "label": "Wagashi & Pastries"
      }
    ],
    "customizationOptions": {
      "temperatures": [
        {
          "id": "hot",
          "label": "Hot",
          "priceDelta": 0
        },
        {
          "id": "iced",
          "label": "Iced",
          "priceDelta": 0
        }
      ],
      "milks": [
        {
          "id": "oat",
          "label": "House Oat Milk",
          "priceDelta": 0
        },
        {
          "id": "whole",
          "label": "Organic Whole Milk",
          "priceDelta": 0
        },
        {
          "id": "almond",
          "label": "Toasted Almond",
          "priceDelta": 0.75
        }
      ],
      "sweetness": [
        {
          "id": "unsweetened",
          "label": "Unsweetened (0%)",
          "priceDelta": 0
        },
        {
          "id": "light-cane",
          "label": "Subtle Raw Cane (25%)",
          "priceDelta": 0
        },
        {
          "id": "yuzu-honey",
          "label": "Yuzu Blossom Honey",
          "priceDelta": 0.5
        }
      ],
      "cultivarUpgrades": [
        {
          "id": "house-samidori",
          "label": "House Uji Samidori",
          "priceDelta": 0
        },
        {
          "id": "gokou-reserve",
          "label": "Single-Cultivar Gokou",
          "priceDelta": 2
        }
      ]
    },
    "items": [
      {
        "id": "usucha-samidori",
        "name": "Usucha — Uji Samidori",
        "japanese": "薄茶・さみどり",
        "category": "ceremonial",
        "cultivar": "samidori",
        "price": 7.5,
        "badge": "House Signature",
        "badgeToken": "matcha",
        "servingNote": "Hot or Cold-Whisked",
        "description": "Our flagship first-harvest Uji bowl, whisked to a buoyant micro-foam with pure filtered spring water at 78°C.",
        "tastingNotes": [
          "Sweet Walnut",
          "Cocoa Nibs",
          "Velvet Umami"
        ],
        "pairing": "Yuzu Butter Shortbread",
        "tags": [
          "oat-friendly"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/ceremonial-usucha.svg"
      },
      {
        "id": "koicha-gokou",
        "name": "Koicha — Single-Cultivar Gokou",
        "japanese": "濃茶・ごこう",
        "category": "ceremonial",
        "cultivar": "gokou",
        "price": 12,
        "badge": "Rare Micro-Lot",
        "badgeToken": "yuzu",
        "servingNote": "Served Warm Only",
        "description": "Four grams of 28-day shaded Ujitawara Gokou gently kneaded into a glossy, nectar-thick ceremonial pour.",
        "tastingNotes": [
          "Roasted Chestnut",
          "Warm Cream",
          "Zero Bitterness"
        ],
        "pairing": "Sakura Blossom Nerikiri",
        "tags": [
          "oat-friendly",
          "seasonal"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/ceremonial-koicha.svg"
      },
      {
        "id": "cold-whisk-saemidori",
        "name": "Mizudashi — Clear Saemidori",
        "japanese": "水出し・さえみどり",
        "category": "ceremonial",
        "cultivar": "saemidori",
        "price": 8,
        "badge": "Spring Flush",
        "badgeToken": "matcha",
        "servingNote": "Cold-Whisked Over Ice",
        "description": "Luminous jade Saemidori hand-whisked directly in chilled mountain water for bright, floral sweetness without heat.",
        "tastingNotes": [
          "Soft Vanilla",
          "Spring Blossom",
          "Silky Cashew"
        ],
        "pairing": "Matcha Cloud Chiffon",
        "tags": [
          "oat-friendly"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowHot": false,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ceremonial-cold.svg"
      },
      {
        "id": "dual-cultivar-flight",
        "name": "Kyoto Two-Bowl Flight",
        "japanese": "飲み比べ・二種",
        "category": "ceremonial",
        "cultivar": "samidori",
        "price": 14.5,
        "badge": "Tasting Flight",
        "badgeToken": "yuzu",
        "servingNote": "Served at Counter",
        "description": "Side-by-side tasting of Uji Samidori and Wazuka Okumidori prepared as usucha, accompanied by a pressed wasanbon sugar sweet.",
        "tastingNotes": [
          "Guided Contrast",
          "Wasanbon Included",
          "Pure Leaf"
        ],
        "pairing": "Included Wasanbon Higashi",
        "tags": [
          "oat-friendly"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/ceremonial-flight.svg"
      },
      {
        "id": "asagiri-oat-latte",
        "name": "Asagiri Velvet Oat Latte",
        "japanese": "朝霧オーツラテ",
        "category": "lattes",
        "cultivar": "okumidori",
        "price": 6.75,
        "badge": "Most Loved",
        "badgeToken": "matcha",
        "servingNote": "Hot or Iced",
        "description": "Deep emerald Wazuka Okumidori whisked with a splash of 78°C water and poured slowly over lightly steamed house oat milk.",
        "tastingNotes": [
          "White Chocolate",
          "Creamy Oat",
          "Mellow Finish"
        ],
        "pairing": "Black Sesame Madeleine",
        "tags": [
          "oat-friendly"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowCultivarUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/latte-oat.svg"
      },
      {
        "id": "cloud-cream-matcha",
        "name": "Kyoto Cloud Cream Matcha",
        "japanese": "雲クリーム抹茶",
        "category": "lattes",
        "cultivar": "samidori",
        "price": 7.5,
        "badge": "House Favorite",
        "badgeToken": "matcha",
        "servingNote": "Iced Layered",
        "description": "Ceremonial Samidori layered over chilled milk and crowned with a pillowy cap of lightly salted vanilla-bean oat cream.",
        "tastingNotes": [
          "Salted Vanilla",
          "Velvet Foam",
          "Sweet Grass"
        ],
        "pairing": "Yuzu Butter Shortbread",
        "tags": [
          "oat-friendly"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowCultivarUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/latte-cloud.svg"
      },
      {
        "id": "kinako-matcha-latte",
        "name": "Roasted Kinako Matcha Latte",
        "japanese": "きな粉抹茶ラテ",
        "category": "lattes",
        "cultivar": "okumidori",
        "price": 7.25,
        "badge": "Nutty & Soft",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Stone-ground Okumidori harmonized with fragrant Kyoto roasted soybean flour and a whisper of Okinawa kuromitsu.",
        "tastingNotes": [
          "Toasted Kinako",
          "Soft Caramel",
          "Warm Umami"
        ],
        "pairing": "Black Sesame & Hojicha Madeleine",
        "tags": [
          "oat-friendly"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowCultivarUpgrade": true,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/latte-kinako.svg"
      },
      {
        "id": "sakura-blossom-matcha",
        "name": "Sakura Milk Matcha",
        "japanese": "桜ミルク抹茶",
        "category": "seasonal",
        "cultivar": "saemidori",
        "price": 7.75,
        "badge": "Spring Seasonal",
        "badgeToken": "sakura",
        "servingNote": "Iced or Warm",
        "description": "House-steeped pickled cherry blossom leaf milk tinted delicate blush pink, topped with bright hand-whisked Saemidori.",
        "tastingNotes": [
          "Salted Sakura",
          "Almond Blossom",
          "Sweet Jade"
        ],
        "pairing": "Sakura Blossom Nerikiri",
        "tags": [
          "oat-friendly",
          "seasonal"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/seasonal-sakura.svg"
      },
      {
        "id": "yuzu-sparkling-matcha",
        "name": "Kochi Yuzu Tonic Matcha",
        "japanese": "柚子スパークリング抹茶",
        "category": "seasonal",
        "cultivar": "saemidori",
        "price": 7.5,
        "badge": "Limited Spring",
        "badgeToken": "yuzu",
        "servingNote": "Chilled Over Clear Ice",
        "description": "Cold-pressed aromatic Kochi yuzu juice and fine mineral bubbles floated beneath a luminous layer of Saemidori matcha.",
        "tastingNotes": [
          "Bright Yuzu Peel",
          "Crisp Effervescence",
          "Clean Tea"
        ],
        "pairing": "Yuzu Butter Shortbread",
        "tags": [
          "oat-friendly",
          "seasonal"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowHot": false,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/seasonal-yuzu.svg"
      },
      {
        "id": "white-peach-usucha",
        "name": "Okayama White Peach Matcha",
        "japanese": "白桃抹茶ラテ",
        "category": "seasonal",
        "cultivar": "samidori",
        "price": 7.75,
        "badge": "Spring Seasonal",
        "badgeToken": "sakura",
        "servingNote": "Iced Layered",
        "description": "Gently poached white peach purée folded into silky oat milk and finished with stone-milled Uji Samidori.",
        "tastingNotes": [
          "White Peach",
          "Floral Cream",
          "Soft Green Tea"
        ],
        "pairing": "Matcha Cloud Chiffon",
        "tags": [
          "oat-friendly",
          "seasonal"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/seasonal-peach.svg"
      },
      {
        "id": "velvet-hojicha-latte",
        "name": "Charcoal-Roasted Hojicha Latte",
        "japanese": "焙じ茶ラテ",
        "category": "hojicha",
        "cultivar": "none",
        "price": 6.5,
        "badge": "Low Caffeine",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "First-flush Kyoto bancha stems slow-roasted over binchotan charcoal and micro-milled into a comforting, toasty latte.",
        "tastingNotes": [
          "Roasted Hazelnut",
          "Warm Cacao",
          "Gentle Smoke"
        ],
        "pairing": "Black Sesame Madeleine",
        "tags": [
          "oat-friendly",
          "caffeine-light"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowCultivarUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/roasted-hojicha.svg"
      },
      {
        "id": "genmaicha-oat-mist",
        "name": "Toasted Genmaicha Oat Mist",
        "japanese": "玄米茶ミスト",
        "category": "hojicha",
        "cultivar": "none",
        "price": 6.25,
        "badge": "Afternoon Calm",
        "badgeToken": "hojicha",
        "servingNote": "Served Warm",
        "description": "Uji sencha infused with popped roasted mochi brown rice and softened with airy steamed oat milk foam.",
        "tastingNotes": [
          "Popped Brown Rice",
          "Warm Cereal",
          "Light Sencha"
        ],
        "pairing": "Yuzu Butter Shortbread",
        "tags": [
          "oat-friendly",
          "caffeine-light"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/roasted-genmaicha.svg"
      },
      {
        "id": "sakura-nerikiri",
        "name": "Sakura Blossom Nerikiri",
        "japanese": "桜練り切り・生菓子",
        "category": "wagashi",
        "cultivar": "none",
        "price": 5.5,
        "badge": "Handmade Daily",
        "badgeToken": "sakura",
        "servingNote": "Seasonal Namagashi",
        "description": "Sculpted white shiro-an bean paste and soft mochi tinted with natural cherry blossom, designed to melt before your first sip of usucha.",
        "tastingNotes": [
          "Silky White Bean",
          "Delicate Sakura",
          "Melt-in-Mouth"
        ],
        "pairing": "Usucha — Uji Samidori",
        "tags": [
          "oat-friendly",
          "caffeine-light",
          "seasonal"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/wagashi-sakura.svg"
      },
      {
        "id": "matcha-cloud-chiffon",
        "name": "Matcha Cloud Chiffon",
        "japanese": "抹茶シフォンケーキ",
        "category": "wagashi",
        "cultivar": "samidori",
        "price": 6.5,
        "badge": "House Pastry",
        "badgeToken": "matcha",
        "servingNote": "Chilled Slice",
        "description": "Feather-light Japanese chiffon sponge baked with Uji Samidori and served beside unsweetened Hokkaido-style whipped cream.",
        "tastingNotes": [
          "Airy Sponge",
          "Fresh Cream",
          "Subtle Matcha"
        ],
        "pairing": "Mizudashi — Clear Saemidori",
        "tags": [
          "caffeine-light"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/wagashi-chiffon.svg"
      },
      {
        "id": "yuzu-shortbread",
        "name": "Yuzu Butter Shortbread (2 pcs)",
        "japanese": "柚子ショートブレッド",
        "category": "wagashi",
        "cultivar": "none",
        "price": 4.5,
        "badge": "Tea Pairing",
        "badgeToken": "yuzu",
        "servingNote": "Baked Each Morning",
        "description": "Crumbly cultured-butter sablé cookies scented with candied Kochi yuzu zest and a pinch of flaky sea salt.",
        "tastingNotes": [
          "Bright Yuzu",
          "Cultured Butter",
          "Crisp Crumb"
        ],
        "pairing": "Usucha — Uji Samidori",
        "tags": [
          "caffeine-light"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/wagashi-yuzu.svg"
      },
      {
        "id": "black-sesame-madeleine",
        "name": "Black Sesame & Hojicha Madeleine",
        "japanese": "黒胡麻マドレーヌ",
        "category": "wagashi",
        "cultivar": "none",
        "price": 4.75,
        "badge": "Served Warm",
        "badgeToken": "hojicha",
        "servingNote": "Warmed to Order",
        "description": "Tender shell-shaped sponge steeped with roasted kurogoma paste and dipped lightly in a thin hojicha glaze.",
        "tastingNotes": [
          "Toasted Sesame",
          "Brown Butter",
          "Roasted Tea"
        ],
        "pairing": "Charcoal-Roasted Hojicha Latte",
        "tags": [
          "caffeine-light"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowCultivarUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/wagashi-madeleine.svg"
      }
    ]
  }
};
export default ASAGIRI_FALLBACK_DATA;
