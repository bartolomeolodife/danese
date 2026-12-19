"""Tagli del libro 3D (19/12/2026, Barto): dal bordo di ogni foglio in libro/hd.
- taglio.png: taglio esterno (sezioni colorate come nella copia stampata)
- testa.png, piede.png: tagli in alto e in basso (solo i filetti delle pagine a colore pieno, niente bande)
Larghezza 512 = lungo il bordo; una riga per foglio (0 = copertina, 1..102 fogli, 103 = quarta), ripetuta 4 volte;
ogni foglio ha una leggera variazione di bianco, così il taglio sembra fatto di pagine.
Si rifà dopo aggiorna_libro.py:  python3 strumenti/libro/taglio.py"""
from PIL import Image
import os, random
D = os.path.join(os.path.dirname(__file__), '..', '..', 'libro')
NP, N, REP = 204, 512, 4
random.seed(7); SH = [1.0] + [random.uniform(.9, 1.0) for _ in range(NP // 2)] + [1.0]
def load(f): return Image.open(os.path.join(D, 'hd', f'{f:03d}.jpg')).convert('RGB')
def pick(ps):
    ps = sorted(ps, key=sum)
    return ps[0] if sum(ps[0]) < 700 else tuple(sum(p[c] for p in ps) // len(ps) for c in range(3))
out = {k: [[(255, 255, 255)] * N] for k in ('taglio', 'testa', 'piede')}
for l in range(1, NP // 2 + 1):
    r, v = load(2 * l + 1), load(2 * l + 2); w, h = r.size
    rs, vs = r.resize((w, N)), v.resize((w, N))
    out['taglio'].append([pick([rs.getpixel((x, y)) for x in (w - 4, w - 3, w - 2)] + [vs.getpixel((x, y)) for x in (1, 2, 3)]) for y in range(N)])
    for k, yy in (('testa', (1, 2, 3)), ('piede', (h - 4, h - 3, h - 2))):
        rw, vw = r.resize((N, h)), v.resize((N, h))
        # u = dal dorso al taglio esterno: sul recto il dorso è a sinistra, sul verso a destra
        out[k].append([pick([rw.getpixel((x, y)) for y in yy] + [vw.getpixel((N - 1 - x, y)) for y in yy]) for x in range(N)])
for k in out:
    out[k].append([(255, 255, 255)] * N)
    rows = out[k]; im = Image.new('RGB', (N, len(rows) * REP))
    for i, row in enumerate(rows):
        f = SH[i]
        for j in range(REP):
            for x, p in enumerate(row): im.putpixel((x, i * REP + j), tuple(int(c * f) for c in p))
    im.save(os.path.join(D, k + '.png')); print(k, im.size)
