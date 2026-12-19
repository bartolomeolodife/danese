"""Pagine vere dentro il libro 3D quando i fogli si aprono (19/12/2026, Barto).
Un'immagine sola (libro/fogli.jpg) con 56 pagine piccole, 8 colonne x 7 righe da 256 px: la cella i è il recto
del primo foglio del fascio i (i = 0 in basso, 55 in alto), con la stessa formula di libro.js:
lt = 1 + floor((NL-1)*(NF-1-i)/NF), file hd/(2*lt+1). Si rifà dopo aggiorna_libro.py."""
from PIL import Image
import os
D = os.path.join(os.path.dirname(__file__), '..', '..', 'libro')
NL, NF, C, R, S = 103, 56, 8, 7, 256
out = Image.new('RGB', (C * S, R * S), 'white')
for i in range(NF):
    lt = 1 + ((NL - 1) * (NF - 1 - i)) // NF
    im = Image.open(os.path.join(D, 'hd', f'{2 * lt + 1:03d}.jpg')).convert('RGB').resize((S, S), Image.LANCZOS)
    out.paste(im, ((i % C) * S, (i // C) * S))
out.save(os.path.join(D, 'fogli.jpg'), quality=82); print(out.size)
