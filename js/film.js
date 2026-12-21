/* Scroll film: canvas image-sequence scrubber (adapted from the scroll-site-generator engine).
   • Desktop: 349 × 1920w WebP · Mobile (≤768px): 175 × 960w WebP (every 2nd frame)
   • First paint never waits on frames: the poster <img> is the LCP; canvas fades in once live.
   • Preloads EAGER frames, streams the rest in the background, and fetches on demand
     around the playhead, so fast scrolls always draw the nearest decoded frame (no blanks).
   • prefers-reduced-motion or Save-Data → static hero (no frames downloaded at all). */
(() => {
  const FRAMES = {
    desktop: { count: 349, dir: "/jh-salon-gandhinagar/assets/frames/desktop/" },
    mobile: { count: 175, dir: "/jh-salon-gandhinagar/assets/frames/mobile/" },
  };
  const EAGER = 20;
  const KEEP = 90, AHEAD = 24;

  const stage = document.querySelector(".stage");
  const canvas = document.getElementById("film");
  const track = document.getElementById("track");
  const cue = document.querySelector(".scroll-cue");
  const captions = [...document.querySelectorAll(".caption")];
  if (!stage || !canvas) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = navigator.connection || {};
  const slow = conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "");
  if (reduce || slow) {
    document.documentElement.classList.add("static-hero");
    const img = stage.querySelector("img");
    if (img) {
      img.src = img.dataset.static;
      img.alt = img.dataset.staticAlt || img.alt;
    }
    captions.forEach((c) => c.classList.toggle("is-on", c.classList.contains("cap-final")));
    return;
  }

  const mobile = window.matchMedia("(max-width: 768px)").matches;
  const set = mobile ? FRAMES.mobile : FRAMES.desktop;
  const ctx = canvas.getContext("2d", { alpha: false });
  const st = { blobs: new Array(set.count), fetching: new Map(), bitmaps: new Map(), decoding: new Set(), current: -1, target: 0, smooth: 0, dir: 1, ready: false };
  const url = (i) => `${set.dir}${String(i + 1).padStart(4, "0")}.webp`;

  function fetchBlob(i) {
    if (st.blobs[i]) return Promise.resolve(st.blobs[i]);
    if (st.fetching.has(i)) return st.fetching.get(i);
    const p = fetch(url(i)).then((r) => { if (!r.ok) throw 0; return r.blob(); })
      .then((b) => { st.blobs[i] = b; st.fetching.delete(i); return b; })
      .catch(() => { st.fetching.delete(i); });
    st.fetching.set(i, p);
    return p;
  }
  async function decode(i) {
    if (i < 0 || i >= set.count || st.bitmaps.has(i) || st.decoding.has(i)) return;
    st.decoding.add(i);
    try {
      const b = st.blobs[i] || (await fetchBlob(i));
      if (b) st.bitmaps.set(i, await createImageBitmap(b));
    } catch {}
    st.decoding.delete(i);
  }
  function manage(c) {
    for (let d = 0; d <= AHEAD; d++) {
      decode(c + d * st.dir);
      if (d <= 8) decode(c - d * st.dir);
    }
    if (st.bitmaps.size > KEEP * 2) for (const [k, b] of st.bitmaps) if (Math.abs(k - c) > KEEP) { b.close(); st.bitmaps.delete(k); }
  }
  function nearest(i) {
    if (st.bitmaps.has(i)) return i;
    for (let d = 1; d < set.count; d++) { if (st.bitmaps.has(i - d)) return i - d; if (st.bitmaps.has(i + d)) return i + d; }
    return -1;
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    st.current = -1;
  }
  function draw(i) {
    const j = nearest(i);
    if (j < 0) return;
    const bmp = st.bitmaps.get(j), cw = canvas.width, ch = canvas.height;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, cw, ch);
    // landscape: cover; portrait: between contain and cover so the subject stays large but uncropped-ish
    const cover = Math.max(cw / bmp.width, ch / bmp.height), contain = Math.min(cw / bmp.width, ch / bmp.height);
    const s = cw >= ch ? cover : Math.max(contain, cover * 0.6);
    const w = bmp.width * s, h = bmp.height * s;
    ctx.drawImage(bmp, (cw - w) / 2, (ch - h) / 2, w, h);
    st.current = j;
  }
  function progress() {
    const max = track.offsetHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }
  function captionsAt(p) {
    for (const el of captions) {
      const a = +el.dataset.in, h = +el.dataset.hold, b = +el.dataset.out;
      const rise = Math.max((h - a) * 0.5, 0.008), fall = Math.max((b - h) * 0.5, 0.008);
      let o = 0;
      if (p >= a && p <= b) o = Math.min((p - a) / rise, 1) * Math.min((b - p) / fall, 1);
      o = Math.max(0, Math.min(1, o));
      el.style.opacity = o.toFixed(3);
      el.classList.toggle("is-on", o > 0.4);
      el.setAttribute("aria-hidden", o < 0.05 ? "true" : "false");
      const lift = (1 - Math.min((p - a) / rise, 1)) * 26;    // slide in from below
      const base = el.classList.contains("caption--low") ? "translateX(-50%)" : "translate(-50%,-50%)";
      el.style.transform = `${base} translateY(${(p < h ? lift : (h - p) * 60).toFixed(1)}px)`;
    }
    if (cue) cue.style.opacity = p < 0.02 ? 1 : 0;
  }

  let last = performance.now();
  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.5) || 0.016; last = now;
    const p = progress();
    if (st.ready) {
      const prev = st.target;
      st.target = p * (set.count - 1);
      if (st.target !== prev) st.dir = st.target >= prev ? 1 : -1;
      st.smooth += (st.target - st.smooth) * (1 - Math.exp(-dt * 14));
      if (Math.abs(st.target - st.smooth) < 0.5) st.smooth = st.target;
      const i = Math.round(st.smooth);
      manage(i);
      if (i !== st.current) { draw(i); if (st.current >= 0 && !stage.classList.contains("is-live")) stage.classList.add("is-live"); }
    }
    captionsAt(p);
    requestAnimationFrame(tick);
  }

  async function boot() {
    resize();
    window.addEventListener("resize", resize);
    // eager set gates the canvas only (poster is already on screen)
    await Promise.all(Array.from({ length: Math.min(EAGER, set.count) }, (_, i) => fetchBlob(i)));
    await decode(0);
    st.ready = true;
    draw(Math.round(st.smooth));
    if (st.current >= 0) stage.classList.add("is-live");   // reveal the canvas only once a real frame is drawn
    // stream the rest in order, 4 at a time
    let next = EAGER;
    await Promise.all(Array.from({ length: 4 }, async () => { while (next < set.count) { const i = next++; await fetchBlob(i); } }));
  }
  // Start only after the poster (LCP) has painted and the page is idle, or on the first scroll,
  // whichever comes first, so frame downloads never compete with first paint.
  let started = false;
  const start = () => { if (started) return; started = true; removeEventListener("scroll", start); boot(); };
  addEventListener("scroll", start, { passive: true, once: true });
  const idle = () => setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 2500 }) : start()), 1200);
  if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
  requestAnimationFrame(tick); // captions work before frames arrive
})();
