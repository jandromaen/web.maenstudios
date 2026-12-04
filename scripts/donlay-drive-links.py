"""
Pone (o actualiza) el botón de Drive debajo de la publicación de cada día del
calendario de Don Lay de un mes, con los enlaces de scripts/data/donlay-<mes>-drive.json.

Uso: python3 scripts/donlay-drive-links.py diciembre

Toca solo el botón: el resto de cada diapositiva (fotos, copy, horas) se queda
como está, también lo que se haya editado a mano en diapos.ts.
"""
import json, pathlib, re, sys, html

RAIZ = pathlib.Path(__file__).resolve().parent.parent
mes = sys.argv[1]
enlaces = json.loads((RAIZ / f"scripts/data/donlay-{mes}-drive.json").read_text())
p = RAIZ / f"app/pitch/donlay-calendario/{mes}/diapos.ts"
s = p.read_text()
i, j = s.index("= [") + 2, s.rindex("]") + 1
diapos = json.loads(s[i:j])
SANS = "'Inter DL', Inter, Arial, sans-serif"

for d in diapos:
    if d["id"] not in enlaces:
        continue
    h = re.sub(r'<p data-boton-drive[^>]*>.*?</p>', "", d["html"], flags=re.S)
    m = re.search(r'data-horas="[^"]*" style="position:absolute;left:(\d+)px', h)
    if not m:
        continue
    izq = m.group(1)
    tipo = "VÍDEO" if 'data-tipo="reel"' in h else "FOTOS"
    url = enlaces[d["id"]].strip()
    base = (f'position:absolute;left:{izq}px;top:992px;font-family:{SANS};font-size:15px;font-weight:600;'
            'letter-spacing:2px;line-height:1;padding:12px 20px;white-space:nowrap')
    if url:
        boton = (f'<p data-boton-drive style="{base};background:#1D1D1B;color:#F6F0E8">'
                 f'<a data-drive="{d["id"]}" href="{html.escape(url, quote=True)}" target="_blank" rel="noopener noreferrer" '
                 f'style="color:#F6F0E8;text-decoration:none">VER {tipo} EN DRIVE →</a></p>')
    else:
        boton = (f'<p data-boton-drive style="{base};border:1.5px dashed rgba(29,29,27,0.35);color:rgba(29,29,27,0.45)">'
                 f'{tipo} EN DRIVE · ENLACE POR AÑADIR</p>')
    h = h.replace("\n</section>", boton + "\n</section>", 1) if "\n</section>" in h else h.replace("</section>", boton + "</section>", 1)
    d["html"] = h

p.write_text(s[:i] + json.dumps(diapos, ensure_ascii=False, indent=2) + s[j:])
print(sum(1 for v in enlaces.values() if v.strip()), "enlaces de", len(enlaces))
