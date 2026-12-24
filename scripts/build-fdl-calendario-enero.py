"""
Genera el calendario de publicaciones de Flamenco de Leones de enero de 2027:
posts los martes y viernes, reels los domingos (14 publicaciones). Misma
dinámica que los calendarios de Don Lay (portada, calendario, reparto, feed,
una diapositiva por día y cierre) con la estética de la cuenta.

Las fotos son de la última producción (carpeta «ED. PARCIAL» del Drive);
los reels aún no están montados, así que llevan una portada provisional.

Uso: python3 scripts/build-fdl-calendario-enero.py
"""

import calendar
import html
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
OUT = RAIZ / "app/pitch/flamencodeleones-calendario/enero"
IMG = "/pitch/flamencodeleones-calendario/enero"
ANIO, MES, NOMBRE = 2027, 1, "enero"

GRANATE, GRANATE2, CARD = "#2a0810", "#3d0c17", "#4a1220"
CREMA, ORO, ROJO, INK = "#f4ecde", "#d8b46e", "#b3263a", "#2a0810"
MUTE = "#cdb9a8"
TITLE = "Limelight, 'Gill Sans', Georgia, serif"
SANS = "'Gill Sans', 'Gill Sans MT', Lato, Arial, sans-serif"

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
ABR = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"]
TIPOS = {1: "post", 4: "post", 6: "reel"}
PALOS = {"gastro": "Gastronomía", "eventos": "Eventos y celebraciones",
         "experiencia": "La experiencia completa", "personal": "Personal y artistas"}

SENALADAS = {1: "Año Nuevo", 5: "Víspera de Reyes", 6: "Reyes"}

PIE_COPY = "\n\n📍 Plaza de la Independencia, 4 · frente a la Puerta de Alcalá\n🎟️ Reservas en el enlace de la bio"

# día -> pieza
PIEZAS = {
    1: dict(
        palo="eventos", titulo="Regala una noche de flamenco", fotos=["616-bn", "382-bn", "434-bn", "711-bn", "726-bn", "328-bn"],
        idea="Carrusel en blanco y negro para el primer día del año y la semana de Reyes: una foto por cada arte del cuadro (baile, cante, guitarra y palmas) y cierre con la idea de regalar la experiencia.",
        copy="Empezamos el año como mejor sabemos: al compás.\n\nCante, baile, guitarra y palmas, a un metro de tu mesa. Y si todavía te falta un regalo de Reyes, aquí tienes uno que no se guarda en un cajón: una noche en Flamenco de Leones.\n\nFeliz 2027." + PIE_COPY + "\n\n#FlamencoDeLeones #FlamencoMadrid #TablaoFlamenco #RegalosDeReyes #Madrid",
    ),
    3: dict(
        palo="eventos", titulo="A ti, que todavía no sé quién eres", fotos=["598"], reel=True,
        idea="Reel de Reyes. La bailaora, en el escenario vacío, habla de su relación con el flamenco y se dirige a quien vendrá a verla. Se apagan las luces, primer taconazo y entra un fragmento del show.",
        copy="«A ti, que todavía no sé quién eres…»\n\nEste año, regala algo que no se envuelve.\n\nHay regalos que se abren. Y otros que se viven." + PIE_COPY + "\n\n#FlamencoDeLeones #Reyes #FlamencoMadrid #TablaoFlamenco",
    ),
    5: dict(
        palo="personal", titulo="Fuera del escenario", fotos=["328", "271", "324", "510", "333"],
        idea="Retratos de los artistas lejos de las tablas: el cante en la sala del terciopelo rojo, el grupo en el sofá, el camerino antes de salir. Mirada y vestuario.",
        copy="Antes de que se enciendan las luces.\n\nEllos son quienes cada noche llenan esta casa de cante, baile y guitarra. Hoy te los presentamos fuera del escenario, en los rincones donde se preparan para salir.\n\n¿Les pones cara la próxima vez que vengas?" + PIE_COPY + "\n\n#FlamencoDeLeones #ArtistasFlamencos #FlamencoMadrid #TablaoFlamenco",
    ),
    8: dict(
        palo="gastro", titulo="La mesa de Leones", fotos=["261", "462", "263", "473", "797"],
        idea="Carrusel gastronómico: la tabla para picar con las croquetas, el plato de carne guisada en detalle y la mesa servida con la sala de fondo.",
        copy="En Leones, la noche empieza en la mesa.\n\nCroquetas recién hechas, ibérico y una carne guisada a fuego lento para cenar mientras el cuadro prepara el primer cante.\n\nCena y espectáculo, sin levantarte de tu sitio." + PIE_COPY + "\n\n#FlamencoDeLeones #CenaYEspectaculo #GastronomiaMadrid #FlamencoMadrid",
    ),
    10: dict(
        palo="gastro", titulo="La cocina, en clave de cine", fotos=["473"], reel=True,
        idea="Montaje cinematográfico solo de cocina, como la referencia: fuego, manos, salsas, el último toque en el pase y el plato saliendo hacia la sala. Sin voz, con sonido de cocina y guitarra.",
        copy="Lo que pasa en la cocina antes de que empiece el show.\n\nFuego, paciencia y el último toque antes de salir a la sala." + PIE_COPY + "\n\n#FlamencoDeLeones #Cocina #GastronomiaMadrid #CenaYEspectaculo",
    ),
    12: dict(
        palo="personal", titulo="La bailaora", fotos=["598", "524", "621", "628", "640", "616"],
        idea="Carrusel de la bailaora del traje de lunares: la secuencia de un baile, del primer gesto al remate, con el mural de Leones detrás.",
        copy="Un baile, de principio a fin.\n\nLa mirada antes de arrancar, los brazos, la bata que gira y el remate que levanta el aplauso. Así se baila cada noche en Leones." + PIE_COPY + "\n\n#FlamencoDeLeones #Bailaora #BaileFlamenco #FlamencoMadrid #TablaoFlamenco",
    ),
    15: dict(
        palo="experiencia", titulo="La experiencia / The experience", fotos=["780", "787", "450", "698", "800"],
        idea="Carrusel bilingüe pensado para agencias y público internacional: la llegada, la sala, el cuadro en el escenario y el público. Texto corto en español e inglés en cada foto.",
        copy="Una noche en Flamenco de Leones, frente a la Puerta de Alcalá: llegada, cena, espectáculo y aplausos.\n\nA night at Flamenco de Leones, right by the Puerta de Alcalá: dinner, a live flamenco show and a night to remember.\n\nGrupos y agencias: escríbenos por DM. / Groups and agencies: send us a DM." + PIE_COPY + "\n\n#FlamencoDeLeones #FlamencoShow #MadridNightlife #VisitMadrid #TablaoFlamenco",
    ),
    17: dict(
        palo="experiencia", titulo="Una noche en Flamenco de Leones", fotos=["780"], reel=True,
        idea="La experiencia completa, de la llegada al aplauso, con subtítulos en inglés para agencias. Puede abrir con el guiño a Camarón, lejano y con eco.",
        copy="De la Puerta de Alcalá al último olé.\n\nAsí es una noche en Flamenco de Leones. / This is a night at Flamenco de Leones." + PIE_COPY + "\n\n#FlamencoDeLeones #FlamencoMadrid #MadridNightlife #VisitMadrid",
    ),
    19: dict(
        palo="personal", titulo="El guitarrista", fotos=["279", "713", "711", "312", "325"],
        idea="Carrusel dedicado a la guitarra: el retrato en la sala del terciopelo con el cante y las palmas, y el toque en solitario frente al mural.",
        copy="Sin guitarra no hay compás.\n\nEs quien marca el pulso de la noche, el que acompaña al cante y al baile y el que, a solas en el escenario, hace que la sala entera guarde silencio." + PIE_COPY + "\n\n#FlamencoDeLeones #GuitarraFlamenca #FlamencoMadrid #TablaoFlamenco",
    ),
    22: dict(
        palo="eventos", titulo="Celebra en Leones", fotos=["797", "808", "434", "772", "541"],
        idea="Carrusel de celebraciones y grupos: mesas compartidas, público disfrutando y el cuadro de cerca. Para cumpleaños, cenas de empresa y despedidas.",
        copy="Hay celebraciones que piden algo más que una cena.\n\nCumpleaños, cenas de empresa, despedidas o reencuentros: reserva para tu grupo y deja que el flamenco ponga el resto." + PIE_COPY + "\n\n#FlamencoDeLeones #Celebraciones #CenaDeEmpresa #FlamencoMadrid",
    ),
    24: dict(
        palo="gastro", titulo="Entrevista al chef", fotos=["261"], reel=True,
        idea="En la línea de la entrevista que mejor ha funcionado: el chef habla mientras cocina, con subtítulos, intercalado con planos de los platos.",
        copy="Le preguntamos a nuestro chef qué se cena viendo flamenco.\n\n¿Qué plato pedirías tú?" + PIE_COPY + "\n\n#FlamencoDeLeones #Chef #GastronomiaMadrid #CenaYEspectaculo",
    ),
    26: dict(
        palo="personal", titulo="El bailaor", fotos=["382", "392", "405", "355"],
        idea="Carrusel del bailaor: chaquetilla bordada, brazos arriba y la fuerza del zapateado, con el cuadro jaleando detrás.",
        copy="Brazos arriba y zapateado al compás.\n\nNuestro bailaor, en cuatro tiempos." + PIE_COPY + "\n\n#FlamencoDeLeones #Bailaor #BaileFlamenco #FlamencoMadrid",
    ),
    29: dict(
        palo="experiencia", titulo="Tu primera noche en Leones", fotos=["780", "787", "261", "541", "765", "450"],
        idea="Carrusel-guía para quien viene por primera vez: llegar, sentarse, cenar, el espectáculo y el final. Texto breve en cada foto.",
        copy="¿Primera vez en un tablao? Así será tu noche:\n\n1. Llegas frente a la Puerta de Alcalá.\n2. Te sientas en tu mesa.\n3. Cenas mientras el cuadro se prepara.\n4. Empieza el espectáculo, a un metro de ti.\n5. Te vas con el compás metido en el cuerpo.\n\nGuárdalo para tu próxima visita a Madrid." + PIE_COPY + "\n\n#FlamencoDeLeones #TablaoFlamenco #PlanesMadrid #FlamencoMadrid",
    ),
    31: dict(
        palo="experiencia", titulo="La noche desde la mesa, al compás", fotos=["800"], reel=True,
        idea="La experiencia desde el punto de vista del cliente, montada al compás de las palmas: en cada golpe, un clip. El ritmo acelera y termina con la bailaora mirando a cámara.",
        copy="Así suena una noche en Leones desde la mesa.\n\nCierra enero con nosotros." + PIE_COPY + "\n\n#FlamencoDeLeones #FlamencoMadrid #TablaoFlamenco #PlanesMadrid",
    ),
}


def tipo(d):
    return TIPOS.get(calendar.weekday(ANIO, MES, d))


def did(d):
    return f"{ABR[calendar.weekday(ANIO, MES, d)]}-{d:02d}"


PUBS = [d for d in range(1, calendar.monthrange(ANIO, MES)[1] + 1) if tipo(d)]
assert sorted(PIEZAS) == PUBS, (sorted(PIEZAS), PUBS)
N_REELS = sum(1 for d in PUBS if tipo(d) == "reel")
N_POSTS = len(PUBS) - N_REELS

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


def seccion(sid, cuerpo, fondo=GRANATE):
    return f'<section id="{sid}" style="background:{fondo}; color:{CREMA}; padding:0;">\n{cuerpo}\n</section>'


def cabecera():
    return (f'<p style="position:absolute; left:72px; top:40px; font-size:22px; letter-spacing:0.16em; text-transform:uppercase; color:{MUTE};">Flamenco de Leones · Calendario de publicaciones</p>'
            f'<p style="position:absolute; right:72px; top:40px; font-size:22px; letter-spacing:0.16em; text-transform:uppercase; color:{ORO};">Enero 2027</p>'
            f'<div style="position:absolute; left:72px; right:72px; top:92px; height:1px; background:rgba(216,180,110,0.35);"></div>')


def numero(n):
    return f'<p style="position:absolute; right:72px; bottom:40px; font-size:22px; color:{MUTE};">{n}</p>'


def chip(texto, bg, color=CREMA):
    return f'<span style="display:inline-block; font-size:20px; letter-spacing:0.14em; text-transform:uppercase; background:{bg}; color:{color}; padding:10px 20px; white-space:nowrap;">{texto}</span>'


def chip_tipo(d):
    return chip("Reel", ORO, INK) if tipo(d) == "reel" else chip("Post · carrusel", ROJO)


DIAPOS = []


def diapo(id_, titulo, h):
    DIAPOS.append({"id": id_, "titulo": titulo, "html": h})


# ── Portada ───────────────────────────────────────────────────────────────
diapo("portada", "Calendario de publicaciones", seccion("portada", f"""{tiles()}
<img src="/pitch/flamencodeleones-calendario/enero/portada.jpg" alt="Bailaora de Flamenco de Leones girando con su traje de volantes" style="position:absolute; left:1100px; top:0px; width:820px; height:1080px; object-fit:cover;">
<div style="position:absolute; left:1100px; top:0px; width:320px; height:1080px; background:linear-gradient(90deg, {GRANATE}, rgba(42,8,16,0));"></div>
<div style="position:absolute; left:128px; top:0px; width:920px; height:1080px; display:flex; flex-direction:column; justify-content:center; gap:28px;">
<p style="font-family:{TITLE}; font-size:44px; line-height:1.05; letter-spacing:0.08em;">FLAMENCO<br>DE · LEONES</p>
<div style="width:72px; border-top:2px solid {ORO};"></div>
<p style="font-size:24px; letter-spacing:0.2em; text-transform:uppercase; color:{ORO};">Instagram · @flamencodeleones</p>
<h1 style="font-family:{TITLE}; font-weight:400; font-size:104px; line-height:1.02;">Calendario de publicaciones</h1>
<p style="font-family:{TITLE}; font-size:64px; color:{ORO};">Enero 2027</p>
<p style="font-size:28px; color:{MUTE};">{len(PUBS)} publicaciones · {N_REELS} reels y {N_POSTS} posts</p>
</div>""", GRANATE))

# ── Calendario ────────────────────────────────────────────────────────────
semanas = calendar.Calendar().monthdayscalendar(ANIO, MES)
celdas = []
for w, semana in enumerate(semanas):
    for i, d in enumerate(semana):
        if not d:
            if w == 0:
                n = 31 - semana.count(0) + 1 + i
            else:
                n = i - semana.index(0) + 1
            celdas.append(f'<div style="padding:12px 16px; border:1px solid rgba(42,8,16,0.12);"><p style="font-family:{TITLE}; font-size:28px; color:rgba(42,8,16,0.22);">{n}</p></div>')
            continue
        t = tipo(d)
        sen = SENALADAS.get(d)
        sen_html = f'<p style="font-size:15px; letter-spacing:0.06em; font-weight:700; color:{"#f4ecde" if t else ROJO};">{sen}</p>' if sen else ""
        if t:
            bg, fg = (ORO, INK) if t == "reel" else (ROJO, CREMA)
            celdas.append(
                f'<div data-ir="{did(d)}" title="Ir al día {d}" style="cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; padding:12px 16px; background:{bg}; color:{fg};">'
                f'<p style="font-family:{TITLE}; font-size:38px; line-height:1;">{d}</p>'
                f'<div style="display:flex; flex-direction:column; gap:4px;">{sen_html.replace("#f4ecde", fg)}<p style="font-size:17px; letter-spacing:0.14em; text-transform:uppercase; font-weight:700;">{"Reel" if t == "reel" else "Post"}</p></div></div>')
        else:
            celdas.append(
                f'<div style="display:flex; flex-direction:column; justify-content:space-between; padding:12px 16px; border:1px solid rgba(42,8,16,0.12);">'
                f'<p style="font-family:{TITLE}; font-size:28px; line-height:1; color:{INK};">{d}</p>{sen_html}</div>')
cab = "".join(f'<p style="font-size:22px; letter-spacing:0.2em; text-align:center; color:rgba(42,8,16,0.55); font-weight:700;">{l}</p>' for l in "LMXJVSD")
rejilla = (f'<div style="position:absolute; left:72px; top:132px; width:1180px; height:880px; background:{CREMA}; color:{INK}; padding:36px 40px; box-sizing:border-box; display:flex; flex-direction:column; gap:20px;">'
           f'<div style="display:flex; align-items:baseline; gap:24px;"><h2 style="font-family:{TITLE}; font-weight:400; font-size:64px; color:{INK};">Calendario</h2><p style="font-family:{TITLE}; font-size:44px; color:{ROJO};">enero</p></div>'
           f'<div style="flex:1; display:grid; grid-template-columns:repeat(7, 1fr); grid-template-rows:30px repeat({len(semanas)}, 1fr); gap:8px;">{cab}{"".join(celdas)}</div></div>')
leyenda = (f'<div style="position:absolute; left:1290px; top:132px; width:558px; height:880px; box-sizing:border-box; background:{CARD}; border:1px solid rgba(216,180,110,0.35); padding:44px 48px; display:flex; flex-direction:column; gap:22px;">'
           f'<p style="font-size:22px; letter-spacing:0.2em; text-transform:uppercase; color:{ORO};">Instagram</p>'
           f'<div style="display:flex; align-items:center; gap:16px;"><div style="width:30px; height:30px; background:{ROJO};"></div><p style="font-size:25px;"><b>Post</b> · martes y viernes</p></div>'
           f'<div style="display:flex; align-items:center; gap:16px;"><div style="width:30px; height:30px; background:{ORO};"></div><p style="font-size:25px;"><b>Reel</b> · domingos</p></div>'
           f'<p style="font-size:23px; line-height:1.5; color:{MUTE};">Fechas: <b style="color:{CREMA};">1</b> Año Nuevo · <b style="color:{CREMA};">5</b> víspera de Reyes · <b style="color:{CREMA};">6</b> Reyes</p>'
           f'<p style="font-size:21px; line-height:1.5; color:{MUTE};">Pulsa un día para ir a su publicación.</p>'
           '<div style="flex:1;"></div>'
           f'<p style="font-family:{TITLE}; font-size:96px; line-height:1; color:{ORO};">{len(PUBS)}</p>'
           f'<p style="font-family:{TITLE}; font-size:38px;">publicaciones</p>'
           f'<p style="font-size:23px; line-height:1.5; color:{MUTE};">{N_REELS} reels y {N_POSTS} posts, del 1 al 31 de enero.</p></div>')
diapo("calendario", "Calendario", seccion("calendario", tiles() + cabecera() + rejilla + leyenda + numero("02")))

# ── Reparto por palos ─────────────────────────────────────────────────────
cols = []
for k, nombre in PALOS.items():
    dias = [d for d in PUBS if PIEZAS[d]["palo"] == k]
    pct = round(100 * len(dias) / len(PUBS))
    filas = "".join(
        f'<div data-ir="{did(d)}" style="cursor:pointer; display:flex; justify-content:space-between; gap:16px; border-bottom:1px solid rgba(216,180,110,0.25); padding:10px 0; font-size:21px;">'
        f'<span>{PIEZAS[d]["titulo"]}</span><span style="color:{ORO}; white-space:nowrap;">{ABR[calendar.weekday(ANIO, MES, d)].capitalize()} {d} · {"Reel" if tipo(d) == "reel" else "Post"}</span></div>'
        for d in dias)
    cols.append(f'<div style="border-top:2px solid {ORO}; padding-top:22px;"><p style="font-family:{TITLE}; font-size:96px; line-height:1; color:{ORO};">{pct}%</p>'
                f'<p style="font-family:{TITLE}; font-size:32px; margin:14px 0 18px;">{nombre}</p><p style="font-size:20px; color:{MUTE}; margin-bottom:10px;">{len(dias)} de {len(PUBS)} publicaciones</p>{filas}</div>')
diapo("reparto", "Reparto por palos", seccion("reparto", tiles() + cabecera() +
      f'<div style="position:absolute; left:72px; top:140px; width:1776px;"><h2 style="font-family:{TITLE}; font-weight:400; font-size:72px;">Reparto por palos</h2>'
      f'<p style="font-size:26px; color:{MUTE}; margin-top:14px; width:1500px; line-height:1.45;">El objetivo era 30% gastronomía, 20% eventos, 30% experiencia y 20% artistas. Con las fotos de esta producción la gastronomía se queda corta (solo hay cuatro fotos de platos), así que la sostienen los dos reels de cocina.</p>'
      f'<div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:44px; margin-top:56px;">{"".join(cols)}</div></div>' + numero("03"), GRANATE2))

# ── Feed ──────────────────────────────────────────────────────────────────
feed_cells = []
for d in reversed(PUBS):
    t = tipo(d)
    icono = ('<svg viewBox="0 0 24 24" width="22" height="22" style="position:absolute; right:8px; top:8px; z-index:2;"><path d="M7 4v16l13-8z" fill="#fff"/></svg>' if t == "reel"
             else '<svg viewBox="0 0 24 24" width="22" height="22" style="position:absolute; right:8px; top:8px; z-index:2;"><rect x="7" y="3" width="14" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M4 7v12a2 2 0 0 0 2 2h12" fill="none" stroke="#fff" stroke-width="2"/></svg>')
    bg = ORO if t == "reel" else ROJO
    feed_cells.append(
        f'<div data-ir="{did(d)}" data-feed="{did(d)}" style="position:relative; overflow:hidden; cursor:pointer; background:{bg}; display:flex; align-items:flex-end; padding:8px;">{icono}'
        f'<p style="position:relative; z-index:2; font-size:16px; font-weight:700; color:#fff; text-shadow:0 1px 4px rgba(0,0,0,0.7);">{ABR[calendar.weekday(ANIO, MES, d)].upper()} {d}</p></div>')
movil = (f'<div style="position:absolute; left:1120px; top:110px; width:460px; height:920px; background:#111; border-radius:60px; box-shadow:0 30px 70px rgba(0,0,0,0.45);"></div>'
         f'<div style="position:absolute; left:1134px; top:124px; width:432px; height:892px; background:#fff; border-radius:48px; overflow:hidden; display:flex; flex-direction:column; color:#111;">'
         '<div style="height:44px; flex:none; display:flex; justify-content:center; align-items:center;"><div style="width:120px; height:28px; background:#111; border-radius:99px;"></div></div>'
         '<div style="flex:none; display:flex; align-items:center; gap:16px; padding:10px 18px 14px;">'
         f'<div style="width:70px; height:70px; border-radius:99px; background:{GRANATE}; display:flex; align-items:center; justify-content:center; font-family:{TITLE}; color:{ORO}; font-size:13px; text-align:center; line-height:1;">FDL</div>'
         '<div><p style="font-weight:700; font-size:19px;">flamencodeleones</p><p style="font-size:15px; color:#555;">Tablao flamenco · Madrid</p></div></div>'
         f'<div style="flex:1; display:grid; grid-template-columns:repeat(3, 1fr); grid-auto-rows:186px; gap:2px; align-content:start;">{"".join(feed_cells)}</div></div>')
diapo("feed", "Feed de enero", seccion("feed", tiles() + cabecera() +
      f'<div style="position:absolute; left:72px; top:150px; width:900px; display:flex; flex-direction:column; gap:26px;">'
      f'<p style="font-size:22px; letter-spacing:0.2em; text-transform:uppercase; color:{ORO};">@flamencodeleones</p>'
      f'<h2 style="font-family:{TITLE}; font-weight:400; font-size:80px;">Feed de enero</h2>'
      f'<p style="font-size:27px; line-height:1.5; color:{MUTE};">Así se verá el perfil a final de mes, con la publicación más reciente arriba a la izquierda. Los reels aún no están montados y llevan una foto de portada provisional.</p></div>'
      + movil + numero("04")))

# ── Días ──────────────────────────────────────────────────────────────────
for d in PUBS:
    p = PIEZAS[d]
    t = tipo(d)
    wd = calendar.weekday(ANIO, MES, d)
    sid = did(d)
    sen = SENALADAS.get(d)
    marca = f'<p style="font-size:22px; letter-spacing:0.06em; color:{ORO}; font-weight:700;">✦ {sen}</p>' if sen else ""
    copy = html.escape(p["copy"]).replace("\n", "<br>")
    izq = (f'<div style="position:absolute; left:72px; top:132px; width:900px; display:flex; flex-direction:column; gap:20px;">'
           f'<h2 style="font-family:{TITLE}; font-weight:400; font-size:84px; line-height:1;">{DIAS[wd]} {d}</h2>'
           f'<div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">{chip_tipo(d)}{chip(PALOS[p["palo"]], "transparent", MUTE).replace("background:transparent;", "border:1px solid rgba(216,180,110,0.45);")}</div>{marca}'
           f'<h3 style="font-family:{TITLE}; font-weight:400; font-size:44px; color:{ORO}; margin-top:6px;">{p["titulo"]}</h3>'
           f'<p style="font-size:24px; line-height:1.45; color:{MUTE};">{p["idea"]}</p>'
           f'<div style="background:{CREMA}; color:{INK}; padding:22px 28px; display:flex; flex-direction:column; gap:10px;">'
           f'<p style="font-size:16px; letter-spacing:0.2em; text-transform:uppercase; color:{ROJO}; font-weight:700;">Copy</p>'
           f'<p style="font-size:17px; line-height:1.42;">{copy}</p></div></div>')
    if t == "reel":
        centro = (f'<p style="position:absolute; left:1240px; top:120px; font-size:18px; letter-spacing:0.2em; text-transform:uppercase; color:{MUTE};">Reel · portada provisional</p>'
                  f'<div data-slot="{sid}" data-tipo="reel" style="position:absolute; overflow:hidden; left:1240px; top:160px; width:440px; height:782px; border-radius:24px; background:{CARD}; box-shadow:0 24px 60px rgba(0,0,0,0.4); display:flex; align-items:center; justify-content:center;">'
                  f'<p style="font-family:{TITLE}; color:{ORO}; font-size:30px;">Reel</p></div>')
    else:
        centro = (f'<p style="position:absolute; left:1160px; top:120px; font-size:18px; letter-spacing:0.2em; text-transform:uppercase; color:{MUTE};">Carrusel · {len(p["fotos"])} fotos</p>'
                  f'<div style="position:absolute; left:1160px; top:160px; width:600px; background:#fff; box-shadow:0 24px 60px rgba(0,0,0,0.4); display:flex; flex-direction:column;">'
                  f'<div style="height:64px; display:flex; align-items:center; gap:12px; padding:0 18px;"><div style="width:38px; height:38px; border-radius:99px; background:{GRANATE}; color:{ORO}; font-family:{TITLE}; font-size:9px; display:flex; align-items:center; justify-content:center;">FDL</div>'
                  '<p style="font-weight:700; font-size:18px; color:#111;">flamencodeleones</p></div>'
                  f'<div data-slot="{sid}" data-tipo="carrusel" style="position:relative; overflow:hidden; width:600px; height:750px; background:{CARD};"></div>'
                  '<div style="height:52px;"></div></div>')
    diapo(sid, f"{DIAS[wd]} {d}", seccion(sid, cabecera() + izq + centro + numero(f"{d:02d}")))

# ── Cierre ────────────────────────────────────────────────────────────────
diapo("cierre", "Cierre", seccion("cierre", f"""{tiles()}
<div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:40px;">
<p style="font-family:{TITLE}; font-size:64px; line-height:1.05; letter-spacing:0.08em;">FLAMENCO<br>DE · LEONES</p>
<div style="width:72px; border-top:2px solid {ORO};"></div>
<p style="font-size:30px; color:{CREMA};">Hay regalos que se abren. Y otros que se viven.</p>
<p style="font-size:22px; letter-spacing:0.16em; text-transform:uppercase; color:{ORO};">Maen Studios × Flamenco de Leones · Enero 2027</p>
</div>""", GRANATE2))

# ── Contenido (fotos de cada día) ─────────────────────────────────────────
contenido = {}
for d in PUBS:
    p = PIEZAS[d]
    if tipo(d) == "reel":
        contenido[did(d)] = {"medios": [{"url": f"{IMG}/{p['fotos'][0]}.webp", "tipo": "imagen", "etiqueta": "Portada provisional"}]}
    else:
        contenido[did(d)] = {"medios": [{"url": f"{IMG}/{f}.webp", "tipo": "imagen"} for f in p["fotos"]]}
for d in PUBS:
    for f in PIEZAS[d]["fotos"]:
        assert (RAIZ / "public" / IMG.lstrip("/") / f"{f}.webp").exists(), f

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "diapos.ts").write_text(
    "/**\n * Calendario de publicaciones de Flamenco de Leones · enero 2027 (lienzo de 1920×1080).\n *\n"
    " * Generadas con scripts/build-fdl-calendario-enero.py; no se editan a mano.\n */\n\n"
    'import type { DiapoHtml } from "../../barkita/diapos";\n\n'
    "export const DIAPOS: DiapoHtml[] = " + json.dumps(DIAPOS, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
(OUT / "contenido.ts").write_text(
    'import type { Contenido } from "../../medios/Medios";\n\n'
    "/** Fotos de cada día de publicación de enero (última producción); los reels llevan portada provisional. */\n"
    "export const CONTENIDO: Contenido = " + json.dumps(contenido, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(len(DIAPOS), "diapositivas →", OUT.relative_to(RAIZ))
