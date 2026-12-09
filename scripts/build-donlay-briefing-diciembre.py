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
<p class="rise lead" style="position:relative; margin-top:20px; --i:5;">Viernes 11 de diciembre · 19:00 a 22:00 · Cocina, barra y servicio de cenas</p>
<p style="position:absolute; left:128px; bottom:72px; width:600px; text-align:left; font-size:24px; color:#8C857A;">@donlayrestaurante</p>
<p style="position:absolute; left:1192px; bottom:72px; width:600px; text-align:right; font-family:var(--serif-it); font-size:28px; color:var(--gold);">Don Lay, de noche</p>
</section>''')

# 2 · Enfoque
diapo("enfoque", "Don Lay, de noche", f'''<section id="enfoque" class="red" data-transition="fade">
{icono("yue", 1290, 40, 684, 639)}
<p class="eyebrow rise" style="--i:0;">Cobertura nocturna · Enfoque</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Don Lay, <i>de noche</i></h2>
<p class="lead rise" style="width:1240px; margin-top:32px; --i:2;">Hasta ahora siempre hemos grabado en horario de comidas. Esta vez entramos en el servicio de cenas: el foco está en la experiencia completa, el ambiente de la sala llena y el ritmo de la noche, más que en el plato aislado.</p>
<div class="cards" style="margin-top:72px;">
<div class="card rise" style="--i:3;"><p class="num">01</p><h3>Cocina</h3><p class="txt">El proceso íntegro de dos platos, del producto fresco al emplatado, antes de que empiece el servicio.</p></div>
<div class="card rise" style="--i:4;"><p class="num">02</p><h3>Barra</h3><p class="txt">La propuesta líquida: cócteles en preparación y servidos, mezclados con el movimiento de la noche.</p></div>
<div class="card rise" style="--i:5;"><p class="num">03</p><h3>Servicio y experiencia</h3><p class="txt">La sala llenándose, el equipo atendiendo, el pato cortado en mesa y los brindis.</p></div>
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
{fila("Para qué", "Reels de la experiencia nocturna, carruseles, un time-lapse de la sala y testimonios del equipo")}
{fila("Regla de oro", "No interrumpir el servicio en ningún momento")}
</table>
</div>
<img class="photo rise" src="{P}donlay-sala-lamparas.jpg" alt="La sala de Don Lay con sus lámparas de globo, montada para el servicio" style="width:560px; height:760px; --i:3;">
</div>
{foot("Maen Studios × Don Lay")}
</section>''')

# 4 · Planning por horas
H = [
    ("19:00", "Llegada y montaje", "Reconocimiento del espacio, luz y sonido. Set y foco en cocina. Repaso rápido con cocina y sala: platos, reservas y la mesa del pato.", ""),
    ("19:15", "Testimonios del equipo", "Preguntas cortas a dos o tres personas del equipo, con la sala aún vacía y sin ruido.", "Antes del servicio"),
    ("19:30", "Pilar 01 · Cocina en vídeo", "Los dos platos, de principio a fin. Cámara fija en trípode para clips acelerados.", "45 min"),
    ("20:15", "Pilar 01 · Cocina en foto", "Maestros del wok y del dim sum, ingredientes, texturas y momentos entre cocineros. Se retira el foco.", "Fuera de cocina a las 20:30"),
    ("20:30", "Pilar 02 · Barra", "Cócteles en vídeo y después en foto. Primeros clientes con su copa.", "Arranca el time-lapse de sala"),
    ("21:00", "Pilar 03 · Servicio en vídeo", "Planos estáticos y planos con movimiento. Pato laqueado cortado en mesa.", "Sala llena"),
    ("21:30", "Pilar 03 · Servicio en foto", "Ambiente, mesas, brindis y el equipo en acción.", ""),
    ("22:00", "Cierre", "Se recoge el time-lapse, últimos testimonios si el equipo puede, y recogida.", ""),
]
filas = "".join(
    f'<tr class="rise" style="--i:{n + 2};"><td style="width:150px; font-family:var(--serif); font-size:34px; color:var(--gold); vertical-align:top; padding-top:12px; padding-bottom:12px;">{h}</td>'
    f'<td style="vertical-align:top; padding-top:12px; padding-bottom:12px;"><p style="font-family:var(--serif); font-size:28px; color:var(--cream); line-height:1.15;">{t}</p>'
    f'<p style="font-size:21px; line-height:1.35; margin-top:4px;">{d}</p></td>'
    f'<td style="width:300px; text-align:right; vertical-align:top; padding-top:16px; font-size:18px; letter-spacing:0.1em; text-transform:uppercase; color:var(--gold);">{x}</td></tr>'
    for n, (h, t, d, x) in enumerate(H))
diapo("horario", "Planning por horas", f'''<section id="horario" data-transition="fade" style="padding-top:96px;">
<p class="eyebrow rise" style="--i:0;">Viernes 11 · Planning de rodaje</p>
<h2 class="rise" style="font-size:60px; margin-top:12px; --i:1;">La noche, <i>hora a hora</i></h2>
<table style="margin-top:16px; font-size:21px;">{filas}</table>
</section>''')

# 5 · Bloque Pilar 01
diapo("bloque-cocina", "Pilar 01 · Cocina", f'''<section id="bloque-cocina" class="deep" data-transition="fade" style="display:flex; flex-direction:column; justify-content:center;">
<img class="photo" src="{P}donlay-wok-fuego.jpg" alt="El maestro del wok de Don Lay en su estación, con la llama encendida" style="position:absolute; left:960px; top:0px; width:960px; height:1080px;">
<p class="eyebrow rise" style="--i:0;">Pilar 01 · 19:30 – 20:30</p>
<div class="rule"></div>
<h1 class="rise" style="--i:1;">Cocina</h1>
<p class="lead rise" style="width:700px; margin-top:32px; --i:2;">Dos platos contados de principio a fin, antes de que la cocina entre en el ritmo del servicio.</p>
{foot("Don Lay", 704)}
</section>''')

# 6 · Pilar 01 detalle
diapo("cocina", "Dos platos, de principio a fin", f'''<section id="cocina" data-transition="fade">
{icono("chuan", 1280, 300)}
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Pilar 01 · Cocina</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Dos platos, <i>de principio a fin</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">Grabamos el proceso entero de dos platos de las nuevas sugerencias de temporada: del producto fresco al plato montado, cada paso bien grabado para enseñarlo tal cual es.</p>
<div class="cards" style="margin-top:48px;">
<div class="card rise" style="--i:3;"><h3>19:30 · Vídeo</h3><ul><li>El proceso completo de cada plato</li><li>Cámara fija en trípode para clips acelerados en posproducción</li><li>Foco en cocina, solo hasta las 20:30</li><li>Sonido real: el fuego, el wok, el cuchillo</li></ul></div>
<div class="card rise" style="--i:4;"><h3>20:15 · Foto</h3><ul><li>Maestros del wok y del dim sum</li><li>Ingredientes y texturas en detalle</li><li>Momentos genuinos entre cocineros</li><li>Material para carruseles</li></ul></div>
</div>
</div>
<div style="width:520px; flex:none;">
<p class="label rise" style="--i:5;">Platos a confirmar</p>
<div class="rise" style="margin-top:20px; display:flex; flex-direction:column; gap:22px; --i:6;">
<div style="border-top:2px solid var(--gold); padding-top:18px;"><p style="font-family:var(--serif); font-size:34px; color:var(--cream);">Cordero al wok con cinco especias</p><p class="han" style="font-size:24px; color:var(--gold); letter-spacing:0.25em; margin-top:6px;">葱爆孜然羊肉</p><p style="font-size:22px; color:#C9BFAF; margin-top:6px;">Fuego, volteo y wok hei: el plato más visual.</p></div>
<div style="border-top:2px solid var(--gold); padding-top:18px;"><p style="font-family:var(--serif); font-size:34px; color:var(--cream);">Hakao de cigala y alga nori</p><p class="han" style="font-size:24px; color:var(--gold); letter-spacing:0.25em; margin-top:6px;">紫菜鳌虾饺</p><p style="font-size:22px; color:#C9BFAF; margin-top:6px;">Masa, relleno y pliegue a mano.</p></div>
<div style="border-top:2px solid rgba(212,189,143,0.4); padding-top:18px;"><p style="font-family:var(--serif); font-size:30px; color:#C9BFAF;">Alternativa: cazuela de Black Angus al estilo Sichuan</p><p class="han" style="font-size:22px; color:var(--gold); letter-spacing:0.25em; margin-top:6px;">水煮安格斯牛肉</p></div>
</div>
</div>
</div>
{foot("Del producto fresco al plato montado")}
</section>''')

# 7 · Pilar 01 referencias
diapo("cocina-ref", "Paso a paso", f'''<section id="cocina-ref" class="deep" data-transition="fade">
<p class="eyebrow rise" style="--i:0;">Pilar 01 · Referencia visual</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Cada paso, <i>un plano</i></h2>
<div style="display:grid; grid-template-columns:repeat(5, 312px); gap:24px; margin-top:48px;">
{video("noche-cocina", "Vídeo de referencia: elaboración de un plato paso a paso en cocina", "width:312px; height:420px;", 2)}
{foto("wok-paso-5.jpg", "Referencia: ingredientes en el aire durante el volteo del wok", "width:312px; height:420px;", 3)}
{foto("wok-paso-2.jpg", "Referencia: fideos levantados con el cazo sobre el wok", "width:312px; height:420px;", 4)}
{foto("wok-paso-6.jpg", "Referencia: salteado en el wok visto desde arriba", "width:312px; height:420px;", 5)}
{foto("wok-paso-4.jpg", "Referencia: cocinero emplatando entre las baldas de la cocina", "width:312px; height:420px;", 6)}
</div>
<p class="body rise" style="margin-top:32px; width:1500px; --i:7;">El primer clip es la referencia: el plato paso a paso, con planos limpios y cámara fija. Producto · mise en place · fuego o vapor · punto final · emplatado.</p>
{foot("Referencias de estilo, no de plato")}
</section>''')

# 8 · Pilar 02 cócteles
diapo("barra", "Pilar 02 · La barra", f'''<section id="barra" data-transition="fade">
{icono("jia", 1300, 340)}
<div style="display:flex; gap:72px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Pilar 02 · 20:30 – 21:00</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">La barra, <i>en plena noche</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">La preparación del cóctel al que el equipo quiera dar más protagonismo, al ritmo de la barra. Primero en vídeo y después en foto.</p>
<div class="cards" style="margin-top:48px;">
<div class="card rise" style="--i:3;"><h3>Cómo lo grabamos</h3><ul><li>Partes de la preparación, sin necesidad de ir paso a paso</li><li>Mezclado con el ajetreo del servicio</li></ul></div>
<div class="card rise" style="--i:4;"><h3>Momentos clave</h3><ul><li>El cóctel servido en mesa o en barra</li><li>Un cliente con su copa</li><li>El primer brindis de la noche</li></ul></div>
</div>
</div>
<div style="display:flex; gap:20px; flex:none;">
{foto("donlay-bar-arbol.jpg", "La barra de Don Lay bajo el arce rojo, con el bartender preparando un cóctel", "width:300px; height:600px;", 5)}
{video("noche-coctel", "Vídeo de referencia: bartender preparando un cóctel en barra", "width:300px; height:600px; margin-top:80px;", 6)}
</div>
</div>
{foot("Propuesta líquida · Vídeo y foto")}
</section>''')

# 9 · Bloque Pilar 03
diapo("bloque-servicio", "Pilar 03 · Servicio y experiencia", f'''<section id="bloque-servicio" class="deep" data-transition="fade" style="display:flex; flex-direction:column; justify-content:center;">
<img class="photo" src="{P}carrusel-1.jpg" alt="Referencia: sala llena de comensales de noche, vista desde arriba" style="position:absolute; left:960px; top:0px; width:960px; height:1080px;">
<p class="eyebrow rise" style="--i:0;">Pilar 03 · 21:00 – 22:00</p>
<div class="rule"></div>
<h1 class="rise" style="font-size:120px; --i:1;">Servicio<br>y <i>experiencia</i></h1>
<p class="lead rise" style="width:700px; margin-top:32px; --i:2;">Lo más importante de la noche: la sala llena, el equipo atendiendo y el ambiente nocturno de Don Lay.</p>
{foot("Don Lay", 704)}
</section>''')

# 10 · Pilar 03 dos vídeos
diapo("servicio-videos", "Dos vídeos de la noche", f'''<section id="servicio-videos" class="red" data-transition="fade">
{icono("dong", 1340, 380, 600, 560)}
<p class="eyebrow rise" style="--i:0;">Pilar 03 · Vídeo</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Dos vídeos, <i>dos ritmos</i></h2>
<div class="cards" style="margin-top:56px; width:1660px;">
<div class="card rise" style="--i:2;"><p class="num">A</p><h3>Estático y cinematográfico</h3><ul><li>Cámara fija en distintos puntos: cocina, entrada, mesas, barra</li><li>Planos largos y limpios, el servicio pasa por delante</li><li>El pato laqueado cortado en mesa por el chef</li><li>Time-lapse de la sala llenándose desde las 20:30</li></ul></div>
<div class="card rise" style="--i:3;"><p class="num">B</p><h3>Dinámico y con movimiento</h3><ul><li>Clips cortos y rápidos de la gastronomía</li><li>Gente brindando, platos llegando al centro</li><li>Mimi recomendando la carta</li><li>El sumiller sirviendo los vinos</li></ul></div>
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
<h2 class="rise" style="font-size:72px; --i:1;">Así queremos <i>que se vea</i></h2>
<div style="margin-top:36px; display:flex; flex-direction:column; gap:28px;">
<div class="rise" style="border-top:2px solid var(--gold); padding-top:22px; --i:2;"><p class="num" style="font-family:var(--serif); font-size:44px; color:var(--gold);">A</p><h3 style="font-size:40px;">Estático y cinematográfico</h3><p class="body" style="margin-top:10px;">Cámara quieta, el restaurante en movimiento delante: la entrada, la cocina, la sala, el producto.</p></div>
<div class="rise" style="border-top:2px solid var(--gold); padding-top:22px; --i:3;"><p class="num" style="font-family:var(--serif); font-size:44px; color:var(--gold);">B</p><h3 style="font-size:40px;">Dinámico · el vídeo de Don Lay</h3><p class="body" style="margin-top:10px;">El vídeo nocturno que publicó Don Lay y que funcionó muy bien. Es el estilo que seguimos: ritmo, clips cortos, la barra, el vino y el equipo.</p></div>
</div>
</div>
<div style="display:flex; gap:28px; flex:none;">
<div style="display:flex; flex-direction:column; gap:14px;">{video("noche-estatico", "Vídeo de referencia A: restaurante grabado con planos estáticos", "width:340px; height:604px;", 4)}<p class="label">A · Estático</p></div>
<div style="display:flex; flex-direction:column; gap:14px;">{video("noche-donlay", "Vídeo de referencia B: cobertura nocturna publicada por Don Lay", "width:340px; height:604px;", 5)}<p class="label">B · Don Lay de noche</p></div>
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
<p class="lead rise" style="margin-top:28px; --i:2;">Mesas llenas, manos, copas y el movimiento real del servicio, sin posados.</p>
<p class="label rise" style="margin-top:40px; --i:3;">Foto · 21:30</p>
<p class="body rise" style="margin-top:12px; --i:4;">La misma dinámica que en vídeo, buscando momentos que muestren fielmente el ambiente.</p>
</div>
<div style="display:grid; grid-template-columns:repeat(3, 330px); gap:20px;">
{foto("carrusel-2.jpg", "Referencia: mesas de noche vistas a través de un marco de madera", "width:330px; height:400px;", 3)}
{foto("carrusel-3.jpg", "Referencia: comensales charlando y riendo en la mesa", "width:330px; height:400px;", 4)}
{foto("carrusel-4.jpg", "Referencia: pato laqueado servido con vaporeras de dim sum", "width:330px; height:400px;", 5)}
{foto("compartir-2.jpg", "Referencia: varias manos con palillos compartiendo platos al centro", "width:330px; height:400px;", 6)}
{foto("sala-servicio.jpg", "La sala de Don Lay durante el servicio", "width:330px; height:400px;", 7)}
{foto("pato-maestro.jpg", "El maestro del pato de Don Lay con los patos laqueados", "width:330px; height:400px;", 8)}
</div>
</div>
{foot("Referencias de ambiente")}
</section>''')

# 12 · Testimonios
diapo("testimonios", "Testimonios del equipo", f'''<section id="testimonios" class="paper" data-transition="fade">
<div style="display:flex; gap:96px; align-items:flex-start;">
<div style="flex:1; min-width:0;">
<p class="eyebrow rise" style="--i:0;">Storytelling · 19:15 y 22:00</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">La noche, <i>contada por el equipo</i></h2>
<p class="lead rise" style="margin-top:24px; --i:2;">Preguntas rápidas a varias personas del equipo, de 20 a 30 segundos cada respuesta, para usarlas como hilo de los vídeos. Mejor antes del servicio, con la sala tranquila y buen sonido.</p>
<p class="label rise" style="margin-top:40px; --i:3;">Preguntas de partida</p>
<ol class="rise" style="margin-top:14px; padding-left:40px; font-size:28px; line-height:1.45; color:#3A3631; --i:4;">
<li style="margin-bottom:8px;">¿Cómo cambia Don Lay cuando llega la noche?</li>
<li style="margin-bottom:8px;">¿Qué plato recomendarías a alguien que viene por primera vez a cenar?</li>
<li style="margin-bottom:8px;">¿Cuál es tu momento favorito del servicio?</li>
<li style="margin-bottom:8px;">¿Qué te gusta ver en las mesas en estas fechas?</li>
<li>Define Don Lay en una palabra.</li>
</ol>
</div>
<img class="photo rise" src="{P}mimi-retrato-ref.jpg" alt="Retrato de Mimi, jefa de sala de Don Lay" style="width:520px; height:740px; --i:5;">
</div>
{foot("Pequeños testimonios del personal")}
</section>''')

# 13 · Material y equipo
diapo("material", "Material y reparto", f'''<section id="material" data-transition="fade">
{icono("lai", 1300, 320)}
<p class="eyebrow rise" style="--i:0;">Producción</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Material y <i>reparto</i></h2>
<div class="cards" style="margin-top:56px; width:1660px;">
<div class="card rise" style="--i:2;"><h3>Cámaras</h3><ul><li>Cámara de vídeo en mano</li><li>Cámara de foto</li><li>Segunda cámara fija para el time-lapse de sala</li></ul></div>
<div class="card rise" style="--i:3;"><h3>Soporte y luz</h3><ul><li>Dos trípodes: uno para la cocina y otro fijo en sala</li><li>Foco con difusor, solo en cocina</li><li>En sala, la luz del restaurante</li></ul></div>
<div class="card rise" style="--i:4;"><h3>Sonido y extras</h3><ul><li>Micrófono de solapa para los testimonios</li><li>Baterías y tarjetas de repuesto</li><li>Ropa oscura y discreta</li></ul></div>
</div>
<div class="firma rise" style="width:1660px; margin-top:48px; box-sizing:border-box; --i:5;"><p class="label">Reparto</p><p class="txt">Una persona en vídeo y otra en foto, en paralelo; la cámara fija trabaja sola.</p></div>
{foot("Maen Studios × Don Lay")}
</section>''')

# 14 · A tener en cuenta
diapo("normas", "Durante el servicio", f'''<section id="normas" class="red" data-transition="fade">
{icono("yi", 1300, 320)}
<p class="eyebrow rise" style="--i:0;">Durante el servicio</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">Grabar <i>sin que se note</i></h2>
<div class="cards" style="margin-top:56px; width:1660px;">
<div class="card rise" style="--i:2;"><p class="num">01</p><p class="txt">Nunca cortamos el paso del personal ni frenamos un plato. Si hay que repetir algo, se repite en cocina, no en sala.</p></div>
<div class="card rise" style="--i:3;"><p class="num">02</p><p class="txt">Nada de foco en sala: grabamos con la luz cálida del restaurante, que es la que define la noche.</p></div>
<div class="card rise" style="--i:4;"><p class="num">03</p><p class="txt">Clientes: solo reconocibles si dan su permiso. Si no, manos, copas, espaldas y planos generales.</p></div>
<div class="card rise" style="--i:5;"><p class="num">04</p><p class="txt">Sala avisada de que estamos grabando, y un aviso cuando salga la mesa del pato.</p></div>
</div>
{foot("Maen Studios × Don Lay")}
</section>''')

# 15 · A confirmar
diapo("confirmar", "A confirmar con Don Lay", f'''<section id="confirmar" class="paper" data-transition="fade">
<p class="eyebrow rise" style="--i:0;">Antes del viernes</p>
<div class="rule"></div>
<h2 class="rise" style="--i:1;">A confirmar <i>con Don Lay</i></h2>
<table class="rise" style="margin-top:48px; font-size:28px; width:1500px; --i:2;">
{fila("Platos", "Qué dos platos preparan a las 19:30 y quién de cocina se encarga")}
{fila("Reservas", "Cuántas mesas hay y a qué hora llegan, para saber cuándo se llena la sala")}
{fila("Pato en mesa", "Si hay una mesa con pato laqueado y a qué hora se corta")}
{fila("Barra", "Qué cóctel quieren destacar")}
{fila("Equipo", "Quién atiende los testimonios, si estarán Mimi y el sumiller")}
{fila("Clientes", "Cómo avisar a los clientes y pedir permiso para salir en cámara")}
</table>
{foot("Maen Studios × Don Lay")}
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
