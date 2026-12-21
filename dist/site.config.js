/* ─────────────────────────────────────────────────────────────
   SITE CONFIG: the ONE place to change the salon's details.
   Every page reads from this file.

   Rules:
   • Anything written as "{{SOMETHING}}" is a placeholder still to fill
     (all of them are listed in TODO.md).
   • Use real values only. Never invent prices, reviews, ratings,
     staff names or years in business.
   • Keep this valid JSON inside the braces (double quotes, no trailing
     commas), so it can be ported to Next.js/Supabase later.
   ───────────────────────────────────────────────────────────── */
window.SITE = {
  "brand": "Jawed Habib",
  "name": "Jawed Habib Hair & Beauty",
  "salonType": "Unisex salon",
  "area": "{{AREA}}",
  "city": "Gandhinagar",
  "state": "Gujarat",
  "taglineEn": "{{TAGLINE_EN}}",
  "taglineGu": "",

  "domain": "https://{{DOMAIN}}",

  "address": {
    "street": "{{ADDRESS}}",
    "locality": "{{AREA}}",
    "city": "Gandhinagar",
    "region": "Gujarat",
    "postalCode": "{{PINCODE}}",
    "country": "IN"
  },
  "geo": { "lat": null, "lng": null },

  "phone": "{{PHONE}}",
  "phoneDisplay": "{{PHONE_AS_ON_GOOGLE}}",
  "whatsapp": "{{WHATSAPP}}",
  "whatsappMessage": "Hi Jawed Habib Hair & Beauty, I'd like to book an appointment.",

  "googleMapsLink": "{{GOOGLE_MAPS_LINK}}",
  "googleMapsEmbed": "",
  "googleReviewsLink": "{{GOOGLE_REVIEWS_LINK}}",
  "googleRating": null,
  "googleReviewCount": null,

  "instagram": "{{INSTAGRAM_URL}}",

  "hours": [
    { "days": "Mon–Sun", "open": "{{OPEN_TIME}}", "close": "{{CLOSE_TIME}}" }
  ],
  "hoursSchema": [],

  "priceRange": "{{PRICE_RANGE}}",

  "firstVisitOffer": {
    "headline": "{{FIRST_VISIT_OFFER}}",
    "detail": "{{OFFER_TERMS}}",
    "validTill": "{{OFFER_VALID_TILL}}"
  },
  "membership": {
    "headline": "{{MEMBERSHIP_OFFER}}",
    "detail": "{{MEMBERSHIP_TERMS}}"
  },

  "services": [
    { "id": "haircut",  "name": "Haircut & Styling",     "from": "{{HAIRCUT_PRICE}}",  "img": "svc-haircut.webp",  "url": "/jh-salon-gandhinagar/services/haircut-styling-gandhinagar/", "blurb": "Cuts shaped to your face, hair type and routine." },
    { "id": "colour",   "name": "Hair Colour",           "from": "{{GLOBAL_COLOUR_PRICE}}", "img": "svc-colour.webp", "url": "/jh-salon-gandhinagar/services/hair-colour-gandhinagar/", "blurb": "Global colour, highlights and grey coverage." },
    { "id": "keratin",  "name": "Keratin & Treatments",  "from": "{{KERATIN_PRICE}}",  "img": "svc-keratin.webp",  "url": "/jh-salon-gandhinagar/services/keratin-treatment-gandhinagar/", "blurb": "Smoothening, keratin and hair spa for frizz-free shine." },
    { "id": "skin",     "name": "Skin & Facial",         "from": "{{FACIAL_PRICE}}",   "img": "svc-skin.webp",     "url": "/jh-salon-gandhinagar/services/facial-skin-care-gandhinagar/", "blurb": "Facials and clean-ups matched to your skin." },
    { "id": "bridal",   "name": "Bridal & Groom",        "from": "{{BRIDAL_PRICE}}",   "img": "svc-bridal.webp",   "url": "/jh-salon-gandhinagar/bridal/", "blurb": "Wedding-day looks, trials and pre-bridal care." },
    { "id": "grooming", "name": "Grooming",              "from": "{{MENS_GROOMING_PRICE}}", "img": "svc-grooming.webp", "url": "/jh-salon-gandhinagar/price-list/#men", "blurb": "Cuts, beard and grooming for men." }
  ],

  "priceMenu": {
    "hair": [
      { "name": "Haircut & styling",        "price": "{{HAIRCUT_PRICE}}" },
      { "name": "Hair spa",                 "price": "{{HAIR_SPA_PRICE}}" },
      { "name": "Global colour",            "price": "{{GLOBAL_COLOUR_PRICE}}" },
      { "name": "Keratin / smoothening",    "price": "{{KERATIN_PRICE}}" }
    ],
    "skin": [
      { "name": "Facial",                   "price": "{{FACIAL_PRICE}}" }
    ],
    "bridal": [
      { "name": "Bridal package: Silver",   "price": "{{BRIDAL_SILVER_PRICE}}" },
      { "name": "Bridal package: Gold",     "price": "{{BRIDAL_GOLD_PRICE}}" },
      { "name": "Bridal package: Platinum", "price": "{{BRIDAL_PLATINUM_PRICE}}" },
      { "name": "Groom package",            "price": "{{GROOM_PRICE}}" }
    ],
    "men": [
      { "name": "Men's haircut",            "price": "{{MENS_HAIRCUT_PRICE}}" },
      { "name": "Beard trim & styling",     "price": "{{BEARD_PRICE}}" }
    ]
  },

  "bridalPackages": [
    { "tier": "Silver",   "price": "{{BRIDAL_SILVER_PRICE}}",   "includes": ["{{SILVER_INCLUDES}}"] },
    { "tier": "Gold",     "price": "{{BRIDAL_GOLD_PRICE}}",     "includes": ["{{GOLD_INCLUDES}}"] },
    { "tier": "Platinum", "price": "{{BRIDAL_PLATINUM_PRICE}}", "includes": ["{{PLATINUM_INCLUDES}}"] }
  ],

  "reviews": [],

  "team": [
    { "name": "{{OWNER_NAME}}", "role": "{{OWNER_ROLE}}", "photo": "" }
  ],
  "story": "{{SALON_STORY: 2–3 sentences on when and why this salon opened}}",

  "tracking": {
    "ga4": "{{GA4_ID}}",
    "metaPixel": "{{META_PIXEL_ID}}"
  }
};
