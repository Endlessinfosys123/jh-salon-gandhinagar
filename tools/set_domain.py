"""Bake the live domain into every page (canonical, og:url, og:image, twitter:image), sitemap.xml and robots.txt.
Usage:  python tools/set_domain.py https://www.example.in
Safe to run again whenever the domain changes. Also set "domain" in site.config.js to the same value."""
import glob, os, re, sys, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dom = (sys.argv[1] if len(sys.argv) > 1 else "https://{{DOMAIN}}").rstrip("/")
pages = sorted(glob.glob(os.path.join(ROOT, "**", "index.html"), recursive=True))
pages = [p for p in pages if "production" not in p and "node_modules" not in p]
urls = []
for p in pages:
    rel = "/" + os.path.relpath(os.path.dirname(p), ROOT).replace("\\", "/").strip(".") + "/"
    rel = re.sub(r"/+", "/", rel)
    url = dom + rel
    urls.append(url)
    t = open(p, encoding="utf-8").read()
    t = re.sub(r'\s*<link rel="canonical"[^>]*>', "", t)
    if "{{" not in dom:  # never emit an invalid canonical
        t = t.replace("</title>", f'</title>\n<link rel="canonical" href="{url}">', 1)
    t = re.sub(r'(<meta property="og:url" content=")[^"]*', rf"\g<1>{url}", t)
    t = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")(?:https?://[^/"]+)?(/assets/img/og-image\.jpg)', rf"\g<1>{dom}\g<2>", t)
    open(p, "w", encoding="utf-8").write(t)
today = datetime.date.today().isoformat()
sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
sm += [f"  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>" for u in urls if "/offers/" not in u]
sm.append("</urlset>")
open(os.path.join(ROOT, "sitemap.xml"), "w").write("\n".join(sm) + "\n")
open(os.path.join(ROOT, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\nDisallow: /production/\n\nSitemap: {dom}/sitemap.xml\n")
print(f"domain {dom}: {len(pages)} pages, sitemap with {len(sm)-3} urls (offers page excluded: ads-only)")
