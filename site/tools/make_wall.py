"""Make the casting wall from the portraits in brand/casting/ (001.jpg … 192.jpg, in wall order).

    media/wall/faces.jpg    one sheet, 24 across and 8 down, 96 × 128 each: what the wall shows
    media/wall/f/NNN.jpg    one picture per face, 360 × 480: loaded when that face is chosen

    python3 tools/make_wall.py      (needs Pillow)
"""
import os
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', '..', 'brand', 'casting'); OUT = os.path.join(HERE, '..', 'media', 'wall')
COLS, ROWS, TW, TH = 24, 8, 96, 128
names = sorted(n for n in os.listdir(SRC) if n.endswith('.jpg'))
assert len(names) == COLS * ROWS, f'{len(names)} portraits, the wall needs {COLS * ROWS}'
os.makedirs(os.path.join(OUT, 'f'), exist_ok=True)
sheet = Image.new('RGB', (COLS * TW, ROWS * TH))
total = 0
for i, name in enumerate(names):
    im = Image.open(os.path.join(SRC, name)).convert('RGB')
    sheet.paste(im.resize((TW, TH), Image.LANCZOS), ((i % COLS) * TW, (i // COLS) * TH))
    one = os.path.join(OUT, 'f', name)
    im.resize((360, 480), Image.LANCZOS).save(one, quality=80, progressive=True, optimize=True)
    total += os.path.getsize(one)
sheet.save(os.path.join(OUT, 'faces.jpg'), quality=82, progressive=True, optimize=True)
print('faces.jpg', sheet.size, os.path.getsize(os.path.join(OUT, 'faces.jpg')) // 1024, 'KB ·', len(names), 'single faces', total // 1024, 'KB')
