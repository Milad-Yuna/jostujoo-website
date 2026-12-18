"""Make the site's pictures from the colour frames in brand/frames/.

For every work in src/works.mjs it writes media/frames/<id>.jpg (the frame in full colour, 2000 px on its long side)
and media/frames/s/<id>.jpg (a small copy, 560 px, for the wall of frames on the home page).

    python3 tools/make_media.py      (needs Pillow)
"""
import os, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = os.path.join(HERE, '..', '..', 'brand', 'frames'); OUT = os.path.join(HERE, '..', 'media', 'frames')
ids = re.findall(r"\{ id: '([\w-]+)'", open(os.path.join(HERE, '..', 'src', 'works.mjs'), encoding='utf8').read())
os.makedirs(os.path.join(OUT, 's'), exist_ok=True)
for wid in ids:
    im = Image.open(os.path.join(FRAMES, wid + '.jpg')).convert('RGB'); im.thumbnail((2000, 2000))
    im.save(os.path.join(OUT, wid + '.jpg'), quality=84, progressive=True)
    print(wid, im.size, os.path.getsize(os.path.join(OUT, wid + '.jpg')) // 1024, 'KB')
    im.thumbnail((560, 560)); im.save(os.path.join(OUT, 's', wid + '.jpg'), quality=78, progressive=True)
