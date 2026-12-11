"""
Genera app/pitch/flamencodeleones-rodaje/diciembre/diapos.ts: el plan de
producción del rodaje de Flamenco de Leones del miércoles 16 de diciembre de
2026 (6 reels y 6 carruseles para Navidad, Reyes y enero).

Uso: python3 scripts/build-fdl-rodaje-diciembre.py
"""

import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "app/pitch/flamencodeleones-rodaje/diciembre/diapos.ts"
IMG = "/pitch/flamencodeleones-rodaje"

TILES = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E"
    "%3Cg fill='none' stroke='%23d8b46e' stroke-opacity='.13' stroke-width='1.4'%3E"
    "%3Cpath d='M60 24 96 60 60 96 24 60Z'/%3E%3Cpath d='M60 32 88 60 60 88 32 60Z'/%3E"
    "%3Ccircle cx='0' cy='0' r='16'/%3E%3Ccircle cx='120' cy='0' r='16'/%3E"
    "%3Ccircle cx='0' cy='120' r='16'/%3E%3Ccircle cx='120' cy='120' r='16'/%3E"
    "%3Crect x='.5' y='.5' width='119' height='119'/%3E%3C/g%3E"
    "%3Cg fill='%23d8b46e' fill-opacity='.13'%3E%3Cpath d='M60 46 66 60 60 74 54 60Z'/%3E"
    "%3Cpath d='M46 60 60 54 74 60 60 66Z'/%3E%3C/g%3E%3C/svg%3E"
)


def tiles():
    return f'<div class="tiles" style="position:absolute; inset:0; background-image:url(&quot;{TILES}&quot;);"></div>'


def pie(texto="Maen Studios × Flamenco de Leones"):
    return f'<div class="foot"><p class="logo">Flamenco de Leones</p><p>{texto}</p></div>'


def lista(items):
    return '<ul class="need">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


def etiquetas(fecha, otras):
    t = f'<span class="tag date">{fecha}</span>' + "".join(f'<span class="tag">{o}</span>' for o in otras)
    return f'<div class="tags rise" style="--i:2;">{t}</div>'


DIAPOS = []


def diapo(id_, titulo, html):
    DIAPOS.append({"id": id_, "titulo": titulo, "html": html})


# ── Portada ───────────────────────────────────────────────────────────────
diapo("portada", "Portada", f"""<section id="portada" data-transition="fade">
{tiles()}
<img class="fade" src="{IMG}/ref/035-050.jpg" alt="Referencia: retrato en blanco y negro de una bailaora" style="position:absolute; left:1100px; top:0px; width:820px; height:1080px; object-fit:cover; object-position:50% 35%; --i:0;">
<div style="position:absolute; left:1100px; top:0px; width:320px; height:1080px; background:linear-gradient(90deg, #2a0810, rgba(42,8,16,0));"></div>
<p class="eyebrow" style="position:absolute; left:128px; top:96px;">Maen Studios · Madrid</p>
<div style="position:absolute; left:128px; top:0px; width:900px; height:1080px; display:flex; flex-direction:column; justify-content:center;">
<p class="logo rise" style="font-size:44px; --i:1;">FLAMENCO<br>DE · LEONES</p>
<div class="rule"></div>
<h1 class="rise" style="font-size:112px; --i:2;">Plan de<br>producción</h1>
<p class="lead rise" style="margin-top:36px; width:820px; color:var(--ink); --i:3;">Rodaje del miércoles 16 de diciembre. Lo que necesitamos grabar y fotografiar en un solo día para cerrar Navidad, Reyes y el calendario de enero.</p>
<div class="tags rise" style="margin-top:40px; --i:4;"><span class="tag date">6 reels</span><span class="tag date">6 carruseles</span><span class="tag">Horarios por confirmar</span></div>
</div>
<p style="position:absolute; left:128px; bottom:64px; font-size:22px; color:var(--mute); letter-spacing:0.08em;">Plaza de la Independencia, 4 · Madrid · @flamencodeleones</p>
</section>""")

# ── Palos ─────────────────────────────────────────────────────────────────
palos = [
    ("30%", "Gastronomía", "Reel cinematográfico de cocina, entrevista al chef y carrusel de platos."),
    ("20%", "Eventos y celebraciones", "Villancico, pieza de Reyes, carrusel de Navidad y grupos."),
    ("30%", "La experiencia completa", "Dos reels de la noche entera, de la llegada al aplauso, y el carrusel La experiencia."),
    ("20%", "Personal y artistas", "Retratos fuera del escenario, Del cuadro a la vida y el guitarrista."),
]
cols = "".join(
    f'<div class="palo rise" style="--i:{n + 3};"><p class="pct">{p}</p><h3>{t}</h3><p>{d}</p></div>'
    for n, (p, t, d) in enumerate(palos)
)
diapo("palos", "Cómo se reparte el contenido", f"""<section id="palos" class="alt" data-transition="fade">
{tiles()}
<p class="eyebrow rise" style="--i:0;">El reparto</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Cómo se reparte el contenido</h2>
<p class="lead rise" style="width:1400px; margin-top:24px; --i:2;">Seis vídeos como máximo y fotos para seis carruseles. Gastronomía y experiencia completa llevan el peso, con dos reels cada una; la entrevista al chef se queda porque es lo que mejor ha funcionado.</p>
<div class="palos" style="margin-top:72px;">{cols}</div>
{pie()}
</section>""")

# ── Índice ────────────────────────────────────────────────────────────────
reels_idx = [
    ("Villancico en el patio", "24 dic"),
    ("A ti, que todavía no sé quién eres", "Reyes"),
    ("La cocina, en clave de cine", "Enero"),
    ("Entrevista al chef en cocina", "Enero"),
    ("Una noche en Flamenco de Leones", "Agencias"),
    ("La noche desde la mesa", "Enero"),
]
cars_idx = [
    ("Navidad y Reyes en blanco y negro", "27-30 dic"),
    ("Retratos fuera del escenario", "Enero"),
    ("Del cuadro a la vida", "Enero"),
    ("El guitarrista", "Enero"),
    ("La mesa de Leones", "Enero"),
    ("La experiencia / The experience", "Agencias"),
]


def filas(xs):
    return "".join(f'<div class="fila"><b>{i + 1:02d} · {t}</b><span>{f}</span></div>' for i, (t, f) in enumerate(xs))


diapo("indice", "Lo que sale del día", f"""<section id="indice" data-transition="fade">
<p class="eyebrow rise" style="--i:0;">De un solo día</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Seis reels y seis carruseles</h2>
<div style="display:grid; grid-template-columns:1fr 1fr; gap:120px; margin-top:64px;">
<div class="rise" style="--i:2;"><p class="col-t">Vídeo</p>{filas(reels_idx)}</div>
<div class="rise" style="--i:3;"><p class="col-t">Fotografía</p>{filas(cars_idx)}</div>
</div>
{pie()}
</section>""")

# ── Reels ─────────────────────────────────────────────────────────────────
REELS = [
    dict(
        id="reel-1", refs=[("016-011.jpg","Zambomba en un patio andaluz"),("016-012.jpg","Celebración entre compañeros"),("016-014.jpg","Patio con azulejos y macetas")], n="Reel 1", titulo="Villancico en el patio", img="villancico.jpg",
        alt="Artistas compartiendo un momento entre compañeros", pie="Referencia de tono: un momento entre compañeros",
        fecha="24 dic", tags=["Eventos", "Edición urgente"],
        texto="Un villancico tradicional tipo zambomba jerezana, más celebración entre compañeros que actuación. Arranca con los artistas llegando, una voz sola a la que se suman palmas, guitarra y el resto, y termina con todos cantando y la felicitación a cámara.",
        need=[
            "Todos los artistas en el patio, con luz y sonido orgánicos",
            "Audio dedicado (micro o grabadora) y 2-3 tomas completas",
            "Recursos: quejíos, palmas, telas en movimiento, caras, manos",
            "Felicitación final a cámara, en una toma limpia",
        ],
    ),
    dict(
        id="reel-2", refs=[("reyes.mp4","Vídeo de referencia: entrevista a una bailaora"),("017-015.jpg","Bailaora con traje de lunares"),("030-044.jpg","Escenario a oscuras")], n="Reel 2", titulo="A ti, que todavía no sé quién eres", img="reyes.jpg",
        alt="Bailaora en un momento cercano y natural", pie="La bailaora, cercana y real",
        fecha="2-3 ene", tags=["Reyes", "Edición urgente"],
        texto="Una bailaora sentada en el escenario vacío habla de su relación con el flamenco y de su ilusión de pequeña, y después se dirige a cámara a quien vendrá a verla. Se apagan las luces, suena el primer taconazo y entra un fragmento del espectáculo. Cierre: «Hay regalos que se abren. Y otros que se viven.»",
        need=[
            "Escenario vacío antes de abrir puertas, planos cercanos y sonido real",
            "Preguntas: qué es el flamenco para ella, sus primeros tacones, un recuerdo de ilusión",
            "El texto a cámara en varias tomas, con su forma de hablar",
            "Las luces apagándose y el primer taconazo, grabados aparte",
        ],
    ),
    dict(
        id="reel-3", refs=[("../ref-cocina.mp4","Vídeo de referencia: montaje cinematográfico de cocina"),("cocina-22.jpg","Fuego en la sartén"),("032-046.jpg","Cóctel servido en barra")], n="Reel 3", titulo="La cocina, en clave de cine", img=None,
        fecha="Enero · semana 1", tags=["Gastronomía"],
        texto="Montaje cinematográfico centrado solo en lo gastronómico, como la referencia: fuego, manos, salsas que caen, el último toque antes del pase, la barra y el plato que sale hacia la mesa. Sin voz; el ritmo lo marcan el sonido de cocina y una guitarra.",
        need=[
            "Planos muy cerrados con poca profundidad de campo: brasa, sartén, emplatado",
            "Bebidas en barra: servir, hielo, cítrico",
            "El camarero recogiendo en el pase y llevando el plato a sala",
            "Sonido ambiente de cocina grabado limpio",
            "5-6 platos del menú preparados para grabar con calma",
        ],
    ),
    dict(
        id="reel-4", refs=[("flambe.mp4","Vídeo de referencia: plato flambeado"),("cocina-6.jpg","Chef en su cocina"),("cocina-14.jpg","Salsa sobre el plato")], n="Reel 4", titulo="Entrevista al chef en cocina", img="chef.jpg",
        alt="Platos listos en el pase de cocina", pie="El pase con los platos listos",
        fecha="Enero · semana 3", tags=["Gastronomía", "Personal"],
        texto="En la línea de la entrevista que mejor ha funcionado en la cuenta: el chef habla mientras cocina, con subtítulos, intercalado con planos de los platos.",
        need=[
            "30-40 minutos con el chef antes del servicio",
            "Preguntas: qué cocina aquí, de dónde viene, su plato favorito, cómo se cena viendo flamenco",
            "Micro de solapa para la voz",
            "Recursos de él emplatando, aprovechando el bloque del reel 3",
        ],
    ),
    dict(
        id="reel-5", refs=[("028-040.jpg","Puerta de Alcalá de noche"),("022-027.jpg","Entrada de restaurante de noche"),("026-035.jpg","Audio guiño a Camarón")], n="Reel 5", titulo="Una noche en Flamenco de Leones", img="exp1.jpg",
        alt="El escenario de Flamenco de Leones con el mural detrás", pie="El escenario y el mural",
        fecha="Semana de agencias", tags=["Experiencia", "Subtítulos en inglés"],
        texto="La experiencia completa de principio a fin, para agencias y público internacional: la llegada frente a la Puerta de Alcalá, la cena, el espectáculo y los aplausos. Puede abrir con el audio guiño a Camarón, lejano y con eco.",
        need=[
            "Llegada de clientes, recepción y sala llenándose",
            "El show en plano general fijo y otra cámara en mano con detalles",
            "Gritos, palmas del público y reacciones genuinas",
            "Final: aplausos, saludo de los artistas, sala con luz cálida",
        ],
    ),
    dict(
        id="reel-6", refs=[("palmas.mp4","Vídeo de referencia: palmas en primer plano"),("024-030.jpg","Bailaora dando palmas"),("025-031.jpg","Detalle de tacón y volante")], n="Reel 6", titulo="La noche desde la mesa, al compás", img="exp2.jpg",
        alt="Vista de la noche desde una mesa del tablao", pie="La noche vista desde la mesa",
        fecha="Enero · semana 4", tags=["Experiencia"],
        texto="La experiencia contada desde el punto de vista del cliente y montada al compás de las palmas: en cada golpe entra un clip (una copa, un plato, la escalera, un cuadro, un tacón, el público). El ritmo acelera y termina con la bailaora dando la última palma y mirando a cámara.",
        need=[
            "Una mesa con amigos o equipo para planos cercanos (o permisos de imagen)",
            "Platos llegando, brindis, primeros bocados, show desenfocado detrás",
            "La bailaora dando palmas en primer plano, cámara en mano muy cerca (5 min)",
            "Muchos clips cortos de detalles: tacón, mantón, guitarra, cuadros, copa",
        ],
    ),
]

for k, r in enumerate(REELS):
    clase = ' class="alt"' if k % 2 else ""
    def media(arch, alt, w, h, i):
        src = f"{IMG}/ref/{arch}"
        if arch.endswith(".mp4"):
            return (f'<video src="{src}" poster="{src[:-4]}.jpg" aria-label="{alt}" autoplay muted loop playsinline preload="metadata" '
                    f'style="width:{w}px; height:{h}px; object-fit:cover; border:1px solid var(--line);"></video>')
        return f'<img class="photo" src="{src}" alt="Referencia: {alt}" style="width:{w}px; height:{h}px;">'
    (m, ma), (a1, aa1), (a2, aa2) = r["refs"]
    visual = f"""<div class="rise" style="width:680px; flex:none; --i:1;">
<div style="display:flex; gap:16px;">
{media(m, ma, 420, 760, 0)}
<div style="display:flex; flex-direction:column; gap:16px;">{media(a1, aa1, 244, 372, 1)}{media(a2, aa2, 244, 372, 2)}</div>
</div>
<p class="pie">Referencias visuales</p>
</div>"""
    html = f"""<section id="{r['id']}"{clase} data-transition="fade">
{tiles()}
<div style="display:flex; gap:80px; align-items:flex-start;">
{visual}
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">{r['n']} · Vídeo</p>
<h2 class="rise" style="margin-top:20px; font-size:76px; --i:1;">{r['titulo']}</h2>
{etiquetas(r['fecha'], r['tags'])}
<p class="body rise" style="color:var(--ink); --i:3;">{r['texto']}</p>
<p class="need-t rise" style="--i:4;">Qué necesitamos</p>
<div class="rise" style="--i:5;">{lista(r['need'])}</div>
</div>
</div>
{pie()}
</section>"""
    diapo(r["id"], f"{r['n']} · {r['titulo']}", html)

    if r["id"] == "reel-3":
        diapo("reel-3-ref", "Reel 3 · Referencia", f"""<section id="reel-3-ref" class="alt" data-transition="fade">
<p class="eyebrow rise" style="--i:0;">Reel 3 · Referencia visual</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Cada plano, un detalle</h2>
<img class="photo rise" src="{IMG}/ref_cocina.jpg" alt="Fotogramas de la referencia: fuego, emplatado, chef, barra y plato servido" style="width:1320px; height:640px; margin-top:44px; object-fit:contain; background:#1a0509; --i:2;">
<p class="body rise" style="position:absolute; left:1500px; top:420px; width:300px; --i:3;">Fuego y brasa · manos emplatando · salsa que cae · chef en el pase · barra · el plato llegando a la mesa.</p>
{pie("Referencia de estilo, no de plato")}
</section>""")

# ── Carruseles ────────────────────────────────────────────────────────────
CARS = [
    (("020-022.jpg","020-024.jpg","020-026.jpg"), True, "Carrusel 1 · 27-30 dic", "Navidad y Reyes en blanco y negro",
     "Retrato del cantaor, volantes en movimiento, mesa con flores antes del show, guitarrista y bailaora, retrato de la bailaora y cuadro completo con un texto breve para regalar la experiencia."),
    (("033-047.jpg","007-006.jpg","030-043.jpg"), False, "Carrusel 2 · Enero", "Retratos fuera del escenario",
     "La bailaora entre azulejos en el patio, el cantaor en el reservado, el artista ante el mural y el espejo del camerino. Mirada, vestuario, manos, flor, pendientes y zapatos."),
    (("035-048.jpg","019-016.jpg","019-021.jpg"), False, "Carrusel 3 · Enero", "Del cuadro a la vida",
     "Cada artista imita la postura, el gesto o la mirada del cuadro o mural que tiene al lado, en la entrada, la escalera y las salas. En analógico."),
    (("036-052.jpg","036-055.jpg","036-056.jpg"), False, "Carrusel 4 · Enero", "El guitarrista",
     "Retratos simbólicos con su guitarra en el camerino o en la sala reservada, junto a una flor, un cuadro o una botella de vino."),
    (("028-036.jpg","cocina-26.jpg","cocina-18.jpg"), False, "Carrusel 5 · Enero", "La mesa de Leones",
     "5-6 platos tipo bodegón con luz cuidada, el chef emplatando, la mesa servida y las copas. Sale del bloque de cocina."),
    (("028-040.jpg","028-037.jpg","022-027.jpg"), False, "Carrusel 6 · Agencias", "La experiencia / The experience",
     "En español e inglés: frente a la Puerta de Alcalá, cena, espectáculo, el arte del espacio, grupos y eventos. Sala llena, mesas de grupo, escenario, brindis."),
]


def tarjetas(xs, base):
    out = []
    for n, (img, bn, k, t, d) in enumerate(xs):
        cls = "bn" if bn else ""
        thumbs = "".join(f'<img class="{cls}" src="{IMG}/ref/{x}" alt="Referencia para {t}">' for x in img)
        out.append(
            f'<div class="car rise" style="--i:{base + n};"><div class="thumbs">{thumbs}</div>'
            f'<div><p class="k">{k}</p><h3>{t}</h3><p>{d}</p></div></div>'
        )
    return "".join(out)


diapo("fotografia", "Fotografía", f"""<section id="fotografia" class="alt" data-transition="fade" style="display:flex; flex-direction:column; justify-content:center;">
{tiles()}
<img class="photo fade" src="{IMG}/ref/035-049.jpg" alt="Referencia: retrato pictórico de una bailaora con mantón" style="position:absolute; left:1100px; top:0px; width:820px; height:1080px; border:0; --i:0;">
<p class="eyebrow rise" style="--i:0;">Fotografía · Seis carruseles</p>
<div class="rule"></div>
<h1 class="rise" style="width:900px; font-size:112px; --i:1;">Fuera del escenario</h1>
<p class="lead rise" style="width:860px; margin-top:32px; --i:2;">Los retratos salen del escenario y se funden con los espacios del local: el patio, el reservado, la escalera, los murales y el camerino. En cada espacio, un plano medio, la mirada y un detalle del vestuario.</p>
<div class="foot" style="right:auto; width:880px;"><p class="logo">Flamenco de Leones</p><p>Mirada · vestuario · espacio</p></div>
</section>""")

diapo("carruseles-1", "Carruseles 1-3", f"""<section id="carruseles-1" data-transition="fade" style="padding-top:96px;">
<p class="eyebrow rise" style="--i:0;">Carruseles 1-3</p>
<div class="cars" style="margin-top:36px;">{tarjetas(CARS[:3], 1)}</div>
{pie()}
</section>""")

diapo("carruseles-2", "Carruseles 4-6", f"""<section id="carruseles-2" data-transition="fade" style="padding-top:96px;">
<p class="eyebrow rise" style="--i:0;">Carruseles 4-6</p>
<div class="cars" style="margin-top:36px;">{tarjetas(CARS[3:], 1)}</div>
{pie()}
</section>""")

# ── Calendario ────────────────────────────────────────────────────────────
SEMANAS = [
    ("Diciembre", [("Reel 1 · Villancico", "24 dic"), ("Carrusel 1 · Blanco y negro", "27-30 dic")]),
    ("Enero · sem. 1", [("Reel 2 · Reyes", "2-3 ene"), ("Reel 3 · Cocina de cine", ""), ("Carrusel 2 · Retratos", "")]),
    ("Enero · sem. 2", [("Carrusel 5 · La mesa de Leones", ""), ("Carrusel 3 · Del cuadro a la vida", "")]),
    ("Agencias", [("Reel 5 · Una noche en Leones", ""), ("Carrusel 6 · La experiencia", ""), ("Stories", "Agenda abierta para febrero")]),
    ("Enero · sem. 3-4", [("Reel 4 · Entrevista al chef", ""), ("Reel 6 · La noche desde la mesa", ""), ("Carrusel 4 · El guitarrista", "")]),
]
sem_html = "".join(
    f'<div class="sem rise" style="--i:{n + 2};"><h3>{t}</h3><ul>'
    + "".join(f"<li>{a}{f'<span>{b}</span>' if b else ''}</li>" for a, b in items)
    + "</ul></div>"
    for n, (t, items) in enumerate(SEMANAS)
)
diapo("calendario", "Calendario orientativo", f"""<section id="calendario" class="alt" data-transition="fade">
{tiles()}
<p class="eyebrow rise" style="--i:0;">Calendario orientativo</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Qué sale y cuándo</h2>
<div class="semanas" style="margin-top:64px;">{sem_html}</div>
<p class="body rise" style="margin-top:56px; font-size:24px; --i:8;">La semana de agencias se coloca cuando tengamos la fecha; el resto se reordena alrededor.</p>
{pie()}
</section>""")

# ── Imprescindible ────────────────────────────────────────────────────────
IMP = [
    ("Artistas pronto", "Todos en el local con tiempo, vestidos y maquillados, para el villancico, la pieza de Reyes y los retratos antes de abrir puertas."),
    ("Dos ediciones urgentes", "El villancico montado antes del 22 y el reel de Reyes antes del 30."),
    ("Cocina preparada", "5-6 platos listos para grabar y fotografiar, y el chef disponible antes del servicio."),
    ("Una mesa propia", "Amigos o equipo para los planos cercanos de cena, o permisos de imagen de los clientes."),
    ("Equipo", "Dos operadores de vídeo y un fotógrafo, con carrete analógico para Del cuadro a la vida."),
    ("Audio", "Micro dedicado para el villancico, solapa para el chef y la bailaora, sonido ambiente de cocina."),
]
imp_html = "".join(f'<div class="rise" style="--i:{n + 2};"><h3>{t}</h3><p>{d}</p></div>' for n, (t, d) in enumerate(IMP))
diapo("imprescindible", "Imprescindible para el día", f"""<section id="imprescindible" data-transition="fade">
<p class="eyebrow rise" style="--i:0;">Miércoles 16</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Imprescindible para el día</h2>
<div class="imp" style="margin-top:64px;">{imp_html}</div>
{pie()}
</section>""")

# ── Cierre ────────────────────────────────────────────────────────────────
diapo("cierre", "Cierre", f"""<section id="cierre" class="alt" data-transition="fade" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center;">
{tiles()}
<p class="logo rise" style="font-size:64px; --i:0;">FLAMENCO<br>DE · LEONES</p>
<div class="rule" style="margin:48px auto;"></div>
<p class="lead rise" style="color:var(--ink); --i:1;">Hay regalos que se abren. Y otros que se viven.</p>
<p class="rise" style="margin-top:40px; font-size:22px; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold); --i:2;">Maen Studios × Flamenco de Leones · Rodaje 16.12.2026</p>
</section>""")

cabecera = '''/**
 * Plan de producción del rodaje de Flamenco de Leones
 * (miércoles 16 de diciembre de 2026), lienzo de 1920×1080.
 *
 * Generadas con scripts/build-fdl-rodaje-diciembre.py; no se editan a mano.
 */

import type { DiapoHtml } from "../../barkita/diapos";

export const DIAPOS: DiapoHtml[] = '''

SALIDA.parent.mkdir(parents=True, exist_ok=True)
SALIDA.write_text(cabecera + json.dumps(DIAPOS, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"{len(DIAPOS)} diapositivas → {SALIDA.relative_to(RAIZ)}")
