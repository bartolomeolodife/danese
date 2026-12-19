"""Dorso del libro 3D (19/12/2026, Barto, dalla foto della copia stampata).
Prende scritta e logo dal PDF del dorso (11,5 x 150 mm, file della stampa) e li rimette su un dorso largo 17,5 mm
come quello stampato: scritta «ANALISI DANESE MILANO 2026» dall'alto verso il basso, dal 12,3% al 37,2% dell'altezza;
logo diritto in basso, a 4,9% dal piede; tutto centrato. Lettere alte 2,8 mm come nella stampa. Il file esce ruotato di 180° (così lo legge libro.js).
python3 strumenti/libro/dorso.py dorso_11-5x150mm_senza_abbondanze.pdf"""
import sys, os, pymupdf
from PIL import Image
pdf = sys.argv[1]
pix = pymupdf.open(pdf)[0].get_pixmap(dpi=900); tmp = '/tmp/_dorso.png'; pix.save(tmp)
im = Image.open(tmp).convert('RGB'); W, H = im.size
def part(y0, y1):
    c = im.crop((0, int(y0 * H), W, int(y1 * H))); b = c.convert('L').point(lambda v: 255 - v).getbbox(); return c.crop(b)
text, logo = part(.09, .37), part(.9, .98)
# nella copia stampata la scritta è più alta (2,8 mm invece di 1,9) a parità di lunghezza: misurata sulla foto
text = text.resize((round(text.width * 1.45), text.height), Image.LANCZOS)
NW = round(H * 17.5 / 150); out = Image.new('RGB', (NW, H), (255, 255, 255))
out.paste(text, ((NW - text.width) // 2, round(.123 * H)))
out.paste(logo, ((NW - logo.width) // 2, round(H * (1 - .049)) - logo.height))
out = out.resize((round(NW * 2400 / H), 2400), Image.LANCZOS).rotate(180)
out.save(os.path.join(os.path.dirname(__file__), '..', '..', 'libro', 'dorso.jpg'), quality=92); print(out.size)
