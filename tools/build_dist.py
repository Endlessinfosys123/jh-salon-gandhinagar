"""Build a deployable copy of the site into dist/ for hosting under a sub-path (e.g. GitHub Pages project sites).

Usage:
  python tools/build_dist.py jh-salon-gandhinagar --preview   # GitHub Pages preview at /jh-salon-gandhinagar/ (noindex)
  python tools/build_dist.py                                  # real domain at the root (no rewrite)

The source files keep root-relative paths ("/css/site.css"). This script rewrites them to start with the base path,
and with --preview adds noindex + a blocking robots.txt so the placeholder version is never indexed."""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")
arg = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else ""
base = "/" + arg.strip("/") + "/" if arg.strip("/") else "/"   # pass the repo name without slashes (Git Bash mangles "/x/")
preview = "--preview" in sys.argv

SHIP = ["index.html", "site.config.js", "sitemap.xml", "robots.txt", "css", "js", "assets",
        "price-list", "bridal", "services", "offers", "contact"]
PATHS = r"(assets/|css/|js/|site\.config\.js|services/|price-list/|bridal/|offers/|contact/|#)"

if os.path.exists(DIST):
    shutil.rmtree(DIST)
os.makedirs(DIST)
for item in SHIP:
    src = os.path.join(ROOT, item)
    dst = os.path.join(DIST, item)
    (shutil.copytree if os.path.isdir(src) else shutil.copy2)(src, dst)

changed = 0
for dirpath, _, files in os.walk(DIST):
    for fn in files:
        if not fn.endswith((".html", ".js", ".css")):
            continue
        p = os.path.join(dirpath, fn)
        s = open(p, encoding="utf-8").read()
        o = s
        if base != "/":
            s = re.sub(r'(?<=["\'(])/' + PATHS, base + r"\1", s)      # "/css/…", '/assets/…', (/assets/…
            s = re.sub(r'href="/"', f'href="{base}"', s)               # home links
            s = s.replace('["Home", "/"', f'["Home", "{base}"')
        if preview and fn.endswith(".html"):
            s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">', 1)
        if s != o:
            open(p, "w", encoding="utf-8").write(s)
            changed += 1

if preview:
    open(os.path.join(DIST, "robots.txt"), "w").write("User-agent: *\nDisallow: /\n")
open(os.path.join(DIST, ".nojekyll"), "w").close()
print(f"dist/ built for base {base} ({'preview, noindex' if preview else 'production'}): {changed} files rewritten")
