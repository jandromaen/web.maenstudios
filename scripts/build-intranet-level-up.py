"""Genera app/intranet/level-up/guiones.ts a partir de los guiones de la
presentación de propuestas (scripts/build-level-up-propuestas.py).

Así la intranet y la presentación nunca se desincronizan: si cambia un guion,
se edita el script de propuestas y se vuelven a ejecutar los dos.

    python3 scripts/build-intranet-level-up.py
"""

import json
import re
import runpy
from pathlib import Path

g = runpy.run_path("scripts/build-level-up-propuestas.py")


def limpio(s):
    return re.sub(r"<[^>]+>", "", s or "").strip()


guiones = [
    dict(
        n=i + 1,
        bloque=x["bloque"],
        serie=x["serie"],
        pilar=x["pilar"],
        objetivo=x["obj"],
        titulo=x["port"],
        gancho=limpio(x["gancho"]),
        cierre=limpio(x["cierre"]),
        lugar=limpio(x.get("lugar_txt", "")),
        descripcion=limpio(x["desc"]),
    )
    for i, x in enumerate(g["G"])
]

calendario = [
    dict(semana=t, fechas=f, items=[dict(dia=d, pieza=p) for d, p in items])
    for t, f, items in g["sem"]
]

out = Path("app/intranet/level-up/guiones.ts")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(
    "/**\n * Guiones y calendario de Level Up Workout para la intranet.\n"
    " * Generado con scripts/build-intranet-level-up.py desde los guiones de\n"
    " * scripts/build-level-up-propuestas.py: no se edita a mano.\n */\n\n"
    "export type Guion = { n: number; bloque: string; serie: string; pilar: string; objetivo: string;\n"
    "  titulo: string; gancho: string; cierre: string; lugar: string; descripcion: string };\n"
    "export type Semana = { semana: string; fechas: string; items: { dia: string; pieza: string }[] };\n\n"
    "export const GUIONES: Guion[] = "
    + json.dumps(guiones, ensure_ascii=False, indent=2)
    + ";\n\nexport const CALENDARIO: Semana[] = "
    + json.dumps(calendario, ensure_ascii=False, indent=2)
    + ";\n",
    encoding="utf-8",
)
print(len(guiones), "guiones ·", sum(len(s["items"]) for s in calendario), "publicaciones en calendario")
