"""
Genera app/pitch/donlay-briefing/diciembre/diapos.ts: briefing de la cobertura
nocturna de Don Lay (viernes 11 de diciembre de 2026).

Mismo visor y mismas clases que el briefing de noviembre (donlay-briefing.css,
tema .bk--donlay-briefing) y las fotos que ya están en /public/pitch/donlay-briefing/.

Uso: python3 scripts/build-donlay-briefing-diciembre.py
"""

import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DESTINO = RAIZ / "app/pitch/donlay-briefing/diciembre/diapos.ts"
P = "/pitch/donlay-briefing/"
WM = f'<img src="{P}wordmark.png" alt="Don Lay">'


def foot(texto, ancho=None):
    w = f' style="width:{ancho}px;"' if ancho else ""
    return f'<div class="foot"{w}>{WM}<p>{texto}</p></div>'


def icono(nombre, left, top, w=540, h=504, op=0.08):
    return (f'<img src="{P}icono-{nombre}.png" alt="" style="position:absolute; left:{left}px; top:{top}px; '
            f'width:{w}px; height:{h}px; object-fit:contain; opacity:{op};">')


def foto(src, alt, estilo, i=0, clase="photo rise"):
    return f'<img class="{clase}" src="{P}{src}" alt="{alt}" style="{estilo} --i:{i};">'


def video(nombre, alt, estilo, i=0):
    return (f'<video class="rise" src="{P}{nombre}.mp4" poster="{P}{nombre}.jpg" aria-label="{alt}" autoplay muted loop playsinline '
            f'preload="metadata" style="{estilo} object-fit:cover; --i:{i};"></video>')


def lista(items, i0=0, size=28):
    lis = "".join(f'<li style="margin-bottom:10px;">{t}</li>' for t in items)
    return f'<ul class="rise" style="margin-top:14px; padding-left:36px; font-size:{size}px; line-height:1.42; color:#C9BFAF; --i:{i0};">{lis}</ul>'


D = []


def diapo(id_, titulo, html):
    D.append({"id": id_, "titulo": titulo, "html": html})


# 1 · Portada
diapo("cover", "Portada", f'''<section id="cover" class="deep" data-transition="fade" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:128px;">
<img class="photo" src="{P}carrusel-2.jpg" alt="Sala de un restaurante de noche, con mesas llenas y luz cálida" style="position:absolute; left:0px; top:0px; width:1920px; height:1080px;">
<div style="position:absolute; left:0px; top:0px; width:1920px; height:1080px; background:rgba(20,20,19,0.80);"></div>
<p class="eyebrow" style="position:absolute; left:128px; top:96px; width:500px; text-align:left;">Maen Studios</p>
<p class="eyebrow" style="position:absolute; left:1292px; top:96px; width:500px; text-align:right;">Madrid · Diciembre 2026</p>
<img class="fade" src="{P}icon.png" alt="Icono Don Lay inspirado en el arce" style="position:relative; width:112px; height:121px; object-fit:contain; margin-bottom:56px; --i:0;">
<img class="fade" src="{P}wordmark.png" alt="Don Lay 東來" style="position:relative; width:900px; height:77px; object-fit:contain; --i:2;">
<div class="rule" style="position:relative; margin:56px auto 40px;"></div>
<p class="rise" style="position:relative; font-family:var(--serif); font-size:56px; color:var(--cream); --i:4;">Briefing de rodaje · <i style="color:var(--gold);">Cobertura nocturna</i></p>
<p class="rise lead" style="position:relative; margin-top:20px; --i:5;">Viernes 11 de diciembre · 19:00 a 22:00 · Ambiente, servicio y celebración</p>
<p style="position:absolute; left:128px; bottom:72px; width:600px; text-align:left; font-size:24px; color:#8C857A;">@donlayrestaurante</p>
<p style="position:absolute; left:1192px; bottom:72px; width:600px; text-align:right; font-family:var(--serif-it); font-size:28px; color:var(--gold);">Don Lay, de noche</p>
</section>''')

# 2 · Enfoque
diapo("enfoque", "Don Lay, de noche", f'''<section id="enfoque" class="red" data-transition="fade">
{icono("yue", 1290, 40, 684, 639)}
<p class="eyebrow rise" style="--i:0;">Cobertura nocturna · Enfoque</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Don Lay, <i>de noche</i></h2>
<p class="lead rise" style="width:1240px; margin-top:32px; --i:2;">Por primera vez grabamos el servicio de cenas. El foco está en el ambiente nocturno y en el momento de celebrar: las cenas de Navidad, los brindis y la llegada de fin de año. La cocina no se interrumpe: solo un breve guiño desde fuera.</p>
<div class="cards" style="margin-top:72px;">
<div class="card rise" style="--i:3;"><p class="num">01</p><h3>Ambiente</h3><p class="txt">La sala vestida para las fiestas y la llegada de los primeros clientes.</p></div>
<div class="card rise" style="--i:4;"><p class="num">02</p><h3>Celebrar</h3><p class="txt">Cócteles, brindis y mesas de grupo: el espíritu de Navidad y fin de año.</p></div>
<div class="card rise" style="--i:5;"><p class="num">03</p><h3>Servicio y experiencia</h3><p class="txt">La sala llena, el equipo atendiendo y el pato cortado en mesa.</p></div>
</div>
{foot("Maen Studios × Don Lay")}
</section>''')

# 3 · Ficha
fila = lambda a, b: f'<tr><td style="width:340px; color:var(--red); font-weight:600; letter-spacing:0.08em; text-transform:uppercase; font-size:22px;">{a}</td><td>{b}</td></tr>'
diapo("ficha", "La sesión", f'''<section id="ficha" class="paper" data-transition="fade">
<div style="display:flex; gap:96px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">La sesión</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Una noche, <i>tres horas</i></h2>
<table class="rise" style="margin-top:48px; font-size:28px; --i:2;">
{fila("Fecha", "Viernes 11 de diciembre de 2026")}
{fila("Horario", "Llegada a las 19:00 · Rodaje de 19:30 a 22:00")}
{fila("Lugar", "Don Lay · Calle de Castelló 117, Madrid")}
{fila("Formato", "Vídeo y foto en paralelo")}
{fila("Tono", "Celebrar las fiestas: cenas de Navidad, brindis y fin de año")}
{fila("Para qué", "Reels de la experiencia nocturna, carruseles, un time-lapse de la sala y la voz del equipo")}
{fila("Regla de oro", "No interrumpir el servicio ni la cocina")}
</table>
</div>
<img class="photo rise" src="{P}donlay-sala-lamparas.jpg" alt="La sala de Don Lay con sus lámparas de globo, montada para el servicio" style="width:560px; height:760px; --i:3;">
</div>
{foot("Maen Studios × Don Lay")}
</section>''')

# 4 · Planning por horas
H = [
    ("19:00", "Llegada y montaje", "Reconocimiento del espacio, luz y sonido. Repaso rápido con sala: reservas, mesas de grupo y la mesa del pato.", ""),
    ("19:15", "Primeras preguntas al equipo", "Preguntas breves, solo voz, con micrófono al móvil. Seguirán surgiendo durante la noche.", "Sin interrumpir"),
    ("19:30", "Pilar 01 · Ambiente", "La sala vestida para las fiestas: mesas montadas, velas, el arce, la barra. Vídeo y foto.", "Sala aún vacía"),
    ("20:00", "Pilar 01 · Llegadas", "La entrada, el recibimiento y las primeras mesas. Arranca el time-lapse de la sala.", ""),
    ("20:30", "Pilar 02 · Celebrar", "Cócteles en barra, brindis y mesas de grupo. Vídeo y después foto.", ""),
    ("21:00", "Suplemento · Guiño a la cocina", "Si hay ocasión, quince minutos desde fuera: la zona de dim sum, los cocineros al fuego y el pase.", "Opcional"),
    ("21:15", "Pilar 03 · Servicio en vídeo", "Planos estáticos y con movimiento. Pato cortado en mesa, Mimi en sala, Marco con los vinos.", "Sala llena"),
    ("21:40", "Pilar 03 · Servicio en foto", "Ambiente, mesas, brindis y el equipo en acción.", ""),
    ("22:00", "Cierre", "Se recoge el time-lapse, últimas preguntas si el equipo puede, y recogida.", ""),
]
filas = "".join(
    f'<tr class="rise" style="--i:{n + 2};"><td style="width:150px; font-family:var(--serif); font-size:34px; color:var(--gold); vertical-align:top; padding-top:9px; padding-bottom:9px;">{h}</td>'
    f'<td style="vertical-align:top; padding-top:9px; padding-bottom:9px;"><p style="font-family:var(--serif); font-size:28px; color:var(--cream); line-height:1.15;">{t}</p>'
    f'<p style="font-size:21px; line-height:1.35; margin-top:4px;">{d}</p></td>'
    f'<td style="width:300px; text-align:right; vertical-align:top; padding-top:16px; font-size:18px; letter-spacing:0.1em; text-transform:uppercase; color:var(--gold);">{x}</td></tr>'
    for n, (h, t, d, x) in enumerate(H))
diapo("horario", "Planning por horas", f'''<section id="horario" data-transition="fade" style="padding-top:96px;">
<p class="eyebrow rise" style="--i:0;">Viernes 11 · Planning de rodaje</p>
<h2 class="rise" style="font-size:60px; margin-top:12px; --i:1;">La noche, <i>hora a hora</i></h2>
<table style="margin-top:16px; font-size:21px;">{filas}</table>
</section>''')

# 5 · Bloque Pilar 01
diapo("bloque-ambiente", "Pilar 01 · Ambiente", f'''<section id="bloque-ambiente" class="deep" data-transition="fade" style="display:flex; flex-direction:column; justify-content:center;">
<img class="photo" src="{P}donlay-arbol-rojo.jpg" alt="El arce rojo de Don Lay sobre la barra, con la luz cálida de la noche" style="position:absolute; left:960px; top:0px; width:960px; height:1080px;">
<p class="eyebrow rise" style="--i:0;">Pilar 01 · 19:30 – 20:30</p>
<div class="rule"></div>
<h1 class="rise" style="--i:1;">Ambiente</h1>
<p class="lead rise" style="width:700px; margin-top:32px; --i:2;">Don Lay vestido para las fiestas, antes y durante la llegada de los primeros clientes.</p>
{foot("Don Lay", 704)}
</section>''')

# 6 · Pilar 01 detalle
diapo("ambiente", "La sala, lista para celebrar", f'''<section id="ambiente" data-transition="fade">
{icono("chuan", 1280, 300)}
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Pilar 01 · Ambiente</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">La sala, <i>lista para celebrar</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">Aprovechamos la media hora con la sala vacía para los planos de detalle, y luego contamos cómo se va llenando.</p>
<div class="cards" style="margin-top:48px;">
<div class="card rise" style="--i:3;"><h3>19:30 · Sala vacía</h3><ul><li>Decoración de fiestas y luz de noche</li><li>Mesas montadas, copas y velas</li><li>El arce rojo y la barra</li><li>Planos fijos para el vídeo estático</li></ul></div>
<div class="card rise" style="--i:4;"><h3>20:00 · Llegadas</h3><ul><li>La puerta y el recibimiento</li><li>Abrigos, primeras copas, primeras mesas</li><li>Arranca el time-lapse de la sala</li><li>Fotos de ambiente general</li></ul></div>
</div>
</div>
<div style="display:flex; gap:20px; flex:none;">
{foto("navidad-velas.jpg", "Mesa de Don Lay con velas y detalles navideños", "width:300px; height:600px;", 5)}
{foto("donlay-sala-reservado.jpg", "El reservado de Don Lay, montado para una celebración", "width:300px; height:600px; margin-top:80px;", 6)}
</div>
</div>
{foot("Antes y durante la llegada")}
</section>''')

# 8 · Pilar 02 celebrar
diapo("celebrar", "Pilar 02 · Celebrar", f'''<section id="celebrar" data-transition="fade">
{icono("jia", 1300, 340)}
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Pilar 02 · 20:30 – 21:00</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Celebrar, <i>en plena noche</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">El momento fiestas: cenas de Navidad, grupos y la cuenta atrás hacia fin de año. La barra nos apoya con el cóctel: primero en vídeo y después en foto.</p>
<div class="cards" style="margin-top:48px;">
<div class="card rise" style="--i:3;"><h3>En la barra</h3><ul><li>El bartender prepara el cóctel que quieran destacar</li><li>Copas servidas en barra y en mesa</li></ul></div>
<div class="card rise" style="--i:4;"><h3>En la mesa</h3><ul><li>Brindis y copas en alto</li><li>Mesas de grupo y cenas de empresa</li><li>Risas y platos al centro</li></ul></div>
</div>
</div>
<div style="display:flex; gap:20px; flex:none;">
{foto("compartir-3.jpg", "Referencia: brindis con cócteles sobre una mesa llena de dim sum", "width:250px; height:500px;", 5)}
{video("noche-coctel", "Vídeo de referencia: bartender preparando un cóctel en barra", "width:250px; height:500px; margin-top:70px;", 6)}
{video("noche-barra", "Vídeo de referencia: barra de noche con luz cálida, lámparas y clientes", "width:250px; height:500px; margin-top:140px;", 7)}
</div>
</div>
{foot("Navidad y fin de año")}
</section>''')

# 9 · Bloque Pilar 03
diapo("bloque-servicio", "Pilar 03 · Servicio y experiencia", f'''<section id="bloque-servicio" class="deep" data-transition="fade" style="display:flex; flex-direction:column; justify-content:center;">
<img class="photo" src="{P}carrusel-1.jpg" alt="Referencia: sala llena de comensales de noche, vista desde arriba" style="position:absolute; left:960px; top:0px; width:960px; height:1080px;">
<p class="eyebrow rise" style="--i:0;">Pilar 03 · 21:15 – 22:00</p>
<div class="rule"></div>
<h1 class="rise" style="font-size:120px; --i:1;">Servicio<br>y <i>experiencia</i></h1>
<p class="lead rise" style="width:700px; margin-top:32px; --i:2;">Lo más importante de la noche: la sala llena, el equipo atendiendo y el ambiente nocturno de Don Lay.</p>
{foot("Don Lay", 704)}
</section>''')

# 9b · Pieza principal: rock and roll
TOMAS = [
    "Gente disfrutando: comiendo, riendo, hablando",
    "Mimi llevando la sala: con clientes, con Nieves si está, con camareros y cocineros",
    "Marco gestionando los vinos en bodega y explicándolos a clientes y compañeros",
    "El pato laqueado cortándose",
    "Camareros arriba y abajo",
    "Clientes recibidos en la puerta y acompañados a la mesa",
    "La zona de dim sum trabajando, desde fuera",
    "Los cocineros cocinando, desde fuera",
]
lis = "".join(f'<li style="margin-bottom:12px;">{t}</li>' for t in TOMAS)
diapo("pieza-servicio", "La pieza principal", f'''<section id="pieza-servicio" class="red" data-transition="fade">
{icono("dong", 1340, 420, 600, 560)}
<p class="eyebrow rise" style="--i:0;">Pilar 03 · La pieza principal</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Todo servicio, <i>a todo ritmo</i></h2>
<p class="lead rise" style="width:1560px; margin-top:24px; --i:2;">Un reel hecho solo con tomas de servicio: música muy rápida, cortes rápidos y tomas en movimiento.</p>
<div style="display:flex; gap:80px; margin-top:44px;">
<div style="flex:1; min-width:0;">
<p class="label rise" style="--i:3;">Tomas que no pueden faltar</p>
<ul class="rise" style="margin-top:16px; padding-left:34px; font-size:26px; line-height:1.36; color:#F1E4DA; column-count:2; column-gap:64px; --i:4;">{lis}</ul>
</div>
</div>
<div class="firma rise" style="width:1660px; margin-top:28px; box-sizing:border-box; --i:5;"><p class="label">En todos los recursos</p><p class="txt">Planos detalle, planos medios y planos generales.</p></div>
{foot("Música rápida · cortes rápidos · tomas en movimiento")}
</section>''')

# 10 · Pilar 03 dos vídeos
diapo("servicio-videos", "Dos vídeos de la noche", f'''<section id="servicio-videos" class="red" data-transition="fade">
{icono("dong", 1340, 380, 600, 560)}
<p class="eyebrow rise" style="--i:0;">Pilar 03 · Vídeo</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Dos vídeos, <i>dos ritmos</i></h2>
<div class="cards" style="margin-top:56px; width:1660px;">
<div class="card rise" style="--i:2;"><p class="num">A</p><h3>Estático y cinematográfico</h3><ul><li>Cámara fija en distintos puntos: entrada, barra, mesas, el pase</li><li>Planos largos y limpios, el servicio pasa por delante</li><li>El pato laqueado cortado en mesa por el chef</li><li>Time-lapse de la sala llenándose desde las 20:00</li></ul></div>
<div class="card rise" style="--i:3;"><p class="num">B</p><h3>Dinámico y con movimiento</h3><ul><li>Gente brindando por las fiestas</li><li>Platos llegando al centro de la mesa</li><li>Mimi llevando la sala</li><li>Marco con los vinos, de la bodega a la mesa</li></ul></div>
</div>
<div class="firma rise" style="width:1660px; margin-top:44px; box-sizing:border-box; --i:4;"><p class="label">Plano firma</p><p class="txt">El chef cortando el pato laqueado en mesa, con la sala llena detrás.</p></div>
{foot("Servicio y experiencia")}
</section>''')


# 10b · Pilar 03 vídeos de referencia
diapo("servicio-referencias", "Los vídeos de referencia", f'''<section id="servicio-referencias" class="deep" data-transition="fade">
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Pilar 03 · Referencias en vídeo</p>
<div class="rule"></div>
<h2 class="rise" style="font-size:58px; white-space:nowrap; --i:1;">Así queremos <i>que se vea</i></h2>
<div style="margin-top:36px; display:flex; flex-direction:column; gap:28px;">
<div class="rise" style="border-top:2px solid var(--gold); padding-top:22px; --i:2;"><p class="num" style="font-family:var(--serif); font-size:44px; color:var(--gold);">A</p><h3 style="font-size:40px;">Estático y cinematográfico</h3><p class="body" style="margin-top:10px;">Cámara quieta, el restaurante en movimiento delante: la entrada, el pase, la sala, las mesas.</p></div>
<div class="rise" style="border-top:2px solid var(--gold); padding-top:22px; --i:3;"><p class="num" style="font-family:var(--serif); font-size:44px; color:var(--gold);">B · C</p><h3 style="font-size:40px;">Dinámico y celebración</h3><p class="body" style="margin-top:10px;">El vídeo nocturno que publicó Don Lay, que funcionó muy bien, y una noche de celebración con la cocina a la vista: ritmo, clips cortos, brindis, la barra y el equipo.</p></div>
</div>
</div>
<div style="display:flex; gap:28px; flex:none;">
<div style="display:flex; flex-direction:column; gap:14px; width:262px;">{video("noche-estatico", "Vídeo de referencia A: restaurante grabado con planos estáticos", "width:262px; height:466px;", 4)}<p class="label">A · Estático</p></div>
<div style="display:flex; flex-direction:column; gap:14px; width:262px;">{video("noche-donlay", "Vídeo de referencia B: cobertura nocturna publicada por Don Lay", "width:262px; height:466px;", 5)}<p class="label">B · Don Lay de noche</p></div>
<div style="display:flex; flex-direction:column; gap:14px; width:262px;">{video("noche-celebracion", "Vídeo de referencia C: noche de celebración en un restaurante con cocina abierta", "width:262px; height:466px;", 6)}<p class="label">C · Celebración</p></div>
</div>
</div>
{foot("Referencias de vídeo")}
</section>''')

# 11 · Pilar 03 referencias
diapo("servicio-ref", "El estilo de la noche", f'''<section id="servicio-ref" class="deep" data-transition="fade">
<div style="display:flex; gap:64px; align-items:flex-start;">
<div style="width:560px; flex:none;">
<p class="eyebrow rise" style="--i:0;">Pilar 03 · Referencia visual</p>
<div class="rule"></div>
<h2 class="rise" style="font-size:76px; --i:1;">Luz cálida, <i>sala viva</i></h2>
<p class="lead rise" style="margin-top:28px; --i:2;">Luz de vela, penumbra cálida, mesas llenas y el movimiento real del servicio, sin posados.</p>
<p class="label rise" style="margin-top:40px; --i:3;">Foto · 21:40</p>
<p class="body rise" style="margin-top:12px; --i:4;">La misma dinámica que en vídeo, buscando momentos que muestren fielmente el ambiente.</p>
</div>
<div style="display:grid; grid-template-columns:repeat(3, 330px); gap:20px;">
{foto("amb-velas-mesa.jpg", "Referencia: comensales charlando a la luz de una vela", "width:330px; height:400px;", 3)}
{foto("amb-sala-larga.jpg", "Referencia: mesa larga llena de gente con velas encendidas", "width:330px; height:400px;", 4)}
{foto("amb-sillas-velas.jpg", "Referencia: mesa montada con velas y sillas de madera en penumbra", "width:330px; height:400px;", 5)}
{foto("amb-camarero-movido.jpg", "Referencia: camarero pasando en movimiento junto a un cliente con su copa", "width:330px; height:400px;", 6)}
{foto("amb-vino-mesa.jpg", "Referencia: el sumiller presentando una botella de vino en la mesa", "width:330px; height:400px;", 7)}
{foto("carrusel-3.jpg", "Referencia: comensales charlando y riendo en la mesa, de noche", "width:330px; height:400px;", 8)}
</div>
</div>
{foot("Referencias de ambiente")}
</section>''')

# 11b · Guiño a la cocina
diapo("guino-cocina", "Un guiño a la cocina", f'''<section id="guino-cocina" class="deep" data-transition="fade">
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Suplemento · 21:00 · Si hay ocasión</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Un guiño <i>a la cocina</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">Un extra, no un pilar. No grabamos la preparación de platos ni entramos a molestar: solo tomas externas de la zona de dim sum y de los cocineros, si el servicio lo permite, para que la historia tenga sentido de la cocina a la mesa, como en el vídeo de referencia.</p>
<div class="cards" style="margin-top:48px;">
<div class="card rise" style="--i:3;"><h3>Qué grabamos</h3><ul><li>La zona de dim sum trabajando</li><li>Los cocineros al fuego</li><li>Platos saliendo del pase</li></ul></div>
<div class="card rise" style="--i:4;"><h3>Cómo</h3><ul><li>Desde fuera de la cocina</li><li>Sin pedir platos ni repeticiones</li><li>Con la luz que haya, sin foco</li></ul></div>
</div>
</div>
<div style="display:flex; gap:20px; flex:none;">
{video("noche-cocina-mesa", "Vídeo de referencia: de la cocina a la mesa, con dim sum, té y la barra", "width:300px; height:600px;", 5)}
{foto("donlay-wok-fuego.jpg", "El maestro del wok de Don Lay con la llama encendida", "width:300px; height:600px; margin-top:80px;", 6)}
</div>
</div>
{foot("De la cocina a la mesa")}
</section>''')

# 12 · Testimonios
diapo("testimonios", "La noche, contada por el equipo", f'''<section id="testimonios" class="paper" data-transition="fade" style="padding-top:0;">
<img class="photo" src="{P}equipo-donlay.jpg" alt="El equipo de Don Lay al completo en la sala, bajo el arce rojo" style="position:absolute; left:0px; top:0px; width:1920px; height:490px; object-position:50% 42%;">
<div style="position:absolute; left:0px; top:400px; width:1920px; height:90px; background:linear-gradient(rgba(243,237,228,0), #F3EDE4);"></div>
<div style="position:absolute; left:128px; top:500px; width:1664px;">
<p class="eyebrow rise" style="--i:0;">Storytelling · Durante toda la noche</p>
<h2 class="rise" style="font-size:64px; margin-top:12px; --i:1;">La noche, <i>contada por el equipo</i></h2>
<div style="display:flex; gap:80px; margin-top:28px;">
<div style="flex:1; min-width:0;">
<p class="lead rise" style="font-size:26px; --i:2;">Preguntas breves que van surgiendo en cada momento, solo cuando se da la oportunidad y sin molestar. Un micrófono conectado al móvil, solo voz, para usarla como hilo de los vídeos.</p>
<div class="firma rise" style="margin-top:22px; padding:16px 26px; box-sizing:border-box; --i:3;"><p class="label">Clave</p><p class="txt" style="color:#1D1D1B; font-size:26px;">Que respondan repitiendo la pregunta: «Lo que más destaco del servicio de Don Lay es…». Así la frase se entiende sola.</p></div>
</div>
<div style="width:760px; flex:none;">
<p class="label rise" style="--i:4;">Preguntas de este estilo</p>
<ol class="rise" style="margin-top:12px; padding-left:40px; font-size:25px; line-height:1.4; color:#3A3631; --i:5;">
<li style="margin-bottom:6px;">¿Qué es lo que más destacas del servicio de Don Lay?</li>
<li style="margin-bottom:6px;">¿Qué es lo que más se celebra en Don Lay en estas fechas?</li>
<li style="margin-bottom:6px;">¿Qué es lo que más disfrutan los clientes?</li>
<li>¿Cómo se vive la llegada de fin de año en Don Lay?</li>
</ol>
</div>
</div>
</div>
{foot("Solo voz · Preguntas breves")}
</section>''')

# 16 · Cierre
diapo("cierre", "Cierre", f'''<section id="cierre" class="deep" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:128px;">
<img class="fade" src="{P}icon.png" alt="Icono Don Lay" style="width:96px; height:104px; object-fit:contain; margin-bottom:48px; --i:0;">
<p class="rise" style="font-family:var(--serif); font-size:88px; color:var(--cream); --i:1;">Un honor <i style="color:var(--gold);">al camino</i></p>
<p class="han rise" style="font-size:44px; color:#D4BD8F; margin-top:20px; letter-spacing:0.3em; --i:2;">向道路致敬</p>
<div class="rule" style="margin:56px auto 40px;"></div>
<img class="fade" src="{P}wordmark.png" alt="Don Lay 東來" style="width:560px; height:48px; object-fit:contain; --i:3;">
<p class="body rise" style="margin-top:48px; color:#8C857A; --i:4;">Maen Studios · info@maenstudios.com · maenstudios.com</p>
</section>''')

cab = '''/**
 * Diapositivas del briefing de la cobertura nocturna de Don Lay
 * (viernes 11 de diciembre de 2026), lienzo de 1920×1080.
 *
 * Generadas con scripts/build-donlay-briefing-diciembre.py; no se editan a mano.
 */

import type { DiapoHtml } from "../../barkita/diapos";

export const DIAPOS: DiapoHtml[] = '''
DESTINO.parent.mkdir(parents=True, exist_ok=True)
DESTINO.write_text(cab + json.dumps(D, ensure_ascii=False, indent=2) + ";\n")
print(len(D), "diapositivas")
