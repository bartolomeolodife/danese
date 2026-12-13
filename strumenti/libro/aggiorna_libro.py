"""Aggiorna il libro sfogliabile (libro/) dai PDF esportati da InDesign.

Uso:  python3 strumenti/libro/aggiorna_libro.py INTERNO.pdf COPERTINA.pdf VERSIONE
  INTERNO.pdf   pagine singole 15x15 cm con 5 mm di abbondanza, senza le quattro di copertina
  COPERTINA.pdf un foglio solo: quarta | dorso | prima, con 5 mm di abbondanza
  VERSIONE      es. 2026-12-13a (va in libro.js e in libro/index.html, cosi il browser
                non usa le pagine vecchie)

Scrive libro/hd/001.jpg (prima), 002.jpg (seconda, bianca), 003... (pagine interne),
libro/retro.jpg (quarta) e libro/dorso.jpg (dorso, ruotato di 180 gradi perche la texture
sul tubo del dorso si vede capovolta). Poi aggiorna pages, last e ver in libro.js.
"""
import re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

R = Path(__file__).resolve().parents[2]
LIB = R / 'libro'
PX = 1000 / 150            # pixel per mm: la pagina rifilata (150 mm) diventa 1000 px
DPI = PX * 25.4
BLEED = 5                  # mm
Q = 82


def render(pdf, out, first=None, last=None):
    cmd = ['pdftoppm', '-r', f'{DPI:.3f}', '-png']
    if first: cmd += ['-f', str(first), '-l', str(last)]
    subprocess.run(cmd + [str(pdf), str(out)], check=True)


def crop_mm(im, x0, y0, w, h):
    box = [round(v * PX) for v in (x0, y0, x0 + w, y0 + h)]
    return im.crop(box)


def main(interno, copertina, ver):
    tmp = Path(tempfile.mkdtemp())
    hd = LIB / 'hd'
    for f in hd.glob('*.jpg'):
        f.unlink()

    # copertina: quarta | dorso | prima
    render(copertina, tmp / 'cov')
    cov = Image.open(next(tmp.glob('cov*.png'))).convert('RGB')
    tot = cov.width / PX
    dorso = tot - 2 * BLEED - 300
    print(f'copertina {tot:.1f} mm, dorso {dorso:.1f} mm')
    crop_mm(cov, BLEED, BLEED, 150, 150).resize((1000, 1000)).save(LIB / 'retro.jpg', quality=Q)
    crop_mm(cov, BLEED + 150 + dorso, BLEED, 150, 150).resize((1000, 1000)).save(hd / '001.jpg', quality=Q)
    sp = crop_mm(cov, BLEED + 150, BLEED, dorso, 150)
    sp.resize((max(8, round(dorso * PX)), 1000)).rotate(180).save(LIB / 'dorso.jpg', quality=Q)
    Image.new('RGB', (1000, 1000), 'white').save(hd / '002.jpg', quality=Q)   # seconda di copertina

    # pagine interne
    n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', str(interno)], capture_output=True, text=True).stdout).group(1))
    if n % 2:
        sys.exit(f'le pagine interne sono {n}: devono essere pari')
    for a in range(1, n + 1, 20):
        b = min(n, a + 19)
        d = tmp / f'p{a}'
        d.mkdir()
        render(interno, d / 'p', a, b)
        for f in sorted(d.glob('*.png')):
            k = int(re.search(r'(\d+)\.png$', f.name).group(1))
            im = Image.open(f).convert('RGB')
            page = crop_mm(im, BLEED, BLEED, 150, 150).resize((1000, 1000), Image.LANCZOS)
            page.save(hd / f'{k + 2:03d}.jpg', quality=Q)
            f.unlink()

    # libro.js e index.html
    js = LIB / 'libro.js'
    s = js.read_text()
    s = re.sub(r"pages: \d+, last: \d+", f"pages: {n}, last: {n + 2}", s)
    s = re.sub(r"\d{4}-\d{2}-\d{2}[a-z]", ver, s)
    js.write_text(s)
    ix = LIB / 'index.html'
    ix.write_text(re.sub(r"libro\.js\?v=[^\"']+", f"libro.js?v={ver}", ix.read_text()))
    print(f'{n} pagine interne -> hd/003-{n + 2:03d}.jpg; pages={n}, last={n + 2}, ver={ver}')


if __name__ == '__main__':
    main(Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3])
