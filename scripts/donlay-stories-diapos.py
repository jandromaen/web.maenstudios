"""Inserta (o rehace) las diapositivas de stories en el calendario de Don Lay.

Lee scripts/data/donlay-<mes>-stories.json y mete, antes de la diapositiva de cierre,
una portada de stories y diapositivas de hasta 5 stories, ordenadas por día (un día
nunca se parte entre dos diapositivas). Uso: python3 scripts/donlay-stories-diapos.py diciembre
"""
import json, re, sys
mes = sys.argv[1]
ruta = f"app/pitch/donlay-calendario/{mes}/diapos.ts"
src = open(ruta).read()
cab, cuerpo = src.split("export const DIAPOS: DiapoHtml[] = ", 1)
diapos = json.loads(cuerpo.strip().rstrip(";"))
diapos = [d for d in diapos if not d["id"].startswith("stories")]
rows = json.load(open(f"scripts/data/donlay-{mes}-stories.json"))

INTER = "'Inter DL', Inter, Arial, sans-serif"; SELF = "'Self Modern DL', Georgia, serif"
ROJO, NEGRO, CREMA = "#79242F", "#1D1D1B", "#F6F0E8"
CORTO = {"Lunes": "Lun", "Martes": "Mar", "Miércoles": "Mié", "Jueves": "Jue", "Viernes": "Vie", "Sábado": "Sáb", "Domingo": "Dom"}

def barra(sub):
    return (f'<p style="position:absolute;left:72px;top:40px;width:700px;font-size:22px;line-height:1.2">Don Lay · Stories de Instagram</p>'
            f'<img src="/pitch/donlay-calendario/icono-rojo.svg" alt="" style="position:absolute;left:921px;top:36px;width:78px;height:35px;object-fit:contain">'
            f'<p style="position:absolute;right:72px;top:40px;width:700px;text-align:right;font-size:22px;line-height:1.2">{sub}</p>'
            f'<div style="position:absolute;left:72px;right:72px;top:96px;height:1px;background:rgba(29,29,27,0.22)"></div>')

def seccion(id_, inner):
    return f'<section id="{id_}" style="background:{CREMA};color:{NEGRO};font-family:{INTER};font-weight:400">\n{inner}\n</section>'

# agrupar por días, máx. 5 stories por diapositiva
dias = {}
for r in rows: dias.setdefault(r["dia"], []).append(r)
grupos, g = [], []
for d, ss in dias.items():
    if len(g) + len(ss) > 5: grupos.append(g); g = []
    g += ss
if g: grupos.append(g)

nav = sum(r["tipo"] == "Navidad" for r in rows)
portada = seccion("stories", barra("Diciembre 2026") +
    f'<div style="position:absolute;left:72px;top:250px;width:900px;display:flex;flex-direction:column;gap:28px">'
    f'<p style="font-size:22px;letter-spacing:4px;text-transform:uppercase;color:rgba(29,29,27,0.65)">@donlayrestaurante · stories</p>'
    f'<h2 style="font-family:{SELF};font-weight:700;font-size:96px;line-height:1">Stories de <span style="color:{ROJO}">diciembre</span></h2>'
    f'<p style="font-size:28px;line-height:1.5;color:rgba(29,29,27,0.8)">Una story al día del {rows[0]["dia"]} al {rows[-1]["dia"]}, ordenadas por fecha. '
    f'Los días marcados con <b style="color:{ROJO}">+ Navidad</b> suman una story de la campaña festiva ({nav} en total). '
    f'Los fines de semana no llevan enlace de reservas, sino «Llámanos» o «Contáctanos».</p>'
    f'<p style="font-size:22px;letter-spacing:3px;text-transform:uppercase;color:rgba(29,29,27,0.6)">{len(rows)} stories · {len(dias)} días</p></div>'
    + "".join(f'<img src="{r["img"]}" alt="" style="position:absolute;left:{1080+i*150}px;top:{300+(i%2)*60}px;width:270px;height:480px;object-fit:cover;border-radius:14px;box-shadow:0 18px 40px rgba(29,29,27,0.25)">'
              for i, r in enumerate([rows[3], rows[10], rows[26 if len(rows) > 26 else -1], rows[-1]]))
)
nuevas = [{"id": "stories", "titulo": "Stories de diciembre", "html": portada}]

W, H, GAP = 300, 533, 60
for gi, g in enumerate(grupos):
    total = len(g) * W + (len(g) - 1) * GAP; x0 = (1920 - total) // 2
    a, b = g[0]["dia"], g[-1]["dia"]
    rango = f"{a}" if a == b else f"{a} – {b}"
    inner = barra(f"Stories · {rango} diciembre")
    inner += f'<h2 style="position:absolute;left:72px;top:130px;width:1776px;font-family:{SELF};font-weight:700;font-size:54px;line-height:1">Stories <span style="color:{ROJO};font-style:italic;font-weight:400">{rango} de diciembre</span></h2>'
    for i, r in enumerate(g):
        x = x0 + i * (W + GAP); finde = r["semana"] in ("Sábado", "Domingo")
        etiqueta = f'{CORTO[r["semana"]]} {r["dia"]}' + (f' · {r["n"]}/{r["total"]}' if r["total"] > 1 else "")
        color_tipo = ROJO if r["tipo"] == "Navidad" else "rgba(29,29,27,0.55)"
        inner += (f'<img src="{r["img"]}" alt="{r["titulo"]}" style="position:absolute;left:{x}px;top:240px;width:{W}px;height:{H}px;object-fit:cover;border-radius:14px;box-shadow:0 14px 34px rgba(29,29,27,0.18)">'
                  f'<div style="position:absolute;left:{x}px;top:{240+H+26}px;width:{W}px;display:flex;flex-direction:column;gap:8px">'
                  f'<p style="font-family:{SELF};font-weight:700;font-size:34px;line-height:1;color:{NEGRO if finde else ROJO}">{etiqueta}</p>'
                  f'<p style="font-size:15px;letter-spacing:2.5px;text-transform:uppercase;color:{color_tipo}">{"Navidad" if r["tipo"]=="Navidad" else "Story diaria"}{" · finde" if finde else ""}</p>'
                  f'<p style="font-size:21px;line-height:1.3;font-weight:600">{r["titulo"]}</p>'
                  f'<p style="font-size:17px;line-height:1.3;color:rgba(29,29,27,0.65)">Botón: {r["boton"]}</p></div>')
    nuevas.append({"id": f"stories-{gi+1:02d}", "titulo": f"Stories {rango}", "html": seccion(f"stories-{gi+1:02d}", inner)})

k = next(i for i, d in enumerate(diapos) if d["id"] == "cierre")
diapos[k:k] = nuevas
open(ruta, "w").write(cab + "export const DIAPOS: DiapoHtml[] = " + json.dumps(diapos, ensure_ascii=False, indent=2) + ";\n")
print(len(nuevas), "diapositivas de stories;", [n["titulo"] for n in nuevas])
