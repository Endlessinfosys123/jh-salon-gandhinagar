/* Shared site layer: reads window.SITE (site.config.js) and wires every page.
   No framework, no build step. Load order on each page: site.config.js → site.js (both defer). */
(() => {
  const S = window.SITE || {};
  const $ = (q, r = document) => r.querySelector(q);
  const $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const isPh = (v) => v == null || v === "" || /\{\{/.test(String(v));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const page = document.body.dataset.page || "";
  const minimal = document.body.hasAttribute("data-minimal");

  /* ── links ─────────────────────────────────────────── */
  const waNumber = isPh(S.whatsapp) ? S.whatsapp : String(S.whatsapp).replace(/\D/g, "");
  const waLink = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text || S.whatsappMessage || "")}`;
  const telLink = `tel:${isPh(S.phone) ? S.phone : String(S.phone).replace(/[^\d+]/g, "")}`;
  const serviceMsg = (svc) => `Hi ${S.name}, I'd like to book: ${svc}.`;
  const price = (p) => (isPh(p) ? p : `₹${p}`);
  const area = isPh(S.area) ? S.area : S.area;

  const ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    call: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-7-6.3-7-12a7 7 0 1 1 14 0c0 5.7-7 12-7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  };

  const NAV = [
    ["Services", "/jh-salon-gandhinagar/#services", "services"],
    ["Prices", "/jh-salon-gandhinagar/price-list/", "prices"],
    ["Bridal", "/jh-salon-gandhinagar/bridal/", "bridal"],
    ["Reviews", "/jh-salon-gandhinagar/#reviews", "reviews"],
    ["Contact", "/jh-salon-gandhinagar/contact/", "contact"],
  ];

  /* ── chrome: header, footer, floating WA, mobile bar ── */
  function header() {
    const el = $("#site-header");
    if (!el) return;
    if (minimal) {
      el.innerHTML = `<div class="lp-head"><div class="wrap"><img src="/jh-salon-gandhinagar/assets/img/logo-horizontal-red.png" width="499" height="131" alt="${esc(S.brand)} logo"></div></div>`;
      return;
    }
    el.className = "topbar";
    el.innerHTML = `<div class="wrap">
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open menu">${ICON.menu}</button>
      <ul class="nav-links" id="nav-links">${NAV.map(([t, h, k]) => `<li><a href="${h}"${k === page ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul>
      <a class="btn btn--sm btn--book" href="/jh-salon-gandhinagar/#book">Book Now</a>
      <a class="brandmark" href="/jh-salon-gandhinagar/" aria-label="${esc(S.name)}, home"><img src="/jh-salon-gandhinagar/assets/img/logo-horizontal-red.png" width="499" height="131" alt="${esc(S.brand)} logo"></a>
    </div>`;
    const tog = $(".nav-toggle", el);
    tog.addEventListener("click", () => {
      const open = el.classList.toggle("nav-open");
      tog.setAttribute("aria-expanded", open);
      tog.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    $$(".nav-links a", el).forEach((a) => a.addEventListener("click", () => { el.classList.remove("nav-open"); tog.setAttribute("aria-expanded", "false"); }));
    el.classList.add("is-solid");
  }

  function hoursHTML() {
    return (S.hours || []).map((h) => `<li>${esc(h.days)}: ${esc(h.open)} – ${esc(h.close)}</li>`).join("");
  }
  function addressHTML() {
    const a = S.address || {};
    return `${esc(S.name)}<br>${esc(a.street)}<br>${esc(a.locality)}, ${esc(a.city)}<br>${esc(a.region)} ${esc(a.postalCode)}`;
  }
  function mapHTML(cls = "map") {
    if (!isPh(S.googleMapsEmbed)) {
      return `<iframe class="${cls}" src="${esc(S.googleMapsEmbed)}" title="Map to ${esc(S.name)}, ${esc(area)}, Gandhinagar" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
    }
    return `<div class="${cls} placeholder" role="img" aria-label="Map placeholder">Map embed goes here<br><small>{{GOOGLE_MAPS_EMBED}}</small></div>`;
  }

  function footer() {
    const el = $("#site-footer");
    if (!el) return;
    el.className = "footer";
    el.innerHTML = `<div class="wrap">
      <div class="footer-grid">
        <div>
          <img class="logo" src="/jh-salon-gandhinagar/assets/img/logo-horizontal-white.png" width="499" height="131" alt="${esc(S.brand)} logo" loading="lazy">
          <address class="nap">${addressHTML()}<br>
            <a href="${telLink}" data-track="call">${esc(S.phoneDisplay)}</a></address>
        </div>
        <div><h2>Visit</h2><ul>${hoursHTML()}</ul>
          <p style="margin-top:14px"><a href="${esc(S.googleMapsLink)}" data-track="directions" rel="noopener" target="_blank">Get directions</a></p></div>
        <div><h2>Explore</h2><ul>
          <li><a href="/jh-salon-gandhinagar/">Home</a></li><li><a href="/jh-salon-gandhinagar/price-list/">Price list</a></li><li><a href="/jh-salon-gandhinagar/bridal/">Bridal</a></li>
          <li><a href="/jh-salon-gandhinagar/services/haircut-styling-gandhinagar/">Haircut & styling</a></li><li><a href="/jh-salon-gandhinagar/services/hair-colour-gandhinagar/">Hair colour</a></li>
          <li><a href="/jh-salon-gandhinagar/services/keratin-treatment-gandhinagar/">Keratin treatment</a></li><li><a href="/jh-salon-gandhinagar/services/facial-skin-care-gandhinagar/">Facial & skin care</a></li>
          <li><a href="/jh-salon-gandhinagar/offers/">Offers</a></li><li><a href="/jh-salon-gandhinagar/contact/">Contact</a></li>
          <li><a href="${esc(S.instagram)}" rel="noopener" target="_blank">Instagram</a></li></ul></div>
        <div><h2>Find us</h2>${mapHTML()}</div>
      </div>
      <div class="fine"><span>© ${new Date().getFullYear()} ${esc(S.name)}, ${esc(area)}, Gandhinagar.</span><span>JAWED HABIB® and the H logo are registered trademarks.</span></div>
    </div>`;
  }

  function floating() {
    const wa = document.createElement("a");
    wa.className = "wa-float";
    wa.href = waLink();
    wa.target = "_blank"; wa.rel = "noopener";
    wa.setAttribute("aria-label", "Book on WhatsApp");
    wa.innerHTML = ICON.wa;
    document.body.appendChild(wa);
    const bar = document.createElement("nav");
    bar.className = "action-bar";
    bar.setAttribute("aria-label", "Quick contact");
    bar.innerHTML = `<a href="${waLink()}" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a>
      <a href="${telLink}">${ICON.call}Call</a>
      <a href="${esc(S.googleMapsLink)}" target="_blank" rel="noopener" data-track="directions">${ICON.pin}Directions</a>`;
    document.body.appendChild(bar);
  }

  /* ── bindings ───────────────────────────────────────── */
  function bind() {
    $$("[data-cfg]").forEach((el) => {
      const v = get(el.dataset.cfg);
      if (v != null && v !== "") el.textContent = v;
      if (isPh(v)) el.classList.add("placeholder");
    });
    $$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa || undefined); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-book]").forEach((a) => { a.href = waLink(serviceMsg(a.dataset.book)); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-tel]").forEach((a) => { a.href = telLink; });
    $$("[data-directions]").forEach((a) => { a.href = S.googleMapsLink; a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-map]").forEach((el) => { el.outerHTML = mapHTML(el.className || "map"); });
    $$("[data-hours]").forEach((el) => { el.innerHTML = hoursHTML(); });
    $$("[data-address]").forEach((el) => { el.innerHTML = addressHTML(); });
    $$("[data-price]").forEach((el) => {
      const svc = (S.services || []).find((s) => s.id === el.dataset.price);
      const row = Object.values(S.priceMenu || {}).flat().find((r) => r.name === el.dataset.price);
      const v = svc ? svc.from : row ? row.price : "{{PRICE}}";
      el.textContent = price(v);
      if (isPh(v)) el.classList.add("placeholder");
    });
  }

  function services() {
    $$("[data-services]").forEach((el) => {
      el.innerHTML = (S.services || []).map((s) => `
        <article class="card" data-reveal>
          <img src="/jh-salon-gandhinagar/assets/img/${s.img}" width="800" height="600" loading="lazy" alt="${esc(s.name)} at ${esc(S.name)}, ${esc(area)}, Gandhinagar">
          <div class="card-body">
            <h3><a href="${s.url}">${esc(s.name)}</a></h3>
            <p>${esc(s.blurb)}</p>
            <div class="card-foot">
              <span class="from${isPh(s.from) ? " placeholder" : ""}"><small>From</small>${esc(price(s.from))}</span>
              <a class="btn btn--sm" href="${waLink(serviceMsg(s.name))}" target="_blank" rel="noopener" data-service="${esc(s.name)}">Book this<span class="sr-only">: ${esc(s.name)}</span></a>
            </div>
          </div>
        </article>`).join("");
    });
  }

  function priceMenu() {
    $$("[data-price-menu]").forEach((el, n) => {
      const groups = [["hair", "Hair"], ["skin", "Skin"], ["bridal", "Bridal"], ["men", "Men"]].filter(([k]) => (S.priceMenu || {})[k]);
      const id = (k) => `pm${n}-${k}`;
      el.innerHTML = `<div class="tabs" role="tablist" aria-label="Price menu">${groups.map(([k, t], i) =>
        `<button class="tab" role="tab" id="${id(k)}-tab" aria-controls="${id(k)}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-key="${k}">${t}</button>`).join("")}</div>
        ${groups.map(([k, t], i) => `<div role="tabpanel" id="${id(k)}" aria-labelledby="${id(k)}-tab" ${i ? "hidden" : ""}><ul class="price-list">
          ${S.priceMenu[k].map((r) => `<li class="price-row"><span class="nm">${esc(r.name)}</span><span class="dots" aria-hidden="true"></span>
            <span class="pr${isPh(r.price) ? " placeholder" : ""}">${esc(price(r.price))}</span>
            <a class="btn btn--sm" href="${waLink(serviceMsg(r.name))}" target="_blank" rel="noopener" data-service="${esc(r.name)}">Book this<span class="sr-only">: ${esc(r.name)}</span></a></li>`).join("")}
        </ul></div>`).join("")}`;
      const tabs = $$(".tab", el);
      const select = (t) => {
        tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
        t.focus();
      };
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => select(t));
        t.addEventListener("keydown", (e) => {
          if (e.key === "ArrowRight") select(tabs[(i + 1) % tabs.length]);
          if (e.key === "ArrowLeft") select(tabs[(i - 1 + tabs.length) % tabs.length]);
        });
      });
      // deep link: /price-list/#men
      const want = location.hash.replace("#", "");
      const hit = tabs.find((t) => t.dataset.key === want);
      if (hit) { select(hit); }
    });
  }

  function reviews() {
    $$("[data-rating]").forEach((el) => {
      if (S.googleRating && S.googleReviewCount) {
        el.innerHTML = `<div class="rating"><span class="score">${esc(S.googleRating)}</span><span><span class="stars" aria-hidden="true">★★★★★</span><br><strong>${esc(S.googleReviewCount)} Google reviews</strong></span></div>`;
      } else {
        el.innerHTML = `<div class="rating placeholder"><span class="score">{{RATING}}</span><span><strong>{{GOOGLE_REVIEW_COUNT}} Google reviews</strong></span></div>`;
      }
    });
    $$("[data-reviews]").forEach((el) => {
      const list = (S.reviews || []).length ? S.reviews : Array.from({ length: 6 }, (_, i) => ({ text: `{{REAL_GOOGLE_REVIEW_${i + 1}}}`, name: "{{FIRST_NAME}}", ph: true }));
      el.innerHTML = list.slice(0, 6).map((r) => `<figure class="review${r.ph ? " placeholder" : ""}" data-reveal><blockquote>“${esc(r.text)}”</blockquote><figcaption>${esc(r.name)} · Google review</figcaption></figure>`).join("");
    });
    $$("[data-reviews-link]").forEach((a) => { a.href = S.googleReviewsLink; a.target = "_blank"; a.rel = "noopener"; });
  }

  /* ── booking forms → WhatsApp ───────────────────────── */
  function booking() {
    $$("form[data-booking]").forEach((f) => {
      const sel = $("select[name=service]", f);
      if (sel && sel.options.length <= 1) {
        const names = [...new Set([...(S.services || []).map((s) => s.name), ...Object.values(S.priceMenu || {}).flat().map((r) => r.name)])];
        sel.insertAdjacentHTML("beforeend", names.map((n) => `<option>${esc(n)}</option>`).join(""));
        if (f.dataset.booking && f.dataset.booking !== "true") sel.value = f.dataset.booking;
      }
      const date = $("input[name=date]", f);
      if (date) date.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        let ok = true;
        const val = (n) => ($(`[name=${n}]`, f) || {}).value?.trim() || "";
        const err = (n, msg) => { const box = $(`[name=${n}]`, f)?.closest(".field")?.querySelector(".err"); if (box) box.textContent = msg || ""; if (msg) ok = false; };
        err("name", val("name").length < 2 ? "Please enter your name." : "");
        err("phone", /^(\+?91)?[6-9]\d{9}$/.test(val("phone").replace(/[\s-]/g, "")) ? "" : "Please enter a valid 10-digit mobile number.");
        err("service", val("service") ? "" : "Please choose a service.");
        if (!ok) { const first = $$(".err", f).find((x) => x.textContent); first?.closest(".field")?.querySelector("input,select")?.focus(); return; }
        const lines = [
          `Hi ${S.name}, I'd like to book an appointment.`,
          `Name: ${val("name")}`,
          `Phone: ${val("phone")}`,
          `Service: ${val("service")}`,
          val("date") && `Preferred date: ${new Date(val("date") + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}`,
          val("time") && `Preferred time: ${val("time")}`,
          val("notes") && `Notes: ${val("notes")}`,
        ].filter(Boolean);
        track("booking_submit", { service: val("service") });
        const url = waLink(lines.join("\n"));
        const w = window.open(url, "_blank", "noopener");
        if (!w) location.href = url;
      });
    });
  }

  /* ── before / after slider ──────────────────────────── */
  function beforeAfter() {
    $$(".ba").forEach((ba) => {
      const r = $("input[type=range]", ba);
      const set = () => ba.style.setProperty("--pos", r.value + "%");
      r.addEventListener("input", set); set();
    });
  }

  /* ── reveal ─────────────────────────────────────────── */
  function reveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ── tracking (GA4 + Meta Pixel, loaded after interactive) ── */
  function track(name, params = {}) {
    try { window.gtag && window.gtag("event", name, params); } catch {}
    try { window.fbq && window.fbq("trackCustom", name, params); } catch {}
    (window.__events = window.__events || []).push({ name, params }); // visible for QA
  }
  window.trackEvent = track;
  function tracking() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("https://wa.me")) {
        track("whatsapp_click", { location: page || "home" });
        if (a.dataset.service || a.dataset.book) track("service_book_click", { service: a.dataset.service || a.dataset.book });
      } else if (href.startsWith("tel:")) track("call_click", { location: page || "home" });
      else if (a.dataset.track === "directions" || a.hasAttribute("data-directions")) track("directions_click", { location: page || "home" });
    });
    const load = () => {
      const t = S.tracking || {};
      if (!isPh(t.ga4)) {
        const s = document.createElement("script"); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${t.ga4}`; document.head.appendChild(s);
        window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
        gtag("js", new Date()); gtag("config", t.ga4);
      }
      if (!isPh(t.metaPixel)) {
        !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
        fbq("init", t.metaPixel); fbq("track", "PageView");
      }
    };
    const later = () => ("requestIdleCallback" in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2500));
    if (document.readyState === "complete") later(); else window.addEventListener("load", later);
  }

  /* ── HairSalon JSON-LD (real values only) ───────────── */
  function schema() {
    const a = S.address || {};
    const o = {
      "@context": "https://schema.org", "@type": "HairSalon",
      name: S.name, url: isPh(S.domain) ? undefined : S.domain + "/",
      image: (isPh(S.domain) ? "" : S.domain) + "/jh-salon-gandhinagar/assets/img/og-image.jpg",
      logo: (isPh(S.domain) ? "" : S.domain) + "/jh-salon-gandhinagar/assets/img/logo-corporate-red.png",
      telephone: isPh(S.phone) ? undefined : S.phone,
      priceRange: isPh(S.priceRange) ? undefined : S.priceRange,
      address: { "@type": "PostalAddress", streetAddress: isPh(a.street) ? undefined : a.street, addressLocality: [a.locality, a.city].filter((x) => !isPh(x)).join(", "), addressRegion: a.region, postalCode: isPh(a.postalCode) ? undefined : a.postalCode, addressCountry: a.country },
      geo: S.geo && S.geo.lat ? { "@type": "GeoCoordinates", latitude: S.geo.lat, longitude: S.geo.lng } : undefined,
      openingHoursSpecification: (S.hoursSchema || []).length ? S.hoursSchema.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.open, closes: h.close })) : undefined,
      aggregateRating: S.googleRating && S.googleReviewCount ? { "@type": "AggregateRating", ratingValue: S.googleRating, reviewCount: S.googleReviewCount, bestRating: 5 } : undefined,
      sameAs: [S.instagram, S.googleMapsLink].filter((x) => !isPh(x)),
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(o);
    document.head.appendChild(s);
  }

  /* ── canonical + og:url from config domain ──────────── */
  function canonical() {
    if (isPh(S.domain)) return;
    const url = S.domain + location.pathname;
    let l = $('link[rel="canonical"]'); if (!l) { l = document.createElement("link"); l.rel = "canonical"; document.head.appendChild(l); } l.href = url;
    $$('meta[property="og:url"]').forEach((m) => (m.content = url));
  }

  header(); footer(); floating();
  bind(); services(); priceMenu(); reviews(); booking(); beforeAfter();
  reveal(); tracking(); schema(); canonical();
})();
