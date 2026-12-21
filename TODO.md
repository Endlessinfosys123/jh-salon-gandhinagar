# TODO: real content still needed before launch

Every item below currently shows on the site as a visible `{{PLACEHOLDER}}` (dashed red outline).
Unless noted otherwise, fill it in **`site.config.js`**. Never invent prices, reviews, ratings, staff names or years in business.

## 1. Brand and permissions (from the franchise)
- [ ] Written approval to use the JAWED HABIB® name and logo on this outlet's website
- [ ] **Official vector logo** (SVG/AI/EPS). The current `assets/img/logo-*.png` files are interim crops from the guidelines PDF
- [ ] Web font licences and files for **Timeless** and **Baliung**. Crimson Pro and Allison stand in for now; swap them in at the **SWAP** blocks in `css/site.css`
- [ ] Confirm the brand line for this outlet ("Jawed Habib Hair & Beauty" is assumed in `name`)

## 2. Name, address, phone (must match Google Business Profile exactly)
- [ ] `{{AREA}}`: locality, e.g. Sector / Kudasan / Raysan (also used in the homepage H1)
- [ ] `{{ADDRESS}}`, `{{PINCODE}}`
- [ ] `geo.lat` / `geo.lng` (for the schema)
- [ ] `{{PHONE}}` (with +91) and `{{PHONE_AS_ON_GOOGLE}}` (displayed format)
- [ ] `{{WHATSAPP}}`: number with country code, digits only, e.g. 919876543210
- [ ] `{{OPEN_TIME}}` / `{{CLOSE_TIME}}` (and `hoursSchema` for Google)
- [ ] `{{PRICE_RANGE}}`, e.g. ₹₹

## 3. Google and social
- [ ] `{{GOOGLE_MAPS_LINK}}`: the "Share" link of the Google Business Profile
- [ ] `{{GOOGLE_MAPS_EMBED}}` → `googleMapsEmbed`: the iframe `src` from Share → Embed a map
- [ ] `{{GOOGLE_REVIEWS_LINK}}`
- [ ] `googleRating` / `googleReviewCount`: real numbers only (`{{RATING}}`, `{{GOOGLE_REVIEW_COUNT}}`)
- [ ] 6 real Google reviews with first names → `reviews` (`{{REAL_GOOGLE_REVIEW_1..6}}`, `{{FIRST_NAME}}`)
- [ ] `{{INSTAGRAM_URL}}`

## 4. Prices (number only; the site adds ₹)
- [ ] `{{HAIRCUT_PRICE}}`, `{{HAIR_SPA_PRICE}}`, `{{GLOBAL_COLOUR_PRICE}}`, `{{KERATIN_PRICE}}`
- [ ] `{{FACIAL_PRICE}}`
- [ ] `{{MENS_HAIRCUT_PRICE}}`, `{{BEARD_PRICE}}`, `{{MENS_GROOMING_PRICE}}` (Grooming card)
- [ ] `{{BRIDAL_PRICE}}` (Bridal card), `{{BRIDAL_SILVER_PRICE}}`, `{{BRIDAL_GOLD_PRICE}}`, `{{BRIDAL_PLATINUM_PRICE}}`, `{{GROOM_PRICE}}`
- [ ] Confirm the service list itself. Beard trim, Groom package and Hair spa were assumed from the brief; remove anything not offered
- [ ] `{{SILVER_INCLUDES}}`, `{{GOLD_INCLUDES}}`, `{{PLATINUM_INCLUDES}}`, `{{GROOM_INCLUDES}}`: what each package includes (`bridalPackages`, shown on `/bridal/`)

## 5. Offers
- [ ] `{{FIRST_VISIT_OFFER}}`, `{{OFFER_TERMS}}`, `{{OFFER_VALID_TILL}}` (homepage band and `/offers/` ads page)
- [ ] `{{MEMBERSHIP_OFFER}}`, `{{MEMBERSHIP_TERMS}}`, e.g. "Pay ₹10,000, get ₹12,000 of services"

## 6. Story, team, photos (edit `index.html` / `production/build_pages.py`)
- [ ] `{{SALON_STORY}}`: 2–3 true sentences (`story` in config)
- [ ] `{{OWNER_NAME}}`, `{{OWNER_ROLE}}`, `{{OWNER_PHOTO}}`, `{{TEAM_NAME}}`, `{{TEAM_ROLE}}`, `{{TEAM_PHOTO}}`
- [ ] Before/after photo pairs: homepage plus one per service page (with client consent)
- [ ] `{{GALLERY_1..6}}`: salon photos
- [ ] `{{BRIDAL_PHOTO_1..6}}`: bridal portfolio (with consent)
- [ ] `{{TAGLINE_EN}}` (optional; not shown yet)

## 7. Film (optional upgrade, needs ElevenLabs credits)
- [ ] Beats 2–6 of the light film are camera moves on stills. Make real Kling 2.6 Pro clips for the ones that matter most
  (about 4,242 credits each at today's price; beat 4, the scissors closing, gains the most). See `production/FILM.md`

## 8. Launch
- [ ] `{{DOMAIN}}`: set `domain` in config, then run `python tools/set_domain.py https://www.your-domain.in`
- [ ] `{{GA4_ID}}`, `{{META_PIXEL_ID}}`
- [ ] Re-run Lighthouse and the Rich Results Test on the live URL
- [ ] Add the site URL to the Google Business Profile
