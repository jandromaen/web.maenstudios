"""Genera app/pitch/kong-estado/diapos.ts: estado del proyecto web de KONG
(diciembre 2026). Mismo visor y estilos que el resto de /pitch, con el rojo
Aka del branding de KONG como acento.

    python3 scripts/build-kong-estado.py
"""

import json
from pathlib import Path

INK = "#0A0A0A"
AKA = "#D11D1E"
GOHAN = "#F4F0E5"
ANZU = "#F59D4A"
MARCA = "Maen Studios × KONG"
FECHA = "17 de diciembre de 2026"


def sec(body):
    return f'<section style="background:{INK};color:{GOHAN};--rosa:{AKA}">{body}</section>'


def foot(n):
    return f'<div class="foot" style="left:128px;"><span>{MARCA}</span><span class="n">{n:02d}</span></div>'


def eyebrow(t, top=128, left=128, d=0):
    return f'<p class="abs a pm-eyebrow" style="left:{left}px;top:{top}px;color:{ANZU};--d:{d}">{t}</p>'


def titulo(t, top=190, left=128, width=1660, size=64, d=1):
    return (f'<h2 class="abs a disp" style="left:{left}px;top:{top}px;width:{width}px;'
            f'font-size:{size}px;line-height:1.05;--d:{d}">{t}</h2>')


def p(t, left, top, width, size=26, d=2, cls="soft", extra=""):
    return (f'<p class="abs a {cls}" style="left:{left}px;top:{top}px;width:{width}px;'
            f'font-size:{size}px;line-height:1.4;{extra}--d:{d}">{t}</p>')


def pill(estado):
    estilos = {
        "Hecho": f"background:{GOHAN};color:{INK};border:2px solid {GOHAN}",
        "En curso": f"background:{AKA};color:{GOHAN};border:2px solid {AKA}",
        "Pendiente de KONG": f"background:transparent;color:{ANZU};border:2px solid {ANZU}",
        "Siguiente": "background:transparent;color:#B9B6B1;border:2px solid #55534F",
    }
    return (f'<span style="display:inline-block;padding:8px 18px;border-radius:30px;font-size:18px;font-weight:700;'
            f'letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;{estilos[estado]}">{estado}</span>')


slides = []
n = 0


def add(id_, tit, html):
    slides.append({"id": id_, "titulo": tit, "html": html})


# 1. Portada
n += 1
add("portada", "KONG · Estado de la web", sec(
    '<img class="abs a" src="/pitch/kong/portada.jpg" alt="" style="left:1180px;top:120px;width:560px;height:840px;'
    'object-fit:cover;border-radius:20px;--d:1">'
    + eyebrow("Proyecto web · Estado", top=170)
    + '<img class="abs a" src="/pitch/kong/logo-kong.png" alt="KONG Japanese Kitchen &amp; Bar" '
    'style="left:128px;top:360px;width:600px;--d:1">'
    + p("Así va vuestra web", 128, 640, 1000, size=40, d=2, cls="", extra="font-weight:800;")
    + p(FECHA, 128, 710, 1000, size=28, d=3)
))

# 2. En una línea
n += 1
datos = [("7", "páginas diseñadas", "Home, La casa, Omakase, Carta, Record Bar, Grupos y eventos y Reservas."),
         ("2", "versiones", "Escritorio y móvil, con el branding de KONG."),
         ("15/02", "publicación", "Fecha objetivo para tener la web final online.")]
dh = ""
for i, (v, k, t) in enumerate(datos):
    x = 128 + i * 560
    dh += (f'<div class="abs pm-card pop" style="left:{x}px;top:380px;width:528px;height:400px;--d:{i}"></div>'
           f'<p class="abs a disp" style="left:{x + 40}px;top:420px;font-size:96px;line-height:1;color:{AKA};--d:{i + 1}">{v}</p>'
           f'<p class="abs a" style="left:{x + 40}px;top:540px;font-size:30px;font-weight:800;--d:{i + 1}">{k}</p>'
           f'<p class="abs a soft" style="left:{x + 40}px;top:600px;width:450px;font-size:24px;line-height:1.4;--d:{i + 2}">{t}</p>')
add("resumen", "En una línea", sec(
    eyebrow("En una línea")
    + titulo("El primer diseño de la web está listo", size=60)
    + dh + foot(n)
))

# 3. Fases
n += 1
fases = [
    ("1", "Captación de dominios", "kongbarcelona.com está libre. Falta comprarlo.", "Pendiente de KONG"),
    ("2", "Conceptualización y branding", "Concepto, tono y sistema visual con el logo nuevo.", "Hecho"),
    ("3", "Diseño web", "Primera versión de las 7 páginas, en escritorio y móvil.", "En curso"),
    ("4", "SEO y copywriting", "Textos finales y posicionamiento en Google.", "Siguiente"),
    ("5", "Programación y publicación", "Web de prueba navegable. Versión final antes del 15/02.", "En curso"),
    ("6", "Mantenimiento y newsletter", "Desde la publicación, cada mes.", "Siguiente"),
]
fh = ""
for i, (num, nom, txt, est) in enumerate(fases):
    y = 300 + i * 108
    fh += (f'<div class="abs a" style="left:128px;top:{y}px;width:1664px;height:92px;border-top:1px solid rgba(244,240,229,.2);--d:{1 + i * .25:.2f}"></div>'
           f'<p class="abs a disp" style="left:128px;top:{y + 22}px;font-size:40px;line-height:1;color:{AKA};--d:{1 + i * .25:.2f}">{num}</p>'
           f'<p class="abs a" style="left:210px;top:{y + 24}px;font-size:30px;font-weight:800;--d:{1 + i * .25:.2f}">{nom}</p>'
           f'<p class="abs a soft" style="left:830px;top:{y + 28}px;width:640px;font-size:23px;--d:{1 + i * .25:.2f}">{txt}</p>'
           f'<div class="abs a" style="left:1500px;top:{y + 22}px;--d:{1 + i * .25:.2f}">{pill(est)}</div>')
add("fases", "Fases", sec(eyebrow("Dónde estamos") + titulo("Fase 3 · Diseño web, en curso", size=60) + fh + foot(n)))

# 4. Hecho
n += 1
hechos = [("Estructura de la web", "7 páginas y un menú corto, con el botón de reserva siempre visible."),
          ("Diseño con vuestro branding", "Logo, colores, tipografías y fotografía de la propuesta 2."),
          ("Versión móvil", "Pensada para reservar desde el móvil, que es por donde más se reserva."),
          ("Web de prueba navegable", "Para recorrerla como si estuviera publicada."),
          ("Reservas con CoverManager", "La página de reservas está preparada para conectar vuestro módulo."),
          ("Lista de espera y eventos", "Captación de emails para la apertura y formulario para grupos.")]
hh = ""
for i, (t, d) in enumerate(hechos):
    x, y = 128 + (i % 3) * 560, 330 + (i // 3) * 290
    hh += (f'<div class="abs a" style="left:{x}px;top:{y}px;width:520px;border-top:2px solid {AKA};padding-top:24px;--d:{1 + i * .3:.1f}">'
           f'<p style="margin:0 0 12px;font-size:30px;font-weight:800">{t}</p>'
           f'<p class="soft" style="margin:0;font-size:23px;line-height:1.4">{d}</p></div>')
add("hecho", "Lo que ya está hecho", sec(eyebrow("Lo que ya está hecho") + titulo("De la idea a una web navegable", size=60) + hh + foot(n)))

# 5. El diseño
n += 1
btn = lambda href, t, prim: (f'<a href="{href}" target="_blank" rel="noopener" style="display:inline-block;padding:20px 34px;'
                              f'font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;'
                              f'{"background:" + AKA + ";color:" + GOHAN if prim else "border:2px solid " + GOHAN + ";color:" + GOHAN}">{t}</a>')
add("diseno", "El primer diseño", sec(
    eyebrow("El primer diseño")
    + titulo("Echadle un vistazo", size=60)
    + '<img class="abs a" src="/pitch/kong-web/img/hero.jpg" alt="" style="left:860px;top:300px;width:930px;height:580px;'
    'object-fit:cover;border-radius:16px;--d:1">'
    + '<img class="abs a" src="/pitch/kong/logo-kong.png" alt="" style="left:920px;top:360px;width:220px;--d:2">'
    + p("Os pasamos el diseño en PDF y la web de prueba para recorrerla. Es una versión provisional: "
        "las fotos y algunos textos y precios se completarán con vosotros.", 128, 320, 660, size=27, d=2)
    + f'<div class="abs a" style="left:128px;top:560px;display:flex;flex-direction:column;gap:20px;align-items:flex-start;--d:3">'
    + btn("/pitch/kong/KONG_Diseno_web_v1.pdf", "Ver el diseño (PDF)", True)
    + btn("/pitch/kong-web/index.html", "Recorrer la web de prueba", False)
    + "</div>" + foot(n)
))

# 6. Necesitamos
n += 1
nec = ["Comprar el dominio kongbarcelona.com y darnos acceso",
       "Confirmar el dominio principal: kongbarcelona.com o kong.barcelona",
       "Correo: si queréis Gmail con vuestro dominio y qué buzones",
       "Alta en CoverManager y el identificador del módulo de reservas",
       "Dirección, días y horario, teléfono y email",
       "Precios de omakase y de The Kong Table",
       "Carta provisional con platos y precios",
       "Retratos del equipo y nombre del chef ejecutivo",
       "Idiomas de la web: castellano, inglés y catalán"]
lista = lambda items, x, d: (f'<div class="abs a" style="left:{x}px;top:320px;width:800px;font-size:25px;line-height:1.35;--d:{d}">'
                             + "".join(f'<p style="margin:0 0 22px;padding-left:44px;text-indent:-44px"><span style="display:inline-block;width:22px;height:22px;'
                                       f'margin-right:22px;border:2px solid {AKA};border-radius:6px;vertical-align:-3px;text-indent:0"></span>{t}</p>' for t in items)
                             + "</div>")
add("necesitamos", "Lo que necesitamos", sec(
    eyebrow("Para seguir avanzando") + titulo("Lo que necesitamos de vosotros", size=60)
    + lista(nec[:5], 128, 2) + lista(nec[5:], 990, 3) + foot(n)))

# 7. Próximos pasos
n += 1
pasos = [("Esta semana", "Vuestro feedback sobre el diseño y los datos pendientes."),
         ("Enero", "Textos finales y SEO, versión móvil definitiva, dominio y correo conectados."),
         ("Febrero", "Programación final, reservas con CoverManager y pruebas."),
         ("Antes del 15/02", "Web publicada en vuestro dominio, lista para el teasing.")]
ph = ""
for i, (k, t) in enumerate(pasos):
    x = 128 + i * 420
    ph += (f'<div class="abs a" style="left:{x}px;top:420px;width:12px;height:12px;border-radius:50%;background:{AKA if i == 3 else GOHAN};--d:{1 + i * .4:.1f}"></div>'
           f'<p class="abs a" style="left:{x}px;top:460px;font-size:30px;font-weight:800;color:{AKA if i == 3 else GOHAN};--d:{1 + i * .4:.1f}">{k}</p>'
           f'<p class="abs a soft" style="left:{x}px;top:516px;width:360px;font-size:23px;line-height:1.4;--d:{1.2 + i * .4:.1f}">{t}</p>')
add("proximos", "Próximos pasos", sec(
    eyebrow("Próximos pasos") + titulo("Hasta la publicación", size=60)
    + '<div class="abs a" style="left:128px;top:425px;width:1664px;height:2px;background:rgba(244,240,229,.25);--d:1"></div>'
    + ph
    + p("Fechas orientativas sobre una apertura prevista entre febrero y marzo de 2027.", 128, 760, 1600, size=21, d=3, cls="muted")
    + foot(n)))

# 8. Cierre
n += 1
add("cierre", "Gracias", sec(
    '<img class="abs a" src="/pitch/kong/cierre.jpg" alt="" style="left:1220px;top:140px;width:560px;height:800px;object-fit:cover;border-radius:20px;--d:1">'
    + eyebrow("Gracias")
    + titulo("Seguimos<br>avanzando", top=260, width=960, size=80)
    + p("Cualquier comentario sobre el diseño, nos lo pasáis y lo aplicamos en la siguiente versión.", 128, 500, 900, size=30, d=2)
    + '<div class="abs a" style="left:128px;top:720px;font-size:28px;line-height:1.5;--d:3">'
    '<p style="font-weight:800">Maen Studios</p>'
    '<p><a href="mailto:jandro@maenstudios.com" style="color:inherit">jandro@maenstudios.com</a> · +34 688 629 688</p></div>'
    + foot(n)))

out = Path("app/pitch/kong-estado/diapos.ts")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text("/**\n * KONG · estado del proyecto web. Generado con scripts/build-kong-estado.py.\n */\n\n"
               'import type { DiapoHtml } from "../maen-plan-100k/diapos";\n\n'
               "export const DIAPOS: DiapoHtml[] = " + json.dumps(slides, ensure_ascii=False, indent=2) + ";\n")
print(f"{len(slides)} diapositivas → {out}")
