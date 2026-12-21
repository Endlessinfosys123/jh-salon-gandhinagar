"""Brand grade: shifts warm gold/orange hues to Jawed Habib crimson (#E3173E family), keeps blacks and neutrals."""
import numpy as np
from PIL import Image

TARGET_HUE = 349/360   # #E3173E
def grade(im, strength=1.0):
    a = np.asarray(im.convert("RGB")).astype(np.float32)/255
    hsv = np.asarray(im.convert("RGB").convert("HSV")).astype(np.float32)/255
    h, s, v = hsv[...,0], hsv[...,1], hsv[...,2]
    # weight: warm hues (red->yellow, 0..65deg) with some saturation
    hd = h*360
    warm = np.clip(1 - np.abs(hd-35)/40, 0, 1) * np.clip((s-0.14)/0.3, 0, 1)
    warm = np.maximum(warm, (hd > 330) * np.clip((s-0.14)/0.3, 0, 1))
    w = warm*strength
    nh = (h*(1-w) + TARGET_HUE*w) % 1.0
    # hue wrap: interpolate via shortest path
    dh = ((TARGET_HUE - h + 0.5) % 1.0) - 0.5
    nh = (h + dh*w) % 1.0
    ns = np.clip(s*(1+0.25*w), 0, 1)
    nv = v*(1-0.12*w)           # deepen so it reads crimson, not pink
    out = Image.fromarray((np.stack([nh,ns,nv],-1)*255).round().astype(np.uint8), "HSV").convert("RGB")
    return out
if __name__ == "__main__":
    import sys
    tiles=[]
    for f in sys.argv[1:]:
        im=Image.open(f).convert("RGB").resize((640,360)); tiles.append((im,grade(im)))
    s=Image.new("RGB",(1300,380*len(tiles)),(40,40,40))
    for i,(g,r) in enumerate(tiles): s.paste(g,(0,i*380)); s.paste(r,(660,i*380))
    s.save("qc/grade-test.jpg",quality=88)
