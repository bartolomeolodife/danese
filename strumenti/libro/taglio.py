"""Taglio del libro 3D (19/12/2026, Barto): ricava dalle pagine in libro/hd il bordo esterno di ogni foglio,
così sul lato del libro si vedono le sezioni colorate come nella copia stampata.
Uscita: libro/taglio.png, larghezza = altezza della pagina (512 px, dalla testa al piede),
una riga per foglio (0 = copertina, 1..102 = fogli interni, 103 = quarta), ripetuta 4 volte.
Si rifà dopo aggiorna_libro.py:  python3 strumenti/libro/taglio.py"""
from PIL import Image
import os
D = os.path.join(os.path.dirname(__file__), '..', '..', 'libro')
NP, H, REP = 204, 512, 4
rows = [[(255, 255, 255)] * H]                      # copertina
def col(f, x):
    im = Image.open(os.path.join(D, 'hd', f'{f:03d}.jpg')).convert('RGB')
    w = im.width
    xs = [w - 1 - x - k for k in range(3)] if x == 'r' else [k + 1 for k in range(3)]
    im = im.resize((w, H), Image.BILINEAR)
    return [tuple(sum(im.getpixel((xx, y))[c] for xx in xs) // 3 for c in range(3)) for y in range(H)]
def colr(f): 
    im = Image.open(os.path.join(D, 'hd', f'{f:03d}.jpg')).convert('RGB').resize((1000, H), Image.BILINEAR)
    return im
for l in range(1, NP // 2 + 1):
    r = Image.open(os.path.join(D, 'hd', f'{2*l+1:03d}.jpg')).convert('RGB').resize((1000, H), Image.BILINEAR)
    v = Image.open(os.path.join(D, 'hd', f'{2*l+2:03d}.jpg')).convert('RGB').resize((1000, H), Image.BILINEAR)
    row = []
    for y in range(H):
        ps = [r.getpixel((x, y)) for x in (996, 997, 998)] + [v.getpixel((x, y)) for x in (1, 2, 3)]
        # il bordo tagliato prende il colore più carico tra recto e verso (l'inchiostro arriva al taglio)
        ps.sort(key=lambda p: sum(p))
        row.append(ps[0] if sum(ps[0]) < 700 else tuple(sum(p[c] for p in ps) // len(ps) for c in range(3)))
    rows.append(row)
rows.append([(255, 255, 255)] * H)                  # quarta
out = Image.new('RGB', (H, len(rows) * REP))
for i, row in enumerate(rows):
    for k in range(REP):
        for y, p in enumerate(row): out.putpixel((y, i * REP + k), p)
out.save(os.path.join(D, 'taglio.png'))
print('taglio.png', out.size)
