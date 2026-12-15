"""Convert original uploads into responsive WebP sets for the site.
Usage: python3 scripts/images.py <raw_dir>
Raw files are named <uploadId>.<ext>. Output: docs/assets/img/u<id>-<w>.webp + manifest.json
"""
import json, os, sys
from PIL import Image, ImageOps

RAW = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'docs', 'assets', 'img')
os.makedirs(OUT, exist_ok=True)
data = os.path.join(os.path.dirname(__file__), '..', 'src', 'data')
flats = json.load(open(os.path.join(data, 'flats.json')))
parks = json.load(open(os.path.join(data, 'parkings.json')))
PLANS = {f[k] for f in flats for k in ('img', 'imgFurniture', 'imgFloor') if f[k]} | {p['img'] for p in parks} | {1108, 1109, 1110, 1111, 1112, 1113, 5413}
HERO = {5970, 5971, 5972, 4523, 5412, 1307, 5983, 5893, 5602, 5964, 5965}

man_path = os.path.join(OUT, 'manifest.json')
manifest = json.load(open(man_path)) if os.path.exists(man_path) else {}
done = 0
for name in sorted(os.listdir(RAW)):
    uid, ext = os.path.splitext(name)
    if not uid.isdigit():
        continue
    uid = int(uid)
    if str(uid) in manifest:
        continue
    try:
        im = Image.open(os.path.join(RAW, name))
        im = ImageOps.exif_transpose(im)
    except Exception as e:
        print('skip', name, e); continue
    is_plan = uid in PLANS
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        if is_plan:
            bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg.convert('RGB')
    else:
        im = im.convert('RGB')
    widths = [600, 1200] if is_plan else ([640, 1280, 2000] if uid in HERO else [640, 1280])
    if uid == 5893: widths = [640, 1280, 2000, 3000]
    w0, h0 = im.size
    made = []
    for w in widths:
        if made and w0 <= made[-1] * 1.15:
            break
        tw = min(w, w0)
        th = round(h0 * tw / w0)
        r = im.resize((tw, th), Image.LANCZOS) if tw != w0 else im
        q = 86 if is_plan else 78
        r.save(os.path.join(OUT, f'u{uid}-{w}.webp'), 'WEBP', quality=q, method=5)
        made.append(w)
    manifest[str(uid)] = {'w': w0, 'h': h0, 'widths': made, 'plan': is_plan}
    done += 1
json.dump(manifest, open(man_path, 'w'))
print('converted', done, 'total', len(manifest))
