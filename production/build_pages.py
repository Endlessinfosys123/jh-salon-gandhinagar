"""Generates the 8 inner pages (static HTML) with one shared <head>, so meta/fonts/scripts stay consistent.
Run:  python production/build_pages.py     (overwrites the inner pages; edit content HERE, not in the output)
Salon details are NOT baked in: they come from site.config.js at runtime via data-* hooks."""
import html, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRAND = "Jawed Habib Hair & Beauty"


def head(title, desc, path, hero_img="/assets/img/og-image.jpg", extra=""):
    t, d = html.escape(title), html.escape(desc)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
<meta name="theme-color" content="#ffffff">
<link rel="preload" href="/assets/fonts/crimsonpro-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/bebasneue-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{BRAND}">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:image" content="/assets/img/og-image.jpg">
<meta property="og:url" content="{path}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{t}">
<meta name="twitter:description" content="{d}">
<meta name="twitter:image" content="/assets/img/og-image.jpg">
{extra}<script defer src="/site.config.js"></script>
<script defer src="/js/site.js"></script>
</head>
"""


def shell(page_key, body, minimal=False):
    attr = ' data-minimal' if minimal else ''
    footer = '<footer id="site-footer"></footer>' if not minimal else """<footer class="lp-foot"><div class="wrap"><address class="nap" data-address></address><p><a data-tel href="#">Call us</a> · <a data-directions href="#">Directions</a></p></div></footer>"""
    return f"""<body data-page="{page_key}"{attr}>
<a class="skip" href="#main">Skip to content</a>
<header id="site-header"></header>
<main id="main">
{body}
</main>
{footer}
</body>
</html>
"""


def booking_form(prefix, service="true", title="Book your visit", note="WhatsApp opens with your details filled in. Send it and we confirm your slot."):
    return f"""<section class="section" id="book">
  <div class="wrap split">
    <div data-reveal><p class="eyebrow">Book</p><h2>{title}</h2><p class="lede">{note}</p></div>
    <div class="booking-card" data-reveal>
      <form class="form" data-booking="{html.escape(service)}" novalidate>
        <div class="field"><label for="{prefix}-name">Your name</label><input id="{prefix}-name" name="name" autocomplete="name" required><p class="err" aria-live="polite"></p></div>
        <div class="field"><label for="{prefix}-phone">Mobile number</label><input id="{prefix}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><p class="err" aria-live="polite"></p></div>
        <div class="field full"><label for="{prefix}-service">Service</label><select id="{prefix}-service" name="service" required><option value="">Choose a service</option></select><p class="err" aria-live="polite"></p></div>
        <div class="field"><label for="{prefix}-date">Preferred date</label><input id="{prefix}-date" name="date" type="date"></div>
        <div class="field"><label for="{prefix}-time">Preferred time</label><input id="{prefix}-time" name="time" type="time" step="900"></div>
        <div class="full"><button class="btn" type="submit" style="width:100%">Book on WhatsApp</button></div>
      </form>
    </div>
  </div>
</section>"""


def before_after(label):
    return f"""<div class="ba" data-reveal>
  <div class="ba-pane ba-before">BEFORE PHOTO</div>
  <div class="ba-pane ba-after">AFTER PHOTO</div>
  <span class="ba-tag l">Before</span><span class="ba-tag r">After</span>
  <input type="range" min="0" max="100" value="50" aria-label="Compare before and after: {html.escape(label)}">
  <span class="ba-line" aria-hidden="true"></span>
</div>"""


def write(rel, content):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(content)
    print("wrote", rel)


# ───────────────────────── SERVICE PAGES ─────────────────────────
SERVICES = [
    {
        "slug": "keratin-treatment-gandhinagar",
        "h1": "Keratin Treatment in Gandhinagar",
        "title": "Keratin Treatment in Gandhinagar | Jawed Habib Hair & Beauty",
        "desc": "Keratin and smoothening treatments in Gandhinagar for frizz-free, glossy hair. See prices, aftercare tips and FAQs, then book on WhatsApp.",
        "img": "/assets/img/svc-keratin.webp",
        "lede": "Frizz-free, glossy hair that is easier to manage every morning.",
        "rows": ["Keratin / smoothening", "Hair spa"],
        "book": "Keratin / smoothening",
        "body": """
<h2>What a keratin treatment does</h2>
<p>A keratin treatment coats each strand with a protein-based formula, then seals it in with heat. The result is hair that resists humidity, frizzes less and dries faster. Unlike a permanent straightening service, keratin works with your natural texture: curls and waves soften rather than disappear, and the effect fades gradually as you wash.</p>
<p>It suits hair that is frizzy, dry, puffy in humid weather or hard to blow-dry. It is not the right choice for everyone, so every keratin booking at our salon starts with a short consultation on your hair's history, especially recent colour, henna or chemical straightening.</p>
<h2>Keratin or smoothening: which one is right for you?</h2>
<p>Both reduce frizz, but they do different jobs. Keratin focuses on condition and shine and keeps some natural movement. Smoothening (also called rebonding-lite) gives a straighter, sleeker finish and lasts longer, but changes the hair's structure more. If you want soft, manageable hair, keratin is usually the gentler option. If you want visibly straight hair, smoothening may be the better match. Your stylist will explain the trade-offs before anything is applied.</p>
<h2>What to expect on the day</h2>
<ul>
  <li><strong>Consultation:</strong> we check the length, thickness and condition of your hair and recommend a treatment.</li>
  <li><strong>Wash and prep:</strong> a clarifying wash opens the cuticle so the treatment absorbs evenly.</li>
  <li><strong>Application and sealing:</strong> the formula is applied section by section, then sealed with a flat iron.</li>
  <li><strong>Finish:</strong> a blow-dry and style, plus aftercare advice for the first few days.</li>
</ul>
<p>The total time depends on your hair's length and thickness. Long, dense hair takes noticeably longer than a short bob, so we confirm an estimate when you book.</p>
<h2>Aftercare that makes it last</h2>
<p>Use a sulphate-free shampoo and conditioner, avoid tying hair tightly for the first couple of days, and follow the wash timing your stylist gives you. Regular trims and an occasional hair spa help keep ends healthy between treatments.</p>
""",
        "faqs": [
            ("How long does a keratin treatment last?", "It depends on your hair type, how often you wash and the products you use. With sulphate-free aftercare, results usually fade gradually over a few months rather than stopping suddenly. Your stylist will give you an estimate for your hair at the consultation."),
            ("Can I get keratin on coloured hair?", "Usually yes, and many people colour first and do keratin afterwards. Tell us about any recent colour, henna or chemical treatment so we can check your hair's condition and plan the right order."),
            ("Will keratin make my hair completely straight?", "Keratin mainly reduces frizz and adds shine, and it softens waves rather than flattening them completely. If you want poker-straight hair, ask about smoothening during your consultation."),
            ("How do I book a keratin treatment?", "Tap Book on WhatsApp, choose Keratin / smoothening and pick a preferred date and time. We reply on WhatsApp to confirm your slot and how long to set aside."),
        ],
    },
    {
        "slug": "hair-colour-gandhinagar",
        "h1": "Hair Colour in Gandhinagar",
        "title": "Hair Colour in Gandhinagar | Global Colour & Highlights | Jawed Habib",
        "desc": "Global hair colour, highlights and grey coverage in Gandhinagar. Shade consultation, prices and colour-care FAQs. Book on WhatsApp in 60 seconds.",
        "img": "/assets/img/svc-colour.webp",
        "lede": "From soft grey coverage to a full change of shade, planned around your skin tone and routine.",
        "rows": ["Global colour", "Hair spa"],
        "book": "Global colour",
        "body": """
<h2>Colour that suits you, not just the shade card</h2>
<p>The right hair colour depends on more than a swatch. Skin undertone, eye colour, your natural base and how much upkeep you want all change what will look best. That is why every colour service starts with a consultation: we look at your hair in daylight, talk about the look you want and suggest a shade and technique that will grow out gracefully.</p>
<h2>Colour services we offer</h2>
<ul>
  <li><strong>Global colour:</strong> one even shade from root to tip, a confident change or a richer version of your natural colour.</li>
  <li><strong>Root touch-up:</strong> refreshes regrowth so your colour stays even between full appointments.</li>
  <li><strong>Highlights and lowlights:</strong> lighter or deeper strands that add dimension and movement.</li>
  <li><strong>Grey coverage:</strong> blended or full coverage, depending on whether you want a soft or a solid result.</li>
</ul>
<p>Ask for any of these when you book and confirm the exact service in the WhatsApp chat.</p>
<h2>Before your appointment</h2>
<p>Come with hair that has not been washed that day, and tell us about any henna, previous colour or chemical treatment in the last year. Henna in particular can react with some colour products, so honesty here protects your hair. If you have a sensitive scalp or have reacted to hair dye before, mention it when you book so a patch test can be planned in advance.</p>
<h2>Keeping colour fresh</h2>
<p>Colour fades fastest in the first weeks. Use a colour-safe, sulphate-free shampoo, rinse with cool water, and protect your hair from strong sun and chlorine. A hair spa or deep-conditioning treatment between visits keeps colour-treated hair soft and shiny, and a gloss or toner can revive the shade without a full re-colour.</p>
""",
        "faqs": [
            ("How long does a global colour appointment take?", "It depends on the length and thickness of your hair and the shade you choose. Going lighter takes longer than going darker. We confirm a time estimate on WhatsApp when you book."),
            ("Will colour cover my grey hair completely?", "Most grey can be fully covered. Some people prefer a softer, blended result that grows out more gently. We'll show you both options at the consultation."),
            ("I have henna in my hair. Can I still colour it?", "Please tell us before your appointment. Henna can affect how colour takes, so we may suggest a strand test or a different plan to keep your hair healthy."),
            ("How do I book hair colour?", "Tap Book on WhatsApp, choose Global colour (or mention highlights or a root touch-up in the chat) and pick a preferred date and time. We confirm your slot on WhatsApp."),
        ],
    },
    {
        "slug": "haircut-styling-gandhinagar",
        "h1": "Haircut & Styling in Gandhinagar",
        "title": "Haircut & Styling in Gandhinagar | Men & Women | Jawed Habib",
        "desc": "Haircuts and styling for women and men in Gandhinagar. Consultation-led cuts shaped to your face and routine. See prices and book on WhatsApp.",
        "img": "/assets/img/svc-haircut.webp",
        "lede": "A cut shaped to your face, your hair type and the time you actually have in the morning.",
        "rows": ["Haircut & styling", "Men's haircut", "Beard trim & styling"],
        "book": "Haircut & styling",
        "body": """
<h2>A good haircut starts with a conversation</h2>
<p>Before the scissors come out, your stylist asks a few simple questions. How do you wear your hair on a normal day? How much time do you spend styling it? What did you like or dislike about your last cut? Bring a photo if you have one. It is the quickest way to agree on length and shape, and we'll tell you honestly how it will work with your hair's texture.</p>
<h2>Cuts for every hair type</h2>
<p>Straight, wavy, curly, fine or thick: each needs a different approach. Fine hair often looks fuller with blunt lines and fewer layers. Thick hair can feel lighter with internal layering, and curls need cutting with their natural spring in mind. The goal is a cut that looks good when you style it yourself, not just on the day you leave the salon.</p>
<h2>For men</h2>
<p>From classic short back and sides to longer textured styles, men's cuts include a neat finish around the neckline and ears. Add a beard trim and shape to keep everything in proportion. Ask your stylist how often to come back to keep the shape sharp, because it varies with the style.</p>
<h2>Styling for events</h2>
<p>Need a blow-dry, curls or an updo for a function? Book a styling appointment on its own or with your cut. For weddings and big days, see our <a href="/bridal/">bridal page</a>, where trials and packages are planned in advance.</p>
<h2>Keeping your cut looking fresh</h2>
<p>Most people see their cut lose shape as it grows. Regular trims keep ends healthy and the outline crisp. Ask your stylist which styling products suit your hair. A small amount of the right product does more than a lot of the wrong one.</p>
""",
        "faqs": [
            ("Do I need an appointment for a haircut?", "Booking ahead on WhatsApp means you get a confirmed time and less waiting. Walk-ins depend on availability on the day."),
            ("Should I come with washed hair?", "Come as you normally wear your hair so your stylist can see your natural texture and parting. A wash is part of the service when needed."),
            ("Do you cut men's and kids' hair?", "We are a unisex salon and offer men's cuts and grooming. For children's cuts, mention the age when you book and we'll confirm."),
            ("How do I book a haircut?", "Tap Book on WhatsApp, choose Haircut & styling (or Men's haircut) and pick a preferred date and time. We reply to confirm."),
        ],
    },
    {
        "slug": "facial-skin-care-gandhinagar",
        "h1": "Facial & Skin Care in Gandhinagar",
        "title": "Facial & Skin Care in Gandhinagar | Jawed Habib Hair & Beauty",
        "desc": "Facials and clean-ups in Gandhinagar, matched to your skin type. What to expect, aftercare, prices and FAQs. Book your facial on WhatsApp.",
        "img": "/assets/img/svc-skin.webp",
        "lede": "Facials matched to your skin, for a fresh, healthy glow.",
        "rows": ["Facial"],
        "book": "Facial",
        "body": """
<h2>Choosing the right facial</h2>
<p>Skin changes with the season, your routine and even stress. Gandhinagar's dry, hot months call for different care than the humid monsoon. That is why we start every facial by looking at your skin and asking about your current products, sensitivity and any concerns such as dullness, tan, dryness or congestion. Then we suggest a facial or clean-up that fits.</p>
<h2>What happens during a facial</h2>
<ul>
  <li><strong>Cleanse:</strong> removes make-up, sunscreen and the day's build-up.</li>
  <li><strong>Exfoliate:</strong> gently lifts dead skin so the skin looks brighter and absorbs products better.</li>
  <li><strong>Treat:</strong> extraction where needed, followed by a mask suited to your skin type.</li>
  <li><strong>Massage and finish:</strong> a relaxing facial massage, then moisturiser and sun protection.</li>
</ul>
<p>A clean-up is a shorter version focused on deep cleansing, which is good for regular maintenance between full facials.</p>
<h2>Before a big event</h2>
<p>If you are getting ready for a wedding or function, plan your facial a few days ahead rather than the day before. That gives any redness from extraction time to settle. Brides can follow a structured pre-bridal plan; see our <a href="/bridal/">bridal page</a>.</p>
<h2>Aftercare</h2>
<p>For the rest of the day, skip heavy make-up, harsh scrubs and direct sun if you can. Keep skin hydrated, use sunscreen every morning and keep up a simple routine at home. Results build with regular care, not one visit.</p>
<p>Have sensitive skin or a known allergy? Tell us when you book so we can choose suitable products, and let us know if you are using any prescribed skin treatment.</p>
""",
        "faqs": [
            ("How often should I get a facial?", "Many people book a facial about once a month, with a clean-up in between if needed. Your therapist will suggest a rhythm that suits your skin and budget."),
            ("Is a facial suitable for sensitive or acne-prone skin?", "Often yes, with the right products and a gentle approach. Tell us about sensitivity, active breakouts or prescribed treatments when you book so we can plan accordingly."),
            ("Do you offer facials for men?", "Yes. We are a unisex salon. Men's skin can benefit from regular cleansing and exfoliation too, especially for shaving irritation and tan."),
            ("How do I book a facial?", "Tap Book on WhatsApp, choose Facial and pick a preferred date and time. We confirm your slot on WhatsApp."),
        ],
    },
]


BOOKING_NOTE = """
<h2>Booking at our Gandhinagar salon</h2>
<p>Booking takes under a minute. Tap Book on WhatsApp, pick the service and a preferred time, and send the message. We reply to confirm your slot, how long to set aside and the starting price for your hair or skin, so there are no surprises when you arrive. Not sure which service you need? Describe what you want in the chat and we'll suggest the right option.</p>
"""


def service_page(s):
    s = dict(s, body=s["body"] + BOOKING_NOTE)
    path = f"/services/{s['slug']}/"
    faq_schema = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in s["faqs"]]}
    extra = f'<script type="application/ld+json">{json.dumps(faq_schema, ensure_ascii=False)}</script>\n'
    rows = "".join(f'<tr><td>{html.escape(r)}</td><td data-price="{html.escape(r)}">{{{{PRICE}}}}</td><td><a class="btn btn--sm" data-book="{html.escape(r)}" href="#book">Book this<span class="sr-only">: {html.escape(r)}</span></a></td></tr>' for r in s["rows"])
    faqs = "".join(f"<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>" for q, a in s["faqs"])
    body = f"""<section class="page-hero" style="--hero-img:url('{s['img']}')">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Services</nav>
    <h1>{html.escape(s['h1'])}</h1>
    <p class="lede">{html.escape(s['lede'])}</p>
    <div class="btn-row" style="margin-top:24px"><a class="btn" data-book="{html.escape(s['book'])}" href="#book">Book on WhatsApp</a><a class="btn btn--ghost" data-tel href="#book">Call now</a></div>
  </div>
</section>
<section class="section--tight">
  <div class="wrap split" style="align-items:start">
    <article class="prose" data-reveal>{s['body']}</article>
    <aside data-reveal>
      <div class="booking-card">
        <p class="eyebrow">Prices</p>
        <table class="ptable"><thead><tr><th scope="col">Service</th><th scope="col">From</th><th scope="col"><span class="sr-only">Book</span></th></tr></thead><tbody>{rows}</tbody></table>
        <p class="form-note">Final price depends on hair length and products. We confirm it before we start.</p>
      </div>
      <div style="margin-top:28px">{before_after(s['h1'])}</div>
    </aside>
  </div>
</section>
<section class="section--tight">
  <div class="wrap faq" data-reveal><p class="eyebrow">FAQs</p><h2>Questions, answered.</h2>{faqs}</div>
</section>
{booking_form('s', s['book'])}"""
    write(f"services/{s['slug']}/index.html", head(s["title"], s["desc"], path, extra=extra) + shell("services", body))


for s in SERVICES:
    service_page(s)

# ───────────────────────── PRICE LIST ─────────────────────────
write("price-list/index.html", head(
    "Salon Price List Gandhinagar | Hair, Skin, Bridal, Men | Jawed Habib",
    "Full price list for Jawed Habib Hair & Beauty, Gandhinagar: haircuts, colour, keratin, facials, bridal and men's grooming. Book any service on WhatsApp.",
    "/price-list/") + shell("prices", """<section class="page-hero" style="--hero-img:url('/assets/img/band-silk.webp')">
  <div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Price list</nav>
  <h1>Salon price list</h1><p class="lede">Every service, every price. Tap "Book this" and WhatsApp opens with the service already named.</p></div>
</section>
<section class="section section--grey">
  <div class="wrap menu-wrap">
    <div data-reveal><div data-price-menu></div>
      <p class="form-note" style="margin-top:18px">Prices are starting prices. Final price depends on hair length, thickness and products, and we always confirm it before we start.</p></div>
    <aside class="member" data-reveal aria-labelledby="member-h"><p class="eyebrow">Membership</p>
      <h2 id="member-h" style="font-size:2.2rem" data-cfg="membership.headline">{{MEMBERSHIP_OFFER}}</h2><p data-cfg="membership.detail">{{MEMBERSHIP_TERMS}}</p>
      <a class="btn" data-wa="Hi Jawed Habib Hair & Beauty, I'd like to know about the membership." href="#book">Ask about membership</a></aside>
  </div>
</section>
""" + booking_form("p")))

# ───────────────────────── BRIDAL ─────────────────────────
tiers = "".join(f"""<article class="tier{' tier--mid' if t == 'Gold' else ''}" data-reveal>
  <p class="eyebrow">{t}</p><h3>{t} package</h3>
  <p class="from"><small>From</small><span data-price="Bridal package: {t}">{{{{PRICE}}}}</span></p>
  <ul><li class="placeholder">{{{{{t.upper()}_INCLUDES}}}}</li></ul>
  <a class="btn" data-book="Bridal package: {t}" href="#book">Book {t} trial</a></article>""" for t in ["Silver", "Gold", "Platinum"])
write("bridal/index.html", head(
    "Bridal Makeup & Hair in Gandhinagar | Bridal Packages | Jawed Habib",
    "Bridal and groom packages in Gandhinagar: Silver, Gold and Platinum, pre-bridal plan and trial booking. Plan your wedding look with Jawed Habib Hair & Beauty.",
    "/bridal/") + shell("bridal", f"""<section class="page-hero" style="--hero-img:url('/assets/img/svc-bridal.webp')">
  <div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Bridal</nav>
  <h1>Bridal &amp; groom in Gandhinagar</h1><p class="lede">Your wedding look, planned from the first trial to the final pin.</p>
  <div class="btn-row" style="margin-top:24px"><a class="btn" href="#book">Book a bridal trial</a><a class="btn btn--ghost" data-tel href="#book">Call now</a></div></div>
</section>
<section class="section">
  <div class="wrap"><div data-reveal><p class="eyebrow">Packages</p><h2>Choose your package.</h2>
    <p class="lede">Every package starts with a trial, so you see your look before the big day.</p></div>
    <div class="tiers">{tiers}</div>
    <div class="tier" style="margin-top:20px" data-reveal><p class="eyebrow">Groom</p><h3>Groom package</h3>
      <p class="from"><small>From</small><span data-price="Groom package">{{{{PRICE}}}}</span></p>
      <ul><li class="placeholder">{{{{GROOM_INCLUDES}}}}</li></ul><a class="btn" data-book="Groom package" href="#book" style="align-self:flex-start">Book groom package</a></div>
  </div>
</section>
<section class="section section--grey">
  <div class="wrap split">
    <div data-reveal><p class="eyebrow">Pre-bridal plan</p><h2>Start early. Glow on the day.</h2>
      <p class="lede">A simple timeline we tailor to your date, skin and hair.</p></div>
    <ol class="steps" data-reveal>
      <li><strong>8–12 weeks before:</strong> consultation, skin and hair assessment, choose your package.</li>
      <li><strong>6–8 weeks before:</strong> colour or keratin if planned, so hair settles in time.</li>
      <li><strong>4 weeks before:</strong> makeup and hair trial, and lock in your look.</li>
      <li><strong>Final 2 weeks:</strong> facial and clean-up schedule, trim and finishing touches.</li>
      <li><strong>The day:</strong> we arrive on time, prepared, with your look planned to the minute.</li>
    </ol>
  </div>
</section>
<section class="section">
  <div class="wrap"><div data-reveal><p class="eyebrow">Portfolio</p><h2>Real brides. Real looks.</h2></div>
    <div class="gallery-grid" data-reveal style="margin-top:32px">
      {''.join(f'<div class="photo-slot">Bridal photo {i}<br><small>{{{{BRIDAL_PHOTO_{i}}}}}</small></div>' for i in range(1, 7))}
    </div></div>
</section>
""" + booking_form("w", "Bridal package: Gold", title="Book your bridal trial", note="Share your wedding date in the notes and we'll plan backwards from it.")))

# ───────────────────────── OFFERS (Meta ads landing: one offer, one CTA) ─────────────────────────
write("offers/index.html", head(
    "First Visit Offer | Jawed Habib Hair & Beauty, Gandhinagar",
    "Your first visit offer at Jawed Habib Hair & Beauty, Gandhinagar. Claim it on WhatsApp in one tap.",
    "/offers/") + shell("offers", """<section class="lp-hero">
  <div class="wrap">
    <p class="eyebrow" style="justify-content:center">First visit offer · Gandhinagar</p>
    <h1 data-cfg="firstVisitOffer.headline">{{FIRST_VISIT_OFFER}}</h1>
    <p class="lede" style="margin:0 auto 30px" data-cfg="firstVisitOffer.detail">{{OFFER_TERMS}}</p>
    <a class="btn" data-wa="Hi Jawed Habib Hair & Beauty, I'd like to claim the first-visit offer." href="#">Claim on WhatsApp</a>
    <p class="form-note" style="margin-top:18px">Valid till <span data-cfg="firstVisitOffer.validTill">{{OFFER_VALID_TILL}}</span>. One per new customer.</p>
  </div>
</section>""", minimal=True))

# ───────────────────────── CONTACT ─────────────────────────
write("contact/index.html", head(
    "Contact & Directions | Jawed Habib Hair & Beauty, Gandhinagar",
    "Address, opening hours, phone, WhatsApp and directions for Jawed Habib Hair & Beauty in Gandhinagar.",
    "/contact/") + shell("contact", """<section class="page-hero" style="--hero-img:url('/assets/img/story-chair.webp')">
  <div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / Contact</nav>
  <h1>Visit us in Gandhinagar</h1><p class="lede">WhatsApp is the fastest way to book. We reply during opening hours.</p></div>
</section>
<section class="section--tight">
  <div class="wrap split" style="align-items:start">
    <div data-reveal>
      <h2>Address</h2><address class="nap" data-address></address>
      <h2 style="margin-top:36px">Opening hours</h2><ul data-hours style="padding-left:1.1em"></ul>
      <div class="btn-row" style="margin-top:30px">
        <a class="btn" data-wa href="#">WhatsApp</a>
        <a class="btn btn--ghost" data-tel href="#">Call</a>
        <a class="btn btn--ghost" data-directions href="#">Directions</a>
      </div>
    </div>
    <div data-reveal><div data-map class="map"></div></div>
  </div>
</section>
""" + booking_form("c")))
