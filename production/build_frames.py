"""Grade + slice the master film into scroll frames.
desktop: every frame, 1920w WebP; mobile: every 2nd frame, 960w WebP. Also writes static hero + poster."""
import glob, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from grade import grade
GRADE = os.environ.get("GRADE", "0") == "1"   # dark film used the crimson grade; the light film needs none
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sorted(glob.glob(os.path.join(ROOT, "production/tmpframes/f_*.png")))
D = os.path.join(ROOT, "assets/frames/desktop"); M = os.path.join(ROOT, "assets/frames/mobile")
def work(i):
    im = Image.open(SRC[i]).convert("RGB"); im = grade(im) if GRADE else im
    im.resize((1920, 1080), Image.LANCZOS).save(f"{D}/{i+1:04d}.webp", quality=62, method=5)
    if i % 2 == 0:
        im.resize((960, 540), Image.LANCZOS).save(f"{M}/{i//2+1:04d}.webp", quality=60, method=5)
    return i
if __name__ == "__main__":
    with ProcessPoolExecutor() as ex: list(ex.map(work, range(len(SRC)), chunksize=8))
    last = Image.open(SRC[-1]).convert("RGB"); first = Image.open(SRC[0]).convert("RGB")
    if GRADE: last, first = grade(last), grade(first)
    last.resize((1920,1080), Image.LANCZOS).save(os.path.join(ROOT,"assets/img/hero-static.webp"), quality=70)
    first.resize((1920,1080), Image.LANCZOS).save(os.path.join(ROOT,"assets/img/poster.webp"), quality=66)
    print("desktop", len(os.listdir(D)), "mobile", len(os.listdir(M)))
