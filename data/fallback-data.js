/* Lazy ES module fallback mirror of ./cafe.json and ./menu.json */
export const CAFE_FALLBACK_DATA = {
  "cafe": {
    "brand": {
      "name": "House",
      "fullName": "House Cafe & Kitchen",
      "subtitle": "Cagayan de Oro",
      "tagline": "Mindanao specialty coffee, warm Filipino merienda, and all-day cafe plates.",
      "announcement": "Fresh Mindanao Harvest · Bukidnon Highland & Mt. Apo Arabica pouring daily in CDO",
      "heroEyebrow": "CAGAYAN DE ORO, PH · SPECIALTY CAFE & KITCHEN",
      "heroHeadline": "Warm mornings, brewed from Philippine highlands and served fresh.",
      "heroDescription": "Small-batch Bukidnon and Mt. Apo Arabica espresso, creamy Spanish lattes, Davao tablea tsokolate, warm ensaymada, and all-day Filipino cafe plates.",
      "heroStats": [
        {
          "value": "93°C",
          "label": "Precision Brew Water"
        },
        {
          "value": "Mindanao",
          "label": "Highland Arabica"
        },
        {
          "value": "6:00 AM",
          "label": "Baked Fresh Daily"
        }
      ],
      "featuredPour": {
        "label": "Now Pouring",
        "title": "Bukidnon Highland",
        "notes": "Sweet caramel, roasted cacao & bright citrus"
      }
    },
    "pillars": [
      {
        "id": "pillar-drinks",
        "title": "PH Specialty Coffee & Drinks",
        "subtitle": "Espresso, Spanish Latte & Tablea",
        "description": "Creamy Spanish lattes, sea salt espresso, calamansi tonics, and heirloom Davao tablea tsokolate crafted to order.",
        "image": "./assets/craft-drinks.svg",
        "imageAlt": "Layered iced specialty latte and matcha drink in fluted glasses on warm limestone",
        "actionLabel": "Browse Drinks",
        "targetPage": "./menu.html",
        "filterCategory": "coffee"
      },
      {
        "id": "pillar-kitchen",
        "title": "Bakery & All-Day Silog Plates",
        "subtitle": "Merienda & Kitchen",
        "description": "Soft ensaymada, warm ube cheese pandesal, burnt Basque cheesecake, and hearty all-day Filipino rice bowls.",
        "image": "./assets/craft-kitchen.svg",
        "imageAlt": "Artisan cafe pastries, sourdough toast, and baked cake slices on ceramic plates",
        "actionLabel": "Explore Food Menu",
        "targetPage": "./menu.html",
        "filterCategory": "kitchen"
      },
      {
        "id": "pillar-space",
        "title": "The Dining Room",
        "subtitle": "Corrales Ave · CDO",
        "description": "Sunlit pale wood counters, relaxed tables for tambay or study, and warm Kagay-anon hospitality all day.",
        "image": "./assets/craft-dining-room.svg",
        "imageAlt": "Sunlit oak cafe counter with glass pour-over carafe, stoneware vase, and soft morning light",
        "actionLabel": "Plan Your Visit",
        "targetPage": "./visit.html",
        "filterCategory": null
      }
    ],
    "origins": [
      {
        "id": "bukidnon-highland",
        "name": "Bukidnon Highland",
        "sublabel": "Northern Mindanao Arabica",
        "tagline": "Caramel & Citrus",
        "origin": "Mt. Kitanglad & Malaybalay, Bukidnon",
        "harvest": "Seasonal Highland Harvest · Medium Roast",
        "process": "Washed · Sun-Dried",
        "recommendedPrep": "House Espresso, Spanish Latte & Sea Salt Latte",
        "badgeToken": "hojicha",
        "summary": "Grown right up in the cool highlands neighboring Cagayan de Oro. Smooth dark caramel sweetness, roasted hazelnut, and a gentle calamansi brightness that anchors our house espresso.",
        "notes": [
          "Dark Caramel",
          "Roasted Nut",
          "Calamansi Zest",
          "Smooth Body"
        ],
        "ratings": {
          "body": 4.6,
          "sweetness": 4.7,
          "aroma": 4.5,
          "acidity": 2.9
        }
      },
      {
        "id": "mt-apo-arabica",
        "name": "Mt. Apo Single Origin",
        "sublabel": "Davao del Sur Arabica",
        "tagline": "Sweet & Fruity",
        "origin": "Bansalan & Kapatagan, Mt. Apo",
        "harvest": "Micro-Lot Harvest · Light-Medium Roast",
        "process": "Honey & Natural Process",
        "recommendedPrep": "Hand Pour-Over & Calamansi Espresso Tonic",
        "badgeToken": "yuzu",
        "summary": "Cultivated on the volcanic slopes of the Philippines’ highest peak. Vibrant tropical stone-fruit aroma with muscovado sweetness and a syrupy, clean finish.",
        "notes": [
          "Ripe Mango",
          "Muscovado",
          "Dark Chocolate",
          "Bright Finish"
        ],
        "ratings": {
          "body": 4.1,
          "sweetness": 4.8,
          "aroma": 4.9,
          "acidity": 4
        }
      },
      {
        "id": "sagada-bourbon",
        "name": "Sagada Highland",
        "sublabel": "Cordillera Arabica",
        "tagline": "Crisp & Nutty",
        "origin": "Sagada, Mountain Province, Luzon",
        "harvest": "Dry Season Lot · Medium Roast",
        "process": "Washed",
        "recommendedPrep": "Pour-Over & Iced Americano",
        "badgeToken": "matcha",
        "summary": "A beloved Philippine highland classic grown among cool pine-scented terraces. Crisp, clean, and balanced with toasted almond and subtle floral tea notes.",
        "notes": [
          "Toasted Almond",
          "Citrus Blossom",
          "Sweet Cocoa",
          "Clean Finish"
        ],
        "ratings": {
          "body": 3.8,
          "sweetness": 4.3,
          "aroma": 4.4,
          "acidity": 3.5
        }
      },
      {
        "id": "davao-tablea",
        "name": "Davao Heirloom Tablea",
        "sublabel": "Single-Origin Cacao",
        "tagline": "Rich & Velvety",
        "origin": "Calinan, Davao City, Mindanao",
        "harvest": "Fermented & Sun-Dried Cacao",
        "process": "Roasted & Stone-Ground",
        "recommendedPrep": "Traditional Tsokolate & Iced Tablea",
        "badgeToken": "sakura",
        "summary": "Single-estate Mindanao cacao nibs slowly roasted and stone-ground into pure unsweetened tablea discs—whisked warm for deep, bittersweet chocolate richness.",
        "notes": [
          "Pure Cacao",
          "Warm Spice",
          "Toasted Nut",
          "Velvet Body"
        ],
        "ratings": {
          "body": 5,
          "sweetness": 4.2,
          "aroma": 4.8,
          "acidity": 1.6
        }
      }
    ],
    "crafts": {
      "pourover": {
        "id": "pourover",
        "name": "Highland Pour-Over",
        "sublabel": "Filter · Mt. Apo & Sagada",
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
        "tip": "Wet the paper filter with hot water before adding Mt. Apo or Sagada grounds to pre-warm your carafe and keep flavors crisp.",
        "steps": [
          {
            "number": "01",
            "title": "Rinse Filter & Weigh 18g Medium-Fine Grounds",
            "detail": "Pre-warm your ceramic dripper and server, discard rinse water, then level freshly ground Philippine highland Arabica in the bed."
          },
          {
            "number": "02",
            "title": "Bloom with 40ml Water for 30 Seconds",
            "detail": "Pour 93°C water in a gentle spiral to saturate all grounds. Let the coffee dome and release fresh aromatics for 30 seconds."
          },
          {
            "number": "03",
            "title": "Slow Concentric Pours to 300ml",
            "detail": "Pour steadily in two calm stages, keeping the water level even without washing grounds down the paper sides."
          },
          {
            "number": "04",
            "title": "Swirl & Serve Warm or Over Ice",
            "detail": "Finish drawdown around 2:45, swirl the server gently, and serve warm—or brew over 120g clear ice for a bright PH afternoon refresher."
          }
        ]
      },
      "espresso": {
        "id": "espresso",
        "name": "Mindanao Espresso",
        "sublabel": "9 Bar · Bukidnon Blend",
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
        "tip": "Our Bukidnon Highland double shot pairs naturally with sweetened condensed milk for Spanish Latte or salted cream cap for Sea Salt Latte.",
        "steps": [
          {
            "number": "01",
            "title": "Dose 18g Freshly Ground Bukidnon Arabica",
            "detail": "Grind fine right before extraction and distribute evenly in a warm, dry 58mm portafilter basket."
          },
          {
            "number": "02",
            "title": "Level Tamp with Firm, Even Pressure",
            "detail": "Tamp straight down so 9-bar water extracts smoothly across the entire espresso puck."
          },
          {
            "number": "03",
            "title": "Extract 36g in 26–30 Seconds",
            "detail": "Start the 28-second pull timer and watch for syrupy caramel-brown streams developing a thick crema."
          },
          {
            "number": "04",
            "title": "Serve Neat or Layer for Spanish & Sea Salt Lattes",
            "detail": "Enjoy immediately as a double shot, or layer over chilled milk, condensed milk, or sea salt micro-foam."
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
      "etiquette": "Walk-ins are always welcome for kape and merienda. Reserve a table ahead for weekend brunch, catch-ups, or groups up to six.",
      "hours": [
        {
          "days": "Monday – Friday",
          "open": "07:00",
          "close": "21:00",
          "display": "7:00 AM – 9:00 PM"
        },
        {
          "days": "Saturday – Sunday",
          "open": "08:00",
          "close": "22:00",
          "display": "8:00 AM – 10:00 PM"
        }
      ],
      "originCredit": "Direct-trade Bukidnon, Mt. Apo, and Sagada Arabica coffee, Davao tablea cacao, and fresh daily merienda."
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
        "id": "non-coffee",
        "label": "Non-Coffee & Tablea"
      },
      {
        "id": "seasonal",
        "label": "PH Specials"
      },
      {
        "id": "bakery",
        "label": "Bakery & Merienda"
      },
      {
        "id": "kitchen",
        "label": "All-Day Silog & Plates"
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
          "id": "fresh",
          "label": "Fresh Milk",
          "priceDelta": 0
        },
        {
          "id": "oat",
          "label": "Oat Milk",
          "priceDelta": 30
        },
        {
          "id": "soy",
          "label": "Soy Milk",
          "priceDelta": 20
        }
      ],
      "sweetness": [
        {
          "id": "less-sweet",
          "label": "Less Sweet (25%)",
          "priceDelta": 0
        },
        {
          "id": "regular",
          "label": "Regular (50%)",
          "priceDelta": 0
        },
        {
          "id": "muscovado",
          "label": "Negros Muscovado",
          "priceDelta": 15
        }
      ],
      "originUpgrades": [
        {
          "id": "bukidnon-highland",
          "label": "Bukidnon Highland",
          "priceDelta": 0
        },
        {
          "id": "mt-apo-arabica",
          "label": "Mt. Apo Single Origin",
          "priceDelta": 35
        }
      ]
    },
    "items": [
      {
        "id": "spanish-latte",
        "name": "Spanish Latte",
        "subtitle": "Espresso & Sweetened Milk",
        "category": "coffee",
        "origin": "bukidnon-highland",
        "price": 165,
        "badge": "PH Bestseller",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Our signature Bukidnon Highland double espresso layered over creamy milk and a rich touch of condensed milk.",
        "tastingNotes": [
          "Creamy Sweet",
          "Caramel Espresso",
          "Smooth Finish"
        ],
        "pairing": "Ensaymada Brioche",
        "tags": [
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-spanish-latte.svg"
      },
      {
        "id": "sea-salt-latte",
        "name": "Sea Salt Cream Latte",
        "subtitle": "Salted Foam & Espresso",
        "category": "coffee",
        "origin": "bukidnon-highland",
        "price": 175,
        "badge": "House Favorite",
        "badgeToken": "hojicha",
        "servingNote": "Served Over Ice",
        "description": "Double shot of Bukidnon espresso over chilled milk, crowned with a pillowy cap of lightly salted cream foam.",
        "tastingNotes": [
          "Sweet-Salty Foam",
          "Velvet Espresso",
          "Silky Body"
        ],
        "pairing": "Burnt Basque Cheesecake",
        "tags": [
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-seasalt-latte.svg"
      },
      {
        "id": "highland-pourover",
        "name": "Philippine Highland Pour-Over",
        "subtitle": "Mt. Apo or Sagada Filter",
        "category": "coffee",
        "origin": "mt-apo-arabica",
        "price": 150,
        "badge": "Single Origin",
        "badgeToken": "yuzu",
        "servingNote": "Hot or Flash-Iced",
        "description": "Hand-brewed single-origin Mt. Apo Arabica with fragrant ripe mango notes, brown sugar sweetness, and crisp clarity.",
        "tastingNotes": [
          "Ripe Mango",
          "Muscovado",
          "Clean Finish"
        ],
        "pairing": "Ensaymada Brioche",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/ph-barako-pourover.svg"
      },
      {
        "id": "iced-americano",
        "name": "Sagada Iced Americano",
        "subtitle": "Crisp Highland Double Shot",
        "category": "coffee",
        "origin": "sagada-bourbon",
        "price": 135,
        "badge": "Daily Staple",
        "badgeToken": "matcha",
        "servingNote": "Hot or Iced",
        "description": "Clean, refreshing double shot pulled from Sagada Mountain Province Arabica over filtered water and clear ice.",
        "tastingNotes": [
          "Toasted Almond",
          "Bright Citrus",
          "Crisp Coffee"
        ],
        "pairing": "Ube Cheese Pandesal (2 pcs)",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": false,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-americano.svg"
      },
      {
        "id": "ube-cream-latte",
        "name": "Ube Cream Latte",
        "subtitle": "Halaya Milk · Caffeine-Free",
        "category": "non-coffee",
        "origin": "none",
        "price": 175,
        "badge": "Pinoy Classic",
        "badgeToken": "sakura",
        "servingNote": "Served Over Ice",
        "description": "House-made purple yam halaya folded into silky chilled milk and finished with light ube cream—naturally caffeine-free.",
        "tastingNotes": [
          "Creamy Ube",
          "Vanilla Cream",
          "Zero Caffeine"
        ],
        "pairing": "Ube Cheese Pandesal (2 pcs)",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowHot": false,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-ube-latte.svg"
      },
      {
        "id": "davao-tablea-tsokolate",
        "name": "Davao Tablea Tsokolate",
        "subtitle": "Stone-Ground Mindanao Cacao",
        "category": "non-coffee",
        "origin": "davao-tablea",
        "price": 160,
        "badge": "Mindanao Cacao",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Heirloom Davao tablea slowly whisked with milk and raw muscovado sugar for rich, comforting Filipino hot chocolate.",
        "tastingNotes": [
          "Dark Cacao",
          "Warm Muscovado",
          "Velvet Thick"
        ],
        "pairing": "Ensaymada Brioche",
        "tags": [
          "dairy-free",
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "hot",
        "image": "./assets/thumbs/ph-tablea-tsokolate.svg"
      },
      {
        "id": "ceremonial-matcha-latte",
        "name": "Ceremonial Matcha Latte",
        "subtitle": "Hand-Whisked Green Tea",
        "category": "non-coffee",
        "origin": "none",
        "price": 180,
        "badge": "Cafe Favorite",
        "badgeToken": "matcha",
        "servingNote": "Hot or Iced",
        "description": "Vibrant stone-milled green tea whisked to order and poured gently over your choice of fresh, oat, or soy milk.",
        "tastingNotes": [
          "Sweet Cream",
          "Smooth Tea",
          "Zero Bitterness"
        ],
        "pairing": "Burnt Basque Cheesecake",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": false,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-matcha-latte.svg"
      },
      {
        "id": "calamansi-espresso-tonic",
        "name": "Calamansi Espresso Tonic",
        "subtitle": "Fresh Citrus & Sparkling Espresso",
        "category": "seasonal",
        "origin": "mt-apo-arabica",
        "price": 170,
        "badge": "PH Special",
        "badgeToken": "yuzu",
        "servingNote": "Served Over Ice",
        "description": "Freshly squeezed Philippine calamansi and crisp tonic bubbles topped with a bright shot of Mt. Apo single-origin espresso.",
        "tastingNotes": [
          "Zesty Calamansi",
          "Sparkling Crisp",
          "Fruity Espresso"
        ],
        "pairing": "Kesong Puti & Herb Sourdough Toast",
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
        "image": "./assets/thumbs/ph-calamansi-tonic.svg"
      },
      {
        "id": "muscovado-oat-latte",
        "name": "Negros Muscovado Oat Latte",
        "subtitle": "Unrefined Cane & Espresso",
        "category": "seasonal",
        "origin": "bukidnon-highland",
        "price": 175,
        "badge": "Local Harvest",
        "badgeToken": "hojicha",
        "servingNote": "Hot or Iced",
        "description": "Aromatic Negros Occidental muscovado syrup swirled with velvety oat milk and our Bukidnon Highland double espresso.",
        "tastingNotes": [
          "Rich Muscovado",
          "Toasted Oat",
          "Warm Molasses"
        ],
        "pairing": "Ensaymada Brioche",
        "tags": [
          "dairy-free",
          "vegetarian"
        ],
        "customizable": true,
        "hasMilk": true,
        "allowIced": true,
        "allowOriginUpgrade": true,
        "defaultTemp": "iced",
        "image": "./assets/thumbs/ph-muscovado-latte.svg"
      },
      {
        "id": "buko-pandan-matcha",
        "name": "Buko Pandan Matcha",
        "subtitle": "Pandan Cream & Green Tea",
        "category": "seasonal",
        "origin": "none",
        "price": 185,
        "badge": "Limited Release",
        "badgeToken": "matcha",
        "servingNote": "Served Over Ice",
        "description": "Fragrant pandan-infused coconut cream milk layered beneath bright hand-whisked matcha for a nostalgic Filipino twist.",
        "tastingNotes": [
          "Sweet Pandan",
          "Creamy Coconut",
          "Earthy Matcha"
        ],
        "pairing": "Ube Cheese Pandesal (2 pcs)",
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
        "image": "./assets/thumbs/ph-buko-pandan-matcha.svg"
      },
      {
        "id": "ensaymada-brioche",
        "name": "Ensaymada Brioche",
        "subtitle": "Soft Butter & Grated Queso",
        "category": "bakery",
        "origin": "none",
        "price": 120,
        "badge": "Baked Daily",
        "badgeToken": "yuzu",
        "servingNote": "Warmed to Order",
        "description": "Pillowy Filipino brioche spiral brushed with whipped butter, light sugar, and generous aged Edam cheese curls.",
        "tastingNotes": [
          "Whipped Butter",
          "Salty Queso",
          "Cloud-Soft Crumb"
        ],
        "pairing": "Davao Tablea Tsokolate",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-ensaymada.svg"
      },
      {
        "id": "ube-cheese-pandesal",
        "name": "Ube Cheese Pandesal (2 pcs)",
        "subtitle": "Warm Purple Yam Rolls",
        "category": "bakery",
        "origin": "none",
        "price": 115,
        "badge": "Merienda Favorite",
        "badgeToken": "sakura",
        "servingNote": "Served Warm",
        "description": "Fluffy ube-infused Filipino bread rolls filled with creamy cheese and dusted with crisp golden breadcrumbs.",
        "tastingNotes": [
          "Warm Ube",
          "Melted Cheese",
          "Soft Pandesal"
        ],
        "pairing": "Spanish Latte",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-ube-pandesal.svg"
      },
      {
        "id": "burnt-basque-cheesecake",
        "name": "Burnt Basque Cheesecake",
        "subtitle": "Caramelized Custard Slice",
        "category": "bakery",
        "origin": "none",
        "price": 195,
        "badge": "Pastry Pick",
        "badgeToken": "hojicha",
        "servingNote": "Chilled Slice",
        "description": "Deeply caramelized top with a soft, creamy vanilla-bean center—balanced to pair cleanly with black coffee or matcha.",
        "tastingNotes": [
          "Caramelized Crust",
          "Silky Cream",
          "Light Sweetness"
        ],
        "pairing": "Sea Salt Cream Latte",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-basque-cheesecake.svg"
      },
      {
        "id": "longganisa-silog",
        "name": "Longganisa & Garlic Rice Bowl",
        "subtitle": "All-Day Filipino Silog",
        "category": "kitchen",
        "origin": "none",
        "price": 245,
        "badge": "All-Day Silog",
        "badgeToken": "yuzu",
        "servingNote": "Served All Day",
        "description": "Savory garlicky Filipino longganisa over fragrant toasted sinangag rice, topped with a crispy-edged sunny egg and spiced vinegar.",
        "tastingNotes": [
          "Savory Garlic",
          "Toasted Sinangag",
          "Runny Yolk"
        ],
        "pairing": "Sagada Iced Americano",
        "tags": [
          "dairy-free",
          "caffeine-free"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-longganisa-silog.svg"
      },
      {
        "id": "beef-tapa-silog",
        "name": "House Beef Tapa Bowl",
        "subtitle": "Cured Beef, Sinangag & Atchara",
        "category": "kitchen",
        "origin": "none",
        "price": 265,
        "badge": "Kitchen Bestseller",
        "badgeToken": "hojicha",
        "servingNote": "Served All Day",
        "description": "Tender calamansi-soy marinated beef tapa seared to order over garlic fried rice with sunny egg and crisp papaya atchara.",
        "tastingNotes": [
          "Savory-Sweet Beef",
          "Garlic Rice",
          "Tangy Atchara"
        ],
        "pairing": "Calamansi Espresso Tonic",
        "tags": [
          "dairy-free",
          "caffeine-free"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-tapa-silog.svg"
      },
      {
        "id": "kesong-puti-toast",
        "name": "Kesong Puti & Herb Sourdough Toast",
        "subtitle": "Carabao White Cheese Plate",
        "category": "kitchen",
        "origin": "none",
        "price": 220,
        "badge": "Local Artisanal",
        "badgeToken": "matcha",
        "servingNote": "Served Until 4 PM",
        "description": "Thick toasted country sourdough layered with creamy local kesong puti, roasted cherry tomatoes, basil oil, and flaky sea salt.",
        "tastingNotes": [
          "Creamy Kesong Puti",
          "Roasted Tomato",
          "Crisp Sourdough"
        ],
        "pairing": "Philippine Highland Pour-Over",
        "tags": [
          "caffeine-free",
          "vegetarian"
        ],
        "customizable": false,
        "hasMilk": false,
        "allowIced": false,
        "allowOriginUpgrade": false,
        "defaultTemp": "room",
        "image": "./assets/thumbs/ph-kesong-puti-toast.svg"
      }
    ]
  }
};
export default CAFE_FALLBACK_DATA;
