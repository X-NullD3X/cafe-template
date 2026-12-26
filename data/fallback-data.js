/* Lazy ES module fallback mirror of ./cafe.json and ./menu.json */
export const CAFE_FALLBACK_DATA = {
  "cafe": {
    "brand": {
      "name": "House",
      "fullName": "House Cafe & Kitchen",
      "subtitle": "Cafe & Kitchen",
      "tagline": "Seasonal coffee, warm pastries, and unhurried neighborhood plates.",
      "announcement": "Seasonal Menu Live · Fresh house roasts, morning pastries & all-day kitchen plates",
      "heroEyebrow": "NEIGHBORHOOD CAFE & KITCHEN · OPEN DAILY",
      "heroHeadline": "Warm mornings, brewed fresh and served from scratch.",
      "heroDescription": "Small-batch seasonal espresso, single-origin pour-overs, laminated pastries baked every dawn, and simple all-day kitchen plates in a sunlit dining room.",
      "heroStats": [
        {
          "value": "93°C",
          "label": "Precision Brew Water"
        },
        {
          "value": "6:00 AM",
          "label": "Baked Fresh Daily"
        },
        {
          "value": "Small-Batch",
          "label": "Seasonal Roasts"
        }
      ],
      "featuredPour": {
        "label": "House Feature",
        "title": "Ethiopia Yirgacheffe",
        "notes": "Bergamot blossom, sweet peach & honeyed finish"
      }
    },
    "pillars": [
      {
        "id": "pillar-drinks",
        "title": "Espresso & Seasonal Drinks",
        "subtitle": "Coffee, Tea & Matcha",
        "description": "Dialed-in espresso, single-origin filter pours, ceremonial matcha, and house-made seasonal syrups crafted to order.",
        "image": "./assets/craft-drinks.svg",
        "imageAlt": "Layered iced oat latte and ceremonial matcha drink in fluted glasses on warm limestone",
        "actionLabel": "Browse Drinks",
        "targetPage": "./menu.html",
        "filterCategory": "coffee"
      },
      {
        "id": "pillar-kitchen",
        "title": "Bakery & All-Day Kitchen",
        "subtitle": "Pastries & Plates",
        "description": "Flaky butter croissants, cardamom morning buns, sourdough toasts, and warm grain bowls prepared fresh each morning.",
        "image": "./assets/craft-kitchen.svg",
        "imageAlt": "Sourdough avocado toast, lemon olive oil cake, and cardamom morning bun on ceramic plates",
        "actionLabel": "Explore Food Menu",
        "targetPage": "./menu.html",
        "filterCategory": "kitchen"
      },
      {
        "id": "pillar-space",
        "title": "The Dining Room",
        "subtitle": "Tables & Counter",
        "description": "Sunlit pale oak counters, quiet window tables, and an inviting neighborhood space designed for coffee dates and unhurried meals.",
        "image": "./assets/craft-dining-room.svg",
        "imageAlt": "Sunlit oak cafe counter with glass pour-over carafe, stoneware vase, and soft morning window light",
        "actionLabel": "Plan Your Visit",
        "targetPage": "./visit.html",
        "filterCategory": null
      }
    ],
    "origins": [
      {
        "id": "house-blend",
        "name": "House Espresso Blend",
        "sublabel": "Signature Espresso",
        "tagline": "Balanced & Velvet",
        "origin": "Colombia & Brazil Partner Farms",
        "harvest": "Year-Round · Medium Roast",
        "process": "Washed & Natural Blend",
        "recommendedPrep": "Espresso, Cappuccinos & Oat Lattes",
        "badgeToken": "hojicha",
        "summary": "Our everyday espresso backbone—roasted gently for syrupy body and natural milk-chocolate sweetness that shines equally bright in black espresso or steamed oat milk.",
        "notes": [
          "Milk Chocolate",
          "Toasted Hazelnut",
          "Brown Sugar",
          "Velvet Crema"
        ],
        "ratings": {
          "body": 4.6,
          "sweetness": 4.5,
          "aroma": 4.3,
          "acidity": 2.2
        }
      },
      {
        "id": "ethiopia-yirgacheffe",
        "name": "Ethiopia Yirgacheffe",
        "sublabel": "Single-Origin Filter",
        "tagline": "Floral & Tea-Like",
        "origin": "Gedeb, Yirgacheffe, Ethiopia",
        "harvest": "Seasonal Lot · Light Roast",
        "process": "Washed · Raised-Bed Dried",
        "recommendedPrep": "Hand Pour-Over & Cold Brew Tonic",
        "badgeToken": "yuzu",
        "summary": "A luminous, aromatic highland lot bursting with jasmine and white peach. Clean, crisp, and effortlessly refreshing both hot as a pour-over and chilled over citrus tonic.",
        "notes": [
          "Bergamot",
          "White Peach",
          "Jasmine Blossom",
          "Crisp Finish"
        ],
        "ratings": {
          "body": 3.2,
          "sweetness": 4.7,
          "aroma": 5,
          "acidity": 4.4
        }
      },
      {
        "id": "colombia-huila",
        "name": "Colombia Huila Reserve",
        "sublabel": "Single-Origin Espresso",
        "tagline": "Caramel & Stone Fruit",
        "origin": "San Agustín, Huila, Colombia",
        "harvest": "Spring Micro-Lot · Light-Medium Roast",
        "process": "Honey Processed",
        "recommendedPrep": "Single-Origin Espresso & Specialty Lattes",
        "badgeToken": "sakura",
        "summary": "Grown at 1,800 meters in volcanic Huila soil, this honey-processed micro-lot layers silky caramel sweetness with ripe plum and warm baking spice.",
        "notes": [
          "Salted Caramel",
          "Ripe Plum",
          "Sweet Almond",
          "Silky Body"
        ],
        "ratings": {
          "body": 4.3,
          "sweetness": 4.8,
          "aroma": 4.5,
          "acidity": 3.4
        }
      },
      {
        "id": "kyoto-matcha",
        "name": "Kyoto First-Harvest Tea",
        "sublabel": "Ceremonial Green Tea",
        "tagline": "Shade-Grown & Creamy",
        "origin": "Uji & Wazuka, Kyoto, Japan",
        "harvest": "May First Harvest · Stone-Milled",
        "process": "21-Day Shaded Tencha",
        "recommendedPrep": "Whisked Matcha & Botanical Lattes",
        "badgeToken": "matcha",
        "summary": "Our non-coffee house staple: vibrant stone-milled first-harvest green tea with soft sweet-cream umami and zero bitterness, whisked fresh to order.",
        "notes": [
          "Sweet Cream",
          "Soft Walnut",
          "Fresh Leaf",
          "Smooth Finish"
        ],
        "ratings": {
          "body": 4.4,
          "sweetness": 4.6,
          "aroma": 4.4,
          "acidity": 1.1
        }
      }
    ],
    "crafts": {
      "pourover": {
        "id": "pourover",
        "name": "Hand Pour-Over",
        "sublabel": "Filter · Clean & Aromatic",
        "subtitle": "Single-Origin · 1:16 Ratio",
        "image": "./assets/brew-pourover.svg",
        "imageAlt": "Overhead pour-over coffee preparation with fluted ceramic dripper, gooseneck kettle, and blooming coffee grounds",
        "timerSeconds": 30,
        "metrics": {
          "dose": "18 g",
          "water": "300 ml",
          "temperature": "93°C",
          "duration": "30s bloom"
        },
        "tip": "Wet the paper filter with hot water before adding grounds to remove any paper taste and pre-warm your carafe.",
        "steps": [
          {
            "number": "01",
            "title": "Rinse Filter & Weigh 18g Medium-Fine Grounds",
            "detail": "Pre-warm your ceramic dripper and glass server, discard rinse water, then level freshly ground coffee evenly in the bed."
          },
          {
            "number": "02",
            "title": "Bloom with 40ml Water for 30 Seconds",
            "detail": "Pour 93°C water in a gentle spiral to saturate all grounds. Let the coffee degas and dome for 30 seconds using the bloom timer."
          },
          {
            "number": "03",
            "title": "Slow Concentric Pours to 300ml",
            "detail": "Continue pouring steadily in two calm stages, keeping the water level consistent without disturbing the paper walls."
          },
          {
            "number": "04",
            "title": "Swirl & Serve Warm",
            "detail": "Allow drawdown to finish around 2:45, give the server a gentle swirl to blend layers, and pour into a pre-warmed cup."
          }
        ]
      },
      "espresso": {
        "id": "espresso",
        "name": "Signature Espresso",
        "sublabel": "9 Bar · Syrupy & Rich",
        "subtitle": "Double Shot · 1:2 Ratio",
        "image": "./assets/brew-espresso.svg",
        "imageAlt": "Overhead espresso preparation with glossy hazelnut crema demitasse, portafilter handle, and walnut tamper",
        "timerSeconds": 28,
        "metrics": {
          "dose": "18 g",
          "water": "36 g yield",
          "temperature": "93°C",
          "duration": "28 sec"
        },
        "tip": "Stir your espresso gently with a small spoon before sipping so the aromatic top crema blends smoothly with the sweet heart beneath.",
        "steps": [
          {
            "number": "01",
            "title": "Dose 18g Freshly Ground Espresso",
            "detail": "Grind fine right before extraction and distribute evenly in a warm, dry 58mm portafilter basket."
          },
          {
            "number": "02",
            "title": "Level Tamp with Firm, Even Pressure",
            "detail": "Compress straight down so water flows uniformly through the coffee puck without channeling."
          },
          {
            "number": "03",
            "title": "Extract 36g in 26–30 Seconds",
            "detail": "Lock in and start the 28-second pull timer. Look for warm honey-like streams developing a glossy hazelnut crema."
          },
          {
            "number": "04",
            "title": "Enjoy Neat or Pair with Steamed Milk",
            "detail": "Serve immediately in a warm demitasse, or fold into silky micro-foamed milk heated to 60°C for lattes and cappuccinos."
          }
        ]
      }
    },
    "location": {
      "timezone": "Asia/Manila",
      "timezoneLabel": "PHT",
      "cityLabel": "Cagayan de Oro",
      "addressLine1": "Corrales Avenue, Downtown",
      "addressLine2": "Cagayan de Oro City, 9000 Misamis Oriental, PH",
      "phone": "+63 (88) 555-0192",
      "email": "hello@housecafe.example",
      "etiquette": "Walk-ins are always welcome for coffee and pastries. Reserve a sunlit window table ahead for weekend brunch or groups up to six.",
      "hours": [
        {
          "days": "Monday – Friday",
          "open": "07:00",
          "close": "18:00",
          "display": "7:00 AM – 6:00 PM"
        },
        {
          "days": "Saturday – Sunday",
          "open": "08:00",
          "close": "19:00",
          "display": "8:00 AM – 7:00 PM"
        }
      ],
      "originCredit": "Direct-trade seasonal coffee, artisanal tea, and locally sourced bakery & kitchen ingredients."
    },
    "assets": {
      "hero": "./assets/hero-cafe-table.svg",
      "drinks": "./assets/craft-drinks.svg",
      "kitchen": "./assets/craft-kitchen.svg",
      "diningRoom": "./assets/craft-dining-room.svg",
      "brewPourover": "./assets/brew-pourover.svg",
      "brewEspresso": "./assets/brew-espresso.svg",
      "interior": "./assets/cafe-interior.svg"
    }
  },
  "menu": {
    "categories": [
      {
        "id": "all",
        "label": "All Offerings"
      },
      {
        "id": "coffee",
        "label": "Coffee & Espresso"
      },
      {
        "id": "tea",
        "label": "Tea & Matcha"
      },
      {
        "id": "seasonal",
        "label": "Seasonal Specials"
      },
      {
        "id": "bakery",
        "label": "Bakery & Pastries"
      },
      {
        "id": "kitchen",
        "label": "All-Day Kitchen"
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
          "id": "light-syrup",
          "label": "Light Vanilla Syrup (25%)",
          "priceDelta": 0
        },
        {
          "id": "raw-honey",
          "label": "Local Wildflower Honey",
          "priceDelta": 0.5
        }
      ],
      "originUpgrades": [
        {
          "id": "house-blend",
          "label": "House Espresso Blend",
          "priceDelta": 0
        },
        {
          "id": "single-origin-reserve",
          "label": "Single-Origin Reserve",
          "priceDelta": 1.5
        }
      ]
    },
    "items": [
      {
        "id": "house-pourover",
        "name": "Single-Origin Pour-Over",
        "subtitle": "Hand-Brewed Filter",
        "category": "coffee",
        "origin": "ethiopia-yirgacheffe",
        "price": 5.5,
        "badge": "Single Origin",
        "badgeToken": "yuzu",
        "servingNote": "Hot or Flash-Chilled",
        "description": "Brewed to order with washed Ethiopian Yirgacheffe beans for bright bergamot aroma and a clean, honeyed finish.",
        "tastingNotes": [
          "Bergamot",
          "White Peach",
          "Floral Tea"
        ],
        "pairing": "Lemon Olive Oil Cake",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/coffee-pourover.svg"
      },
      {
        "id": "signature-oat-latte",
        "name": "House Signature Oat Latte",
        "subtitle": "Double Espresso & Oat",
        "category": "coffee",
        "origin": "house-blend",
        "price": 5.75,
        "badge": "House Favorite",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Velvety double shot of our House Espresso Blend poured over silky steamed house oat milk.",
        "tastingNotes": [
          "Milk Chocolate",
          "Toasted Hazelnut",
          "Creamy Oat"
        ],
        "pairing": "Butter Croissant",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/coffee-oat-latte.svg"
      },
      {
        "id": "velvet-cappuccino",
        "name": "Classic Cappuccino",
        "subtitle": "6oz Double Espresso",
        "category": "coffee",
        "origin": "house-blend",
        "price": 5,
        "badge": "Barista Classic",
        "badgeToken": "hojicha",
        "servingNote": "Served Hot Only",
        "description": "Balanced double ristretto topped with thick, glossy micro-foam in a pre-warmed ceramic cup.",
        "tastingNotes": [
          "Rich Crema",
          "Brown Sugar",
          "Silky Foam"
        ],
        "pairing": "Cardamom Morning Bun",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": false,
        "allowOriginUpgrade": true,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/coffee-cappuccino.svg"
      },
      {
        "id": "cold-brew-tonic",
        "name": "Citrus Espresso Tonic",
        "subtitle": "Chilled Sparkling Coffee",
        "category": "coffee",
        "origin": "ethiopia-yirgacheffe",
        "price": 6.25,
        "badge": "Crisp & Bright",
        "badgeToken": "yuzu",
        "servingNote": "Served Over Ice",
        "description": "Bright single-origin espresso floated over botanical tonic water and fresh expressed orange peel.",
        "tastingNotes": [
          "Citrus Zest",
          "Sparkling Crisp",
          "Light Floral"
        ],
        "pairing": "Lemon Olive Oil Cake",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowHot": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/coffee-coldbrew.svg"
      },
      {
        "id": "ceremonial-matcha-latte",
        "name": "Ceremonial Matcha Latte",
        "subtitle": "First-Harvest Uji Green Tea",
        "category": "tea",
        "origin": "kyoto-matcha",
        "price": 6.25,
        "badge": "Most Loved",
        "badgeToken": "matcha",
        "servingNote": "Hot or Iced",
        "description": "Stone-milled Kyoto green tea hand-whisked to order and folded gently into your choice of milk.",
        "tastingNotes": [
          "Sweet Cream",
          "Soft Walnut",
          "Smooth Umami"
        ],
        "pairing": "Butter Croissant",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/tea-matcha.svg"
      },
      {
        "id": "roasted-hojicha-latte",
        "name": "Roasted Hojicha Latte",
        "subtitle": "Low-Caffeine Roasted Tea",
        "category": "tea",
        "origin": "kyoto-matcha",
        "price": 5.75,
        "badge": "Afternoon Calm",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Slow-roasted green tea leaves whisked into a comforting, nutty latte with warm cacao notes.",
        "tastingNotes": [
          "Roasted Nut",
          "Warm Cacao",
          "Gentle Finish"
        ],
        "pairing": "Cardamom Morning Bun",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/tea-hojicha.svg"
      },
      {
        "id": "chamomile-honey-tea",
        "name": "Chamomile & Wildflower Infusion",
        "subtitle": "Whole-Blossom Herbal Tea",
        "category": "tea",
        "origin": "none",
        "price": 4.75,
        "badge": "Caffeine-Free",
        "badgeToken": "yuzu",
        "servingNote": "Hot or Iced",
        "description": "Fragrant whole chamomile blossoms steeped gently with lemon verbena and a touch of meadow honey.",
        "tastingNotes": [
          "Apple Blossom",
          "Lemon Verbena",
          "Zero Caffeine"
        ],
        "pairing": "Lemon Olive Oil Cake",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/tea-chamomile.svg"
      },
      {
        "id": "brown-sugar-cardamom",
        "name": "Brown Sugar Cardamom Latte",
        "subtitle": "House Spiced Espresso",
        "category": "seasonal",
        "origin": "colombia-huila",
        "price": 6.5,
        "badge": "Seasonal Feature",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Freshly cracked green cardamom simmered with dark muscovado sugar, paired with our Colombia Huila espresso.",
        "tastingNotes": [
          "Warm Cardamom",
          "Caramelized Sugar",
          "Velvet Espresso"
        ],
        "pairing": "Cardamom Morning Bun",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/seasonal-cardamom.svg"
      },
      {
        "id": "honey-lavender-latte",
        "name": "Iced Honey Lavender Latte",
        "subtitle": "Botanical Espresso",
        "category": "seasonal",
        "origin": "colombia-huila",
        "price": 6.5,
        "badge": "Spring Special",
        "badgeToken": "sakura",
        "servingNote": "Served Over Ice",
        "description": "Subtle culinary lavender infused into raw wildflower honey, layered with chilled milk and double espresso.",
        "tastingNotes": [
          "Soft Lavender",
          "Wildflower Honey",
          "Silky Espresso"
        ],
        "pairing": "Butter Croissant",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/seasonal-lavender.svg"
      },
      {
        "id": "strawberry-cream-matcha",
        "name": "Strawberry Cream Matcha",
        "subtitle": "Layered Fruit & Green Tea",
        "category": "seasonal",
        "origin": "kyoto-matcha",
        "price": 6.75,
        "badge": "Limited Release",
        "badgeToken": "sakura",
        "servingNote": "Served Over Ice",
        "description": "House-macerated ripe strawberries folded under cold oat milk and topped with hand-whisked ceremonial matcha.",
        "tastingNotes": [
          "Fresh Strawberry",
          "Creamy Oat",
          "Bright Matcha"
        ],
        "pairing": "Lemon Olive Oil Cake",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/seasonal-berry.svg"
      },
      {
        "id": "butter-croissant",
        "name": "Cultured Butter Croissant",
        "subtitle": "3-Day Laminated Pastry",
        "category": "bakery",
        "origin": "none",
        "price": 4.75,
        "badge": "Baked at Dawn",
        "badgeToken": "yuzu",
        "servingNote": "Served Warm",
        "description": "Crisp honeycomb layers made with cultured Normandy-style butter, baked golden every morning.",
        "tastingNotes": [
          "Flaky Crust",
          "Cultured Butter",
          "Airy Crumb"
        ],
        "pairing": "House Signature Oat Latte",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/bakery-croissant.svg"
      },
      {
        "id": "cardamom-morning-bun",
        "name": "Cardamom Morning Bun",
        "subtitle": "Spiced Brioche Knot",
        "category": "bakery",
        "origin": "none",
        "price": 5.25,
        "badge": "House Bakery",
        "badgeToken": "hojicha",
        "servingNote": "Baked Fresh Daily",
        "description": "Tender twisted brioche brushed with brown butter, freshly ground green cardamom, and pearl sugar.",
        "tastingNotes": [
          "Cracked Cardamom",
          "Brown Butter",
          "Soft Brioche"
        ],
        "pairing": "Classic Cappuccino",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/bakery-cardamom.svg"
      },
      {
        "id": "lemon-olive-oil-cake",
        "name": "Lemon Olive Oil Cake",
        "subtitle": "Citrus Tea Cake Slice",
        "category": "bakery",
        "origin": "none",
        "price": 5.5,
        "badge": "Pastry Favorite",
        "badgeToken": "yuzu",
        "servingNote": "Room Temperature",
        "description": "Moist, fragrant citrus sponge baked with cold-pressed olive oil, Meyer lemon zest, and a light glaze.",
        "tastingNotes": [
          "Meyer Lemon",
          "Fruity Olive Oil",
          "Tender Crumb"
        ],
        "pairing": "Single-Origin Pour-Over",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/bakery-lemon-cake.svg"
      },
      {
        "id": "avocado-sourdough-toast",
        "name": "Avocado & Herb Sourdough Toast",
        "subtitle": "All-Day Kitchen Plate",
        "category": "kitchen",
        "origin": "none",
        "price": 11.5,
        "badge": "Kitchen Staple",
        "badgeToken": "matcha",
        "servingNote": "Served Until 3 PM",
        "description": "Thick-cut country sourdough topped with smashed avocado, toasted sesame dukkah, flaky sea salt, and fresh lemon.",
        "tastingNotes": [
          "Crisp Sourdough",
          "Toasted Dukkah",
          "Bright Lemon"
        ],
        "pairing": "Citrus Espresso Tonic",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/kitchen-avocado.svg"
      },
      {
        "id": "scrambled-egg-brioche",
        "name": "Soft-Scrambled Egg Brioche",
        "subtitle": "Warm Breakfast Sandwich",
        "category": "kitchen",
        "origin": "none",
        "price": 10.75,
        "badge": "Morning Favorite",
        "badgeToken": "yuzu",
        "servingNote": "Served Warm",
        "description": "Pasture-raised folded eggs, aged white cheddar, chives, and caramelized onion jam on toasted house brioche.",
        "tastingNotes": [
          "Custardy Egg",
          "Aged Cheddar",
          "Sweet Onion Jam"
        ],
        "pairing": "House Signature Oat Latte",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/kitchen-brioche.svg"
      },
      {
        "id": "warm-grain-herb-bowl",
        "name": "Warm Farro & Roasted Harvest Bowl",
        "subtitle": "All-Day Lunch Plate",
        "category": "kitchen",
        "origin": "none",
        "price": 13.5,
        "badge": "Wholesome Plate",
        "badgeToken": "matcha",
        "servingNote": "Served Until 4 PM",
        "description": "Nutty heirloom farro with maple-roasted squash, baby greens, whipped tahini dressing, and toasted pumpkin seeds.",
        "tastingNotes": [
          "Roasted Squash",
          "Creamy Tahini",
          "Fresh Herbs"
        ],
        "pairing": "Chamomile & Wildflower Infusion",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/kitchen-grain-bowl.svg"
      }
    ]
  }
};
export default CAFE_FALLBACK_DATA;
