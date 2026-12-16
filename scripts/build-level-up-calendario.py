"""
Calendario de publicaciones de Level Up Workout (Lucía), con la misma estructura
que el de Don Lay: portada, calendario del mes, feed, una diapositiva por reel
(guion, copy, gancho y cierre) y cierre.

Reels los martes, jueves y domingos; nunca en sábado. Los guiones salen de
scripts/build-level-up-propuestas.py, así que título, serie, gancho y cierre
son siempre los de la presentación de guiones.

Para colocar un reel: se añade el día en PLAN[(año, mes)] con el número de
guion y su copy, y se vuelve a ejecutar:

    python3 scripts/build-level-up-calendario.py 2026 12 diciembre

Escribe app/pitch/level-up-calendario/<mes>/{diapos.ts,contenido.ts,page.tsx}.
Los vídeos montados van en contenido.ts (data-slot / data-feed de cada día).
"""

import calendar
import html
import json
import pathlib
import runpy
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
BASE = RAIZ / "app/pitch/level-up-calendario"

NOCHE, MELO, ROTO, INK = "#151F30", "#FFCB9A", "#F7F3EE", "#151F30"
MELO_TXT = "#B0661F"
CARRUSEL = "#A8653F"
POP = "'Poppins', Arial, sans-serif"
PILAR = {"Atraer": "#3E6FA8", "Enseñar": MELO_TXT, "Conectar": "#2F8A6A", "Convertir": NOCHE}

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
ABR = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"]
REEL_DIAS = {1, 3, 6}  # martes, jueves, domingo
# Días sueltos con reel además de los fijos (nunca sábado).
EXTRA = {(2026, 12): {2, 4, 9, 16, 18, 21, 23}}
# Franjas según el Excel de métricas de Lucía (may-oct 2026, 27 publicaciones; horas pasadas a Madrid).
# Lo que mejor funciona es publicar entre las 12:00 y las 13:30. Las tardes y noches rinden mucho menos.
HORAS = {
    0: ("12:00 – 13:30", "mediodía, su mejor franja"),
    1: ("12:00 – 13:30", "los martes de mañana temprano o noche han ido flojos"),
    2: ("12:00 – 13:30", "su mejor reel de miércoles salió a las 12:30"),
    3: ("11:30 – 13:00", "media mañana"),
    4: ("12:00 – 13:30", "o de 19:00 a 20:00, su otro pico"),
    5: ("12:00 – 13:30", "no se publica"),
    6: ("11:30 – 13:00", "los domingos por la tarde rinden poco"),
}
AJUSTES = {(2026, 12): {18}}  # montados pero pendientes de ajustes
# Días fijos que ese mes no llevan reel.
FUERA = {(2026, 12): {1, 3, 6, 22, 24, 27, 29, 31}}  # 22-31 ocultos hasta tener el vídeo
# Ya publicados: siguen en el calendario y el feed, pero sin diapositiva de día
# Reels de prueba: "solo" si el día es solo de prueba, "+" si va además del reel normal
PRUEBA_DIA = {(2026, 12): {4: "+", 8: "+", 13: "+", 16: "solo", 23: "solo"}}
PUBLICADOS = {(2026, 12): {2, 4, 8, 9, 10, 13, 15}}
# Carpeta de Drive de cada día (vídeo y portada para descargar).
DRIVE = {(2026, 12): {
    8: "https://drive.google.com/drive/folders/1NkN0miVKUeHLiXCirKGJQwJFyDyqSGIs",
    13: "https://drive.google.com/drive/folders/1Vedfm6BA6Sk1iv957YXFL4BhRExv_4lk",
    10: "https://drive.google.com/drive/folders/1Bymm4UXYSH5CDYWMsjlV6VKm5Zr-RWkV",
    2: "https://drive.google.com/drive/folders/14UXnHoHOWZlIqu_yv_uDdrvNaS7wM-e7",
    4: "https://drive.google.com/drive/folders/10AV6Z9rRg3ISPKNfcNNZKPYXjqVD5hGD",
    15: "https://drive.google.com/drive/folders/1FyOBALOCaP9VXw0TSmcr28Pubm4S85bj",
    16: "https://drive.google.com/drive/folders/10UdXd6jmI6WCpiGS3bcVNSfqGX0Ld1kT",
    17: "https://drive.google.com/drive/folders/15sRqyjz2ROlLOuhXFLIkFVuPdQIUy9zi",
    21: "https://drive.google.com/drive/folders/1ObMkYj0ffLpJDVJxqG730cHJi-jB1EYW",
    18: "https://drive.google.com/drive/folders/1eYkB3YX9IotdyfErdpsV0sHUlZKYmAGP",
    23: "https://drive.google.com/drive/folders/1rtx1mdyJDDflia_ZmIALtZvEUiFVxmZT",
    20: "https://drive.google.com/drive/folders/1rtx1mdyJDDflia_ZmIALtZvEUiFVxmZT",
}}

WEB = "https://levelup.luciaentrenadorapersonal.com/wp-content/uploads/"

_p = runpy.run_path(str(RAIZ / "scripts/build-level-up-propuestas.py"))
GUIONES = {i + 1: g for i, g in enumerate(_p["G"])}
FOTOS = _p["FOTOS"]


def foto_url(k):
    if k == "pasta":
        return "https://images.unsplash.com/photo-1546549032-9571cd6b27df?fm=jpg&q=70&w=900"
    if k.startswith("/"):  # foto propia (p. ej. un fotograma del vídeo montado)
        return k
    return f"/pitch/level-up/portadas-src/{k}.jpg" if k.startswith("g") else f"{WEB}{FOTOS[k]}"


HASH = "#entrenamientoencasa #entrenamientomujeres #levelupworkout"
PRUEBA = "👇 Prueba Level Up 5 días gratis: enlace en mi bio."

# ── Plan de cada mes ─────────────────────────────────────────────────────
# día -> dict(guion=nº o None, titulo/serie si no hay guion, copy)
PLAN = {
    (2026, 12): {
        # Semana 1: miércoles 2 y viernes 4. El del domingo 6 (Lu 11) no se subió y pasa al martes 15; el jueves 10 va Laponia, recién llegado. Después, primero los reels ya grabados y luego los que faltan por grabar.
        4: dict(montado=True, guion=2, titulo="Entreno completo en 15 minutos", sin_serie=True, cortes=["Entreno completo", "en 15 minutos"], foto="/pitch/level-up-calendario/diciembre/foto-vie-04b.jpg", fondo="center/cover",
               # Ajustado al vídeo montado (Lu 2.2, hook 2).
               gancho="Texto: «¿15 minutos dan para entrenar?» · Reel normal (Lu 2.2): «¿Tienes 15 minutos y piensas que no te va a dar tiempo a entrenar?» · "
                      "Reel de prueba (Lu 2.1, 2.º vídeo del carrusel): «Tengo 15 minutos… no me va a dar tiempo a entrenar… ¿Seguro?»",
               cierre="«¡Ya está! De sobra tiempo para la ducha. Mándaselo a esa persona que siempre te dice que no tiene tiempo. Y a ver qué excusa pone ahora.»",
               copy=(
            "¿Tienes 15 minutos y piensas que no te va a dar tiempo a entrenar?\n\n"
            "Un circuito en casa de 15 minutos: sentadilla búlgara, comandos, abdominales tipo crunch y plancha con saltos. "
            "Haz las repeticiones que sean necesarias para que la última te cueste terminarla. Y aún te sobra tiempo para la ducha.\n\n"
            "Mándaselo a esa persona que siempre te dice que no tiene tiempo. Y a ver qué excusa pone ahora.\n\n"
            f"{PRUEBA}\n\n#entrenamientorapido {HASH}")),
        2: dict(guion=3, montado=True, foto="/pitch/level-up-calendario/diciembre/foto-mie-02.jpg?v=3", fondo="0% 0%/auto 122%",
                titulo="3 claves para que tu entreno funcione", sin_serie=True,
                # El vídeo montado (Lu 3) cambia la segunda clave y el cierre respecto al guion.
                gancho="«Te voy a dar tres claves para que tus entrenamientos sean más eficientes en menos tiempo.»",
                cierre="«¿Y tú tenías en cuenta esto a la hora de entrenar? ¿Conoces alguna otra clave? Te leo en comentarios.»",
                copy=(
            "3 claves para que tus entrenamientos sean más eficientes en menos tiempo.\n\n"
            "1. Ejercicios multiarticulares, en los que trabajas varios músculos a la vez.\n"
            "2. Suficiente intensidad: la última repetición de cada ejercicio te tiene que costar mucho.\n"
            "3. Progresión: amplía el rango de movimiento, añade peso o repeticiones, "
            "o pasa a una versión más complicada del ejercicio que ya dominas.\n\n"
            "¿Tú tenías esto en cuenta a la hora de entrenar? ¿Conoces alguna otra clave? Te leo en comentarios.\n\n"
            "#entrenamientoencasa #entrenamientoprincipiantes #entrenamientomujeres #levelupworkout")),
        8: dict(montado=True, guion=5, titulo="¿Haces abdominales y te duele el cuello?", sin_serie=True,
               cortes=["¿Haces", "abdominales", "y te duele", "el cuello?"], foto="/pitch/level-up-calendario/diciembre/foto-mar-08.jpg?v=2", fondo="70% 0%/auto 125%",
               # Ajustado al vídeo montado (Lu 5.1 reel normal, Lu 5.2 reel de prueba).
               gancho="Texto: «¿Haces abdominales y te duele el cuello?» · Reel normal (Lu 5.1): «¿Haces abdominales y solo notas el cuello?» · "
                      "Reel de prueba (Lu 5.2, 2.º vídeo del carrusel): «Si al hacer abdominales te duele el cuello, para.»",
               cierre="«Comenta ABDOMEN y te envío mi ejercicio preferido para trabajar los abdominales.»",
               copy=(
            "¿Haces abdominales y te duele el cuello?\n\n"
            "Es el error más común al entrenar el abdomen. Queremos subir demasiado y acabamos tirando con las manos de la cabeza.\n\n"
            "Para solucionarlo coloca las manos a los lados de la cabeza, despega solo desde las escápulas hacia arriba y suelta el aire al subir. "
            "Así el trabajo lo hace el abdomen y no el cuello.\n\n"
            "Comenta ABDOMEN y te envío mi ejercicio preferido para trabajar los abdominales.\n\n"
            "Segundo capítulo de «Si notas…». El tercero, el domingo.\n\n"
            f"#abdominales {HASH}")),
        13: dict(montado=True, guion=4, titulo="¿Haces sentadillas y no notas el glúteo?", sin_serie=True,
               cortes=["¿Haces", "sentadillas y no", "notas el glúteo?"], foto="/pitch/level-up-calendario/diciembre/foto-dom-13.jpg?v=2", fondo="center/cover",
               # Ajustado al vídeo montado (Lu 4.1 reel normal, Lu 4.2 reel de prueba). Es el «tercero» que anuncia el copy del martes 8.
               gancho="Texto: «¿Haces sentadillas y no notas el glúteo?» · Reel normal (Lu 4.1): «Si haces sentadillas y solo lo notas en los cuádriceps, mira esto.» · "
                      "Reel de prueba (Lu 4.2, 2.º vídeo del carrusel): «¿Haces sentadillas y no notas que trabajen los glúteos? Mira esto.»",
               cierre="«Guárdalo y pruébalo en tu próximo entreno.»",
               copy=(
            "¿Haces sentadillas y no notas que trabajen los glúteos?\n\n"
            "Para que el glúteo trabaje en la sentadilla tienes que bajar la cadera por debajo de las rodillas. "
            "O lo que es lo mismo, hacer una sentadilla profunda.\n\n"
            "¿No llegas a bajar tanto? Coloca unos libros en el suelo y apoya los talones encima. Te ayudará a bajar un poquito más.\n\n"
            "Guárdalo y pruébalo en tu próximo entreno.\n\n"
            "Tercer capítulo de «Si notas…».\n\n"
            f"#sentadillas #gluteos {HASH}")),
        20: dict(montado=True, guion=9, imagen="/pitch/level-up-calendario/diciembre/dom-20-portada-nueva.jpg?v=1", titulo="¿Adelgazar o ganar fuerza?", sin_serie=True,
               cortes=["¿Adelgazar o", "ganar fuerza?"], foto="/pitch/level-up-calendario/diciembre/foto-dom-20.jpg?v=1", fondo="center/cover",
               # Lu 9.1. El reel de prueba (Lu 9.2) pasa al miércoles 23.
               gancho="Texto: «¿Adelgazar o ganar fuerza?» · Voz: «¿Por qué nos preocupa tanto adelgazar y tan poco ganar fuerza?»",
               cierre="«¿Y tú entrenas principalmente para perder peso o también para ganar fuerza? Te leo.»",
               copy=(
            "¿Por qué nos preocupa tanto adelgazar y tan poco ganar fuerza?\n\n"
            "Lo veo constantemente con las mujeres que me escriben para empezar a entrenar. Llegan preocupadas por perder unos kilos, "
            "pero a medida que entrenan ganan músculo, empiezan a verse mejor y descubren todo lo que su cuerpo es capaz de hacer.\n\n"
            "Y muchas veces ocurre sin haber perdido esos kilos que tanto les preocupaban. Han mejorado su composición corporal y se ven y se sienten mejor.\n\n"
            "Ganar fuerza es mucho más que una cuestión estética. Es sentirte ágil, poder seguir haciendo deporte y mantener tu autonomía a medida que nos hacemos mayores.\n\n"
            "¿Y tú? ¿Entrenas sobre todo para perder peso o también para ganar fuerza? Te leo.\n\n"
            f"#mujeresfuertes {HASH}")),
        23: dict(montado=True, guion=9, imagen="/pitch/level-up-calendario/diciembre/dom-20-portada-nueva.jpg?v=1", titulo="¿Adelgazar o ganar fuerza?", sin_serie=True,
               cortes=["¿Adelgazar o", "ganar fuerza?"], foto="/pitch/level-up-calendario/diciembre/foto-dom-20.jpg?v=1", fondo="center/cover",
               # Reel de prueba Lu 9.2, movido desde el domingo 20.
               gancho="Reel de prueba (Lu 9.2). Mismo vídeo que el del domingo 20 con otro gancho: «Deja de intentar perder kilos. Empieza a sentirte más fuerte.»",
               cierre="«¿Y tú entrenas principalmente para perder peso o también para ganar fuerza? Te leo.»",
               copy=(
            "Deja de intentar perder kilos y empieza a sentirte más fuerte.\n\n"
            "Lo veo constantemente con las mujeres que me escriben para empezar a entrenar. Llegan preocupadas por perder unos kilos, "
            "pero a medida que entrenan ganan músculo, empiezan a verse mejor y descubren todo lo que su cuerpo es capaz de hacer.\n\n"
            "Ganar fuerza es mucho más que una cuestión estética. Es sentirte ágil, poder seguir haciendo deporte y mantener tu autonomía a medida que nos hacemos mayores.\n\n"
            "¿Y tú? ¿Entrenas sobre todo para perder peso o también para ganar fuerza? Te leo.\n\n"
            f"#mujeresfuertes {HASH}")),
        22: dict(guion=6, copy=(
            "¿Haces puente de glúteo y te cargan las lumbares?\n\n"
            "El error: arquear demasiado la espalda. Te enseño a controlar la pelvis y las costillas, "
            "y una alternativa con un recorrido más corto.\n\n"
            "Si quieres un entreno de glúteo para empezar desde cero, comenta NIVEL0 y te lo mando.\n\n"
            f"#gluteos {HASH}")),
        27: dict(guion=17, copy=(
            "Cuando por fin tengo 20 minutos para entrenar…\n\n"
            "Madres que entrenan, esto va por vosotras. Etiqueta a otra madre que lo entienda.\n\n"
            "#madresqueentrenan #maternidad #entrenamientoencasa #levelupworkout")),
        29: dict(guion=18, copy=(
            "Mi mayor motivación cuando salgo a correr.\n\n"
            "Si eres madre, lo entiendes. ¿Te suena?\n\n"
            "#madresqueentrenan #correr #maternidad #levelupworkout")),
        10: dict(montado=True, guion=None, titulo="3 cosas que no sabías de Laponia", serie="Laponia", pilar="Conectar", sin_serie=True,
                 cortes=["3 cosas que", "no sabías", "de Laponia"], foto="/pitch/level-up-calendario/diciembre/foto-jue-17.jpg?v=2", fondo="center/cover",
                 objetivo="Comentarios y cercanía",
                 # Vídeo editado por Lucía; nosotros solo añadimos los subtítulos (Lu Laponia).
                 gancho="«Os explico las tres cosas más curiosas que he aprendido en Laponia, y con la última aún estoy alucinando un poco.»",
                 cierre="«¿Sabíais todo esto? Decidme que lo de las auroras boreales no lo sabíais.»",
                 copy=(
            "Tres cosas que he aprendido en Laponia y que no sabía.\n\n"
            "Los renos de Papá Noel son hembras. Los machos pierden los cuernos a finales de otoño, así que Rodolfo es Rodolfa.\n\n"
            "La casa de verdad de Papá Noel está en Korvatunturi, justo en la frontera entre Finlandia y Rusia.\n\n"
            "Y las auroras boreales casi nunca se ven así a simple vista. Pones el móvil y aparecen.\n\n"
            "¿Cuál de las tres no sabías? Te leo en comentarios.\n\n"
            "#laponia #auroraboreal #viajarenfamilia #navidad")),
        15: dict(montado=True, guion=11, imagen="/pitch/level-up-calendario/diciembre/mar-15-portada-ig.jpg?v=1", titulo="Cambia tu rutina con un plan de ejercicios personalizados", sin_serie=True,
               cortes=["Cambia tu rutina", "con un plan", "de ejercicios", "personalizados"], foto="/pitch/level-up-calendario/diciembre/foto-dom-06.jpg?v=2", fondo="center 100%/auto 117%",
               # Ajustado al vídeo montado (Lu 11): cierra con la palabra clave PLANIFICACIÓN.
               gancho="Texto: «¿No tienes tiempo para entrenar?» · Voz: «Si tienes una amiga que siempre te dice que no tiene tiempo para entrenar, mándale esto.»",
               cierre="«¿Quieres que te envíe un entreno para que pruebes mi método Level Up Workout? Pues escríbeme en comentarios y te lo envío.» En pantalla: «PLANIFICACIÓN»",
               copy=(
            "Si tienes una amiga que siempre te dice que no tiene tiempo para entrenar, mándale esto.\n\n"
            "Una hora buscando qué entreno hacer, cambiando de idea cada vez que aparece un vídeo nuevo. "
            "O 20 minutos con un plan: sabes lo que toca y lo haces.\n\n"
            "No te falta tiempo, te falta un plan.\n\n"
            "¿Quieres que te envíe un entreno para que pruebes mi método Level Up Workout, con más de seis meses de entrenamientos? "
            "Escríbeme PLANIFICACIÓN en comentarios y te lo envío.\n\n"
            f"{HASH}")),
        9: dict(montado=True, titulo="Laponia en familia", serie="Carrusel · Laponia", pilar="Conectar", sin_serie=True,
               foto="/pitch/level-up-calendario/diciembre/mie-09-carrusel.jpg", imagen="/pitch/level-up-calendario/diciembre/mie-09-carrusel.jpg?v=1",
               objetivo="Cercanía y comentarios",
               gancho="Carrusel de fotos del viaje. Portada «Laponia · en familia» con Lucía en la moto de nieve.",
               cierre="Fotos del viaje en familia.",
               copy="Recuerdos desde el Polo Norte."),
        17: dict(montado=True, musica="Daryl Hall &amp; John Oates · You Make My Dreams (Come True)", musica_nota="You Make My Dreams (Come True), de Daryl Hall & John Oates. Al publicar, «Añadir música» y dejar el fragmento al principio de la canción (el riff de teclado del arranque).", audio="/pitch/level-up-calendario/diciembre/jue-17-musica.m4a?v=1", titulo="Lo que nadie te cuenta de tu cuerpo después de los 35", serie="Carrusel · Mitos 35+", pilar="Enseñar",
               objetivo="Guardados y comentarios con EMPEZAR. Refuerza el reel de prueba del miércoles con el mismo mensaje.",
               sin_serie=True, cortes=["Lo que nadie", "te cuenta de tu", "cuerpo después", "de los 35"],
               foto="/pitch/level-up-calendario/diciembre/foto-jue-17-car.jpg?v=1", fondo="center/cover", imagen="/pitch/level-up-calendario/diciembre/jue-17-car-1.jpg?v=1",
               # Carrusel (7 fotos de CLIENTAS FOTOS WEB y POSANDO), misma temática que el Lu 12. Aprobado.
               gancho="Carrusel de 7 diapositivas. Portada «LO QUE NADIE TE CUENTA DE TU CUERPO · después de los 35» sobre la foto de Lucía corrigiendo a una alumna con mancuernas.",
               cierre="«¿Tienes más de 35 y no has empezado? Comenta EMPEZAR y te ayudo con una planificación realista.»",
               copy=(
            "Esto lo veo cada semana con mis alumnas de más de 35.\n\n"
            "Con los años y los cambios hormonales de la perimenopausia y la menopausia podemos perder masa muscular y densidad ósea. "
            "Y casi nadie te lo cuenta hasta que empiezas a notarlo.\n\n"
            "La buena noticia es que se puede frenar entrenando fuerza. No necesitas muchísimo peso ni pasarte horas en el gimnasio. "
            "Necesitas empezar poco a poco y ser constante.\n\n"
            "No es una cuestión de estética. Es llegar a los 60, 70 u 80 con salud y autonomía.\n\n"
            "Si tienes más de 35 y todavía no has empezado, comenta EMPEZAR y te ayudo con una planificación realista para que empieces desde cero.\n\n"
            f"#mujeres35 #menopausia {HASH}")),
        18: dict(montado=True, titulo="Empiezas a entrenar para cambiar tu físico", serie="Trend", pilar="Conectar", sin_serie=True,
               foto="/pitch/level-up-calendario/diciembre/vie-18-portada-nueva.jpg?v=1", imagen="/pitch/level-up-calendario/diciembre/vie-18-portada-nueva.jpg?v=1",
               objetivo="Alcance y compartidos con un trend. Conecta con la parte emocional de entrenar.",
               gancho="Trend en blanco y negro. Texto: «Empiezas a entrenar para cambiar tu físico, pero terminas cambiando…» y va sumando «tu autoestima, tu confianza, tu entorno, tus metas…» hasta «TU VIDA».",
               cierre="«Comenta EMPEZAR y te cuento cómo empezar con Level Up.»",
               copy=(
            "Casi todas mis alumnas llegan buscando un cambio en el espejo. Y lo que cambia de verdad va mucho más allá.\n\n"
            "Empiezan por el físico y acaban ganando confianza, energía, paciencia con ellas mismas y tiempo para cuidarse sin sentirse culpables.\n\n"
            "El cuerpo cambia, claro. Pero lo que más se nota es cómo te sientes el día que te demuestras que eres capaz de ser constante.\n\n"
            "Si quieres que el próximo año sea el tuyo, comenta EMPEZAR y te cuento cómo arrancar con Level Up.\n\n"
            f"#motivacion {HASH}")),
        21: dict(montado=True, musica="Layup · Who You Share It With", musica_nota="Who You Share It With, de Layup. Al publicar, «Añadir música» y dejar el fragmento en la subida del estribillo (minuto 1:05).", audio="/pitch/level-up-calendario/diciembre/lun-21-musica.m4a?v=1", titulo="4 ejercicios que hice embarazada", serie="Carrusel · Embarazo", pilar="Conectar",
               objetivo="Guardados, compartidos y comentarios con YO. Primer carrusel de la serie de los lunes.",
               sin_serie=True, cortes=["4 ejercicios", "que hice", "embarazada"],
               foto="/pitch/level-up-calendario/diciembre/lun-21-car-1.jpg?v=1", fondo="center/cover", imagen="/pitch/level-up-calendario/diciembre/lun-21-car-1.jpg?v=1",
               # Carrusel de 7 diapositivas con fotos y fotogramas de la carpeta EMBARAZADA del Drive de Lucía. Aprobado.
               gancho="Carrusel de 7 diapositivas. Portada «4 ejercicios que hice · embarazada» sobre la foto de Lucía embarazada con la kettlebell.",
               cierre="«¿Quieres la rutina completa? Comenta YO y te la envío.»",
               copy=(
            "Durante el embarazo no dejé de entrenar. Lo adapté.\n\n"
            "Bajé cargas, escuché mucho a mi cuerpo y me quedé con los ejercicios que me sentaban bien. "
            "Sentadilla sumo, sentadilla con balón, curl de bíceps y caminar cada día.\n\n"
            "No se trata de rendir como antes. Se trata de llegar al parto con fuerza y energía, y de recuperarte mejor después.\n\n"
            "Cada embarazo es distinto, así que consulta siempre con tu especialista antes de empezar.\n\n"
            "Si quieres la rutina completa que seguí, comenta YO y te la envío.\n\n"
            f"#embarazo #embarazadaactiva {HASH}")),
        16: dict(montado=True, guion=12, imagen="/pitch/level-up-calendario/diciembre/mie-16-portada-nueva.jpg?v=1", titulo="La importancia de ganar fuerza desde los 35", sin_serie=True,
               cortes=["La importancia de", "ganar fuerza", "desde los 35"], foto="/pitch/level-up-calendario/diciembre/foto-lu12.jpg?v=2", fondo="center/cover",
               # Lu 12, se sube como REEL DE PRUEBA el miércoles 16 (antes jueves 17).
               gancho="Reel de prueba (Lu 12). Texto: «Si quieres empezar a ganar fuerza desde los 35 · Comenta EMPEZAR» · Voz: «¿Por qué es especialmente importante que empecemos a trabajar fuerza las mujeres después de los 35?»",
               cierre="«Comenta EMPEZAR y te ayudo con una planificación realista para que empieces desde cero.»",
               copy=(
            "¿Por qué es tan importante que las mujeres empecemos a entrenar fuerza después de los 35?\n\n"
            "A partir de esta etapa hay algo que deberíamos tener muy presente, cuidar nuestra masa muscular y nuestros huesos. "
            "Con los años, y sobre todo con los cambios hormonales de la perimenopausia y la menopausia, podemos perder masa muscular y densidad ósea.\n\n"
            "La forma de prevenirlo es entrenar la fuerza. No necesitas levantar muchísimo peso ni pasarte horas en el gimnasio. "
            "Necesitas empezar de forma progresiva y ser constante.\n\n"
            "Entrenar fuerza no es solo una cuestión de estética. Es invertir en tu salud, en tu autonomía y en cómo quieres llegar a los 60, 70 u 80 años.\n\n"
            "¿Tienes más de 35 y todavía no has empezado? Comenta EMPEZAR y te ayudo con una planificación realista para que empieces desde cero.\n\n"
            f"#mujeres35 #menopausia {HASH}")),
    },
}

SENALADAS = {
    (2026, 12): {24: "Nochebuena", 25: "Navidad", 31: "Nochevieja"},
}


def did(anio, mes, d):
    return f"{ABR[calendar.weekday(anio, mes, d)]}-{d:02d}"


def es_reel(anio, mes, d):
    if d in FUERA.get((anio, mes), set()):
        return False
    return calendar.weekday(anio, mes, d) in REEL_DIAS or d in EXTRA.get((anio, mes), set())


def publicado(anio, mes, d):
    return d in PUBLICADOS.get((anio, mes), set())


def reels(anio, mes):
    return [d for d in range(1, calendar.monthrange(anio, mes)[1] + 1) if es_reel(anio, mes, d)]


def info(anio, mes, d):
    """Datos del reel de ese día: del guion si lo hay, si no del propio plan."""
    p = PLAN.get((anio, mes), {}).get(d)
    if not p:
        return None
    if p.get("guion"):
        g = GUIONES[p["guion"]]
        return dict(montado=p.get("montado", False), sin_serie=p.get("sin_serie", False), cortes=p.get("cortes"), num=f"{p['guion']:02d}", titulo=p.get("titulo", g["port"]), serie=g["serie"], pilar=g["pilar"],
                    objetivo=g["obj"], foto=p.get("foto", g["foto"]), fondo=p.get("fondo"), gancho=p.get("gancho", g["gancho"]),
                    cierre=p.get("cierre", g["cierre"]), copy=p["copy"], imagen=p.get("imagen"))
    return dict(montado=p.get("montado", False), sin_serie=p.get("sin_serie", False), cortes=p.get("cortes"), fondo=p.get("fondo"), num="", imagen=p.get("imagen"), musica=p.get("musica"), musica_nota=p.get("musica_nota"), audio=p.get("audio"), **{k: p[k] for k in ("titulo", "serie", "pilar", "objetivo", "foto", "gancho", "cierre", "copy")})


def t(s):
    return html.escape(s).replace("\n", "<br>")


def limpio(s):
    import re
    return re.sub(r"<[^>]+>", "", s or "")


FUENTE = "<style>@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');</style>"


def seccion(sid, fondo, color, cuerpo):
    return f'<section id="{sid}" style="background:{fondo};color:{color};font-family:{POP};font-weight:400">\n{FUENTE}{cuerpo}\n</section>'


def cabecera(mes_titulo, color=INK):
    return (f'<p style="position:absolute;left:72px;top:44px;width:800px;font-size:16px;letter-spacing:.5px;line-height:1.2;color:{color};opacity:.6">Level Up Workout · Calendario de publicaciones</p>'
            f'<p style="position:absolute;right:72px;top:44px;width:700px;text-align:right;font-size:16px;letter-spacing:.5px;line-height:1.2;color:{color};opacity:.6">{mes_titulo}</p>'
            '<div style="position:absolute;left:72px;right:72px;top:86px;height:1px;background:rgba(21,31,48,0.1)"></div>')


def portada_reel(w, h, i, radio=0):
    """La portada del reel con la plantilla acordada: foto de Lucía, velo azul noche
    suave, serie en pequeño y título en blanco, centrado en el centro exacto."""
    if not i:
        return (f'<div style="width:{w}px;height:{h}px;background:{NOCHE};color:{MELO};display:flex;align-items:center;justify-content:center;'
                f'border-radius:{radio}px;font-size:{max(12, round(w * .06))}px;letter-spacing:.2em;text-transform:uppercase;font-weight:600">Reel</div>')
    if i.get("imagen"):  # portada real ya diseñada (carruseles publicados)
        return (f'<div style="width:{w}px;height:{h}px;border-radius:{radio}px;background:{NOCHE} url({i["imagen"]}) center/{"contain" if h / w > 1.5 else "cover"} no-repeat"></div>')
    if i.get("cortes"):  # saltos de línea elegidos a mano para la portada
        titulo = "<br>".join(t(x) for x in i["cortes"])
    else:
        titulo = t(i["titulo"]).replace(": ", ":<br>").replace(" vs. ", " vs.<br>") if len(i["titulo"]) > 16 else t(i["titulo"])
    return (f'<div style="position:relative;width:{w}px;height:{h}px;overflow:hidden;border-radius:{radio}px;'
            f'background:#ccc url({foto_url(i["foto"])}) {i.get("fondo") or "center/cover"} no-repeat">'
            '<div style="position:absolute;inset:0;background:rgba(21,31,48,.22)"></div>'
            f'<div style="position:absolute;left:8%;right:8%;top:50%;transform:translateY(-50%);text-align:center;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.55)">'
            + ("" if i.get("sin_serie") else
               f'<div style="font-size:{max(7, round(w * .034))}px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;opacity:.92;margin-bottom:{round(w * .03)}px">{t(i["serie"].split(" · ")[0])}</div>')
            + f'<div style="font-size:{round(w * (.085 if len(i["titulo"]) > 40 else .095))}px;font-weight:700;line-height:1.08">{titulo}</div></div></div>')


# ── Diapositivas ─────────────────────────────────────────────────────────
def portada(anio, mes, mes_titulo):
    n = len(reels(anio, mes))
    asignados = sum(1 for d in reels(anio, mes) if info(anio, mes, d))
    return seccion("portada", NOCHE, ROTO,
        f'<div style="position:absolute;left:0;top:0;width:860px;height:1080px;background:#999 url({WEB}{FOTOS["risa"]}) 45% center/cover no-repeat"></div>'
        f'<p style="position:absolute;left:980px;top:150px;width:800px;font-size:24px;letter-spacing:4px;text-transform:uppercase;color:rgba(247,243,238,.7)">Instagram · @lucia_entrenadorapersonal</p>'
        f'<h1 style="position:absolute;left:980px;top:220px;width:860px;font-size:104px;font-weight:700;line-height:1.02">Calendario de publicaciones</h1>'
        f'<div style="position:absolute;left:980px;top:500px;width:120px;height:4px;background:{MELO}"></div>'
        f'<p style="position:absolute;left:980px;top:540px;width:800px;font-size:76px;font-weight:600;line-height:1.1;color:{MELO}">{mes_titulo}</p>'
        f'<p style="position:absolute;left:980px;bottom:110px;width:800px;font-size:26px;line-height:1.5;color:rgba(247,243,238,.75)">'
        f'{n} reels · martes, jueves y domingo · {asignados} ya con guion y copy</p>')


def calendario_diapo(anio, mes, nombre, mes_titulo):
    sen = SENALADAS.get((anio, mes), {})
    semanas = calendar.Calendar().monthdayscalendar(anio, mes)
    celdas = []
    for semana in semanas:
        for d in semana:
            if not d:
                celdas.append('<div style="border:1px solid rgba(21,31,48,.06)"></div>')
                continue
            reel = es_reel(anio, mes, d)
            i = info(anio, mes, d) if reel else None
            sab = calendar.weekday(anio, mes, d) == 5
            es_car = bool(i) and "Carrusel" in (i.get("serie") or "")
            if reel:
                fondo = f"background:{CARRUSEL if es_car else NOCHE};color:{ROTO};cursor:pointer"
            else:
                fondo = "border:1px solid rgba(21,31,48,.14)" + (";background:rgba(21,31,48,.04)" if sab else "")
            marca = ""
            if d in sen:
                marca = (f'<p style="font-size:14px;font-weight:600;letter-spacing:1px;text-transform:uppercase;'
                         f'color:{MELO if reel else MELO_TXT}">{sen[d]}</p>')
            cuerpo = ""
            if reel:
                cuerpo = (lambda pr: (f'<p style="font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;background:{MELO};color:{INK};padding:2px 7px;align-self:flex-start;border-radius:99px;white-space:nowrap">' + ("Reel de prueba" if pr == "solo" else "+ Reel de prueba") + "</p>") if pr else "")(PRUEBA_DIA.get((anio, mes), {}).get(d)) + (f'<p style="font-size:10.5px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;background:#F4D35E;color:{INK};padding:2px 7px;align-self:flex-start;border-radius:99px;white-space:nowrap">Pendiente de ajustes</p>' if d in AJUSTES.get((anio, mes), ()) else "") + (f'<p style="font-size:13.5px;line-height:1.2;color:{ROTO if es_car else MELO};font-weight:600;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">'
                          + (f'{i["num"] + " · " if i["num"] else ""}{t(i["titulo"])}' if i else "Por asignar") + "</p>"
                          + ('<p style="font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#7FD6B0">✓ Publicado</p>' if publicado(anio, mes, d) else
                             '<p style="font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#7FD6B0">✓ Montado</p>' if i and i["montado"] else ""))
            ir = f'data-ir="{did(anio, mes, d)}" title="Ir al día {d}" ' if reel and not publicado(anio, mes, d) else ""
            celdas.append(
                f'<div {ir}style="display:flex;flex-direction:column;justify-content:space-between;gap:4px;padding:8px 12px;min-height:0;overflow:hidden;{fondo}">'
                f'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px"><p style="font-size:{28 if reel else 24}px;font-weight:700;line-height:1;'
                f'color:{ROTO if reel else "rgba(21,31,48,.7)"}">{d}</p>{marca}</div>{cuerpo}</div>')
    cab = "".join(f'<p style="font-size:20px;letter-spacing:3px;text-align:center;color:rgba(21,31,48,.55)">{l}</p>' for l in "LMXJVSD")
    rejilla = (f'<div style="position:absolute;left:72px;top:140px;width:1200px;height:860px;display:flex;flex-direction:column;gap:14px">'
               f'<div style="display:flex;align-items:baseline;gap:24px"><h2 style="font-size:60px;font-weight:700;line-height:1">Calendario</h2>'
               f'<p style="font-size:48px;font-weight:600;line-height:1;color:{MELO_TXT}">{nombre}</p></div>'
               f'<div style="flex:1;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:28px repeat({len(semanas)},minmax(0,1fr));gap:8px;min-height:0">{cab}{"".join(celdas)}</div></div>')
    n = len(reels(anio, mes))
    asig = sum(1 for d in reels(anio, mes) if info(anio, mes, d))
    mont = sum(1 for d in reels(anio, mes) if (info(anio, mes, d) or {}).get("montado"))
    pub = sum(1 for d in reels(anio, mes) if publicado(anio, mes, d))
    car = sum(1 for d in reels(anio, mes) if "Carrusel" in ((info(anio, mes, d) or {}).get("serie") or ""))
    fechas = " · ".join(f"<b>{d}</b> {v}" for d, v in sorted(sen.items()) if v != "Laponia")
    lap = sorted(d for d, v in sen.items() if v == "Laponia")
    leyenda = (f'<div style="position:absolute;left:1310px;top:140px;width:538px;height:860px;box-sizing:border-box;background:{NOCHE};color:{ROTO};padding:46px 50px;display:flex;flex-direction:column;gap:22px">'
               '<p style="font-size:20px;letter-spacing:4px;text-transform:uppercase;color:rgba(247,243,238,.7)">Instagram</p>'
               f'<div style="background:{ROTO};color:{INK};padding:20px 22px;display:flex;flex-direction:column;gap:12px">'
               f'<div style="display:flex;gap:14px;align-items:center"><div style="width:26px;height:26px;flex-shrink:0;background:{NOCHE}"></div><p style="font-size:22px"><b>Reel</b> · martes, jueves y domingo'
               + ((" (+ " + " y ".join(f"{DIAS[calendar.weekday(anio, mes, x)].lower()} {x}" for x in sorted(x for x in EXTRA.get((anio, mes), ()) if "Carrusel" not in ((info(anio, mes, x) or {}).get("serie") or ""))) + ")") if EXTRA.get((anio, mes)) else "") + '</p></div>'
               f'<div style="display:flex;gap:14px;align-items:center"><div style="width:26px;height:26px;flex-shrink:0;background:{CARRUSEL}"></div><p style="font-size:22px"><b>Carrusel</b> · uno a la semana</p></div>'
               '</div>'
               + (f'<p style="font-size:22px;line-height:1.5;color:rgba(247,243,238,.85)"><b style="color:{MELO}">Laponia</b> · del {lap[0]} al {lap[-1]}: los reels de esa semana, programados antes de irse.</p>' if lap else "")
               + (f'<p style="font-size:22px;line-height:1.5;color:rgba(247,243,238,.85)">Fechas: {fechas}</p>' if fechas else "")
               + '<div style="flex:1"></div>'
               f'<p style="font-size:84px;font-weight:700;line-height:1;color:{MELO}">{n}</p>'
               f'<p style="font-size:34px;font-weight:600;line-height:1.1">publicaciones</p><p style="font-size:24px;color:rgba(247,243,238,.85)">{n - car} reels · {car} carruseles</p>'
               f'<p style="font-size:22px;line-height:1.5;color:rgba(247,243,238,.75)">{mont} ya montadas, {pub} ya publicadas. Pulsa un día pendiente para ver su reel.</p></div>')
    return seccion("calendario", ROTO, INK, cabecera(mes_titulo) + rejilla + leyenda)


def feed(anio, mes, nombre, mes_titulo):
    # Solo los reels que ya tienen vídeo montado (y por tanto portada).
    dias = [d for d in reversed(reels(anio, mes)) if (info(anio, mes, d) or {}).get("montado") and PRUEBA_DIA.get((anio, mes), {}).get(d) != "solo"]
    cw, ch, gap = 140, 187, 3
    celdas = ""
    for d in dias:
        i = info(anio, mes, d)
        ir = "" if publicado(anio, mes, d) else f'data-ir="{did(anio, mes, d)}" '
        celdas += (f'<div {ir}data-feed="{did(anio, mes, d)}" style="position:relative;width:{cw}px;height:{ch}px;overflow:hidden;cursor:{"default" if ir == "" else "pointer"}">'
                   + (f'<div style="position:absolute;inset:0;background:{NOCHE} url({i["imagen"]}) center/cover no-repeat"></div>' if i.get("imagen") and "Carrusel" in (i.get("serie") or "") else f'<div style="position:absolute;left:0;top:{-round((cw * 16 / 9 - ch) / 2)}px">{portada_reel(cw, round(cw * 16 / 9), i)}</div>')
                   +
                   f'<p style="position:absolute;left:6px;bottom:4px;font-size:11px;font-weight:600;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)">{DIAS[calendar.weekday(anio, mes, d)][:3].upper()} {d}</p></div>')
    filas = -(-len(dias) // 3)
    alto_grid = filas * ch + (filas - 1) * gap
    movil = (f'<div style="position:absolute;left:1000px;top:112px;width:470px;height:900px;background:{NOCHE};border-radius:64px;box-shadow:0 30px 70px rgba(21,31,48,.28)"></div>'
             f'<div style="position:absolute;left:1014px;top:126px;width:442px;height:872px;background:#fff;border-radius:52px;overflow:hidden;color:#111;display:flex;flex-direction:column">'
             '<div style="height:40px;flex:none;display:flex;justify-content:center;align-items:center"><div style="width:120px;height:28px;background:#111;border-radius:99px"></div></div>'
             '<p style="flex:none;padding:2px 18px 8px;font-weight:700;font-size:18px">lucia_entrenadorapersonal</p>'
             '<div style="flex:none;display:flex;align-items:center;gap:22px;padding:0 18px 10px">'
             '<div style="width:78px;height:78px;border-radius:99px;flex:none;background:#ddd url(/pitch/level-up/marca/perfil-actual.png) center/cover"></div>'
             '<div style="flex:1;display:flex;justify-content:space-between;font-size:12px;text-align:center">'
             '<p><b style="font-size:16px">517</b><br>publicaciones</p><p><b style="font-size:16px">26,3 mil</b><br>seguidores</p><p><b style="font-size:16px">—</b><br>seguidos</p></div></div>'
             '<div style="flex:none;padding:0 18px 12px;font-size:12.5px;line-height:1.38">'
             '<p style="font-weight:700">Lucía | Entrenadora personal para mujeres</p>'
             '<p>🎓 Graduada en Ciencias del Deporte</p><p>Entrenamiento para mujeres online, en casa y desde cero</p>'
             '<p>✨ Founder de Level Up Workout</p><p>👇 Prueba 5 días gratis</p>'
             '<p style="font-weight:600;color:#00376B">levelup.luciaentrenadorapersonal.com</p></div>'
             '<div style="flex:none;display:flex;justify-content:space-around;border-top:1px solid #eee;padding:8px 0;font-size:13px;font-weight:600;color:#999"><span>▦</span><span style="color:#111">▶</span><span>☺</span></div>'
             f'<div style="flex:none;display:grid;grid-template-columns:repeat(3,{cw}px);gap:{gap}px;justify-content:center;height:{alto_grid}px">{celdas}</div></div>')
    izq = (f'<div style="position:absolute;left:72px;top:150px;width:820px;display:flex;flex-direction:column;gap:24px">'
           '<p style="font-size:22px;letter-spacing:4px;text-transform:uppercase;color:rgba(21,31,48,.6)">@lucia_entrenadorapersonal</p>'
           f'<h2 style="font-size:72px;font-weight:700;line-height:1">Feed de <span style="color:{MELO_TXT}">{nombre}</span></h2>'
           f'<p style="font-size:26px;line-height:1.5;color:rgba(21,31,48,.8)">Así se verá la pestaña de reels con la bio propuesta. Salen los {len(dias)} reels del mes ya publicados o montados, el más reciente arriba a la izquierda; el resto se irá añadiendo a medida que estén listos.</p>'
           '<p style="font-size:24px;line-height:1.5;color:rgba(21,31,48,.62)">Todas las portadas con la misma plantilla y el título en el centro, para que se lea en el recorte del perfil. Pulsa una para ir a su día.</p></div>')
    return seccion("feed", ROTO, INK, cabecera(mes_titulo) + izq + movil)


FEED_NUEVO = [  # (foto, píldora, frase, palabra clave, brillo melocotón, fijada, carrusel)
    ("p1", "Empieza aquí", "Si no eres constante", "mira esto", True, True, False),
    ("p2", "Reflexión", "¿Lo habías", "pensado?", False, True, False),
    ("p3", "Conóceme", "Un poco", "sobre mí", False, True, False),
    ("d21", "Carrusel", "4 ejercicios que hice", "embarazada", True, False, True),
    ("d20", "Mitos 35+", "¿Adelgazar o", "ganar fuerza?", False, False, False),
    ("d18", "Trend", "Empiezas por el físico", "y cambia tu vida", False, False, False),
    ("d17", "Carrusel", "Lo que nadie te cuenta", "después de los 35", True, False, True),
    ("d15", "¿Te ha pasado?", "Cambia tu rutina", "con un plan", False, False, False),
    ("d13", "Si notas…", "¿Haces sentadillas", "y no notas el glúteo?", False, False, False),
    ("d10", "Laponia", "3 cosas que", "no sabías", True, False, False),
    ("d09", "Carrusel", "Laponia", "en familia", False, False, True),
    ("d08", "Si notas…", "¿Haces abdominales", "y te duele el cuello?", False, False, False),
    ("d04", "¿Te ha pasado?", "Entreno completo", "en 15 minutos", True, False, False),
    ("d02", "Nivel 0", "3 claves para que", "tu entreno funcione", False, False, False),
]


def portada_nueva(w, h, foto, pill, frase, kw, brillo=False, fijada=False, car=False):
    k = w / 168
    px = lambda v: f"{v * k:.1f}px"
    brillo_css = (f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,203,154,.5) 0%,rgba(255,203,154,.18) 22%,rgba(255,203,154,0) 40%)"></div>' if brillo else "")
    icono = ""
    if fijada:
        icono = f'<svg aria-hidden="true" width="{px(13)}" height="{px(13)}" viewBox="0 0 24 24" fill="#fff" style="position:absolute;top:{px(7)};right:{px(7)};filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))"><path d="M16 3l5 5-3 1-4 4 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 4-4z"/></svg>'
    elif car:
        icono = f'<svg aria-hidden="true" width="{px(13)}" height="{px(13)}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" style="position:absolute;top:{px(7)};right:{px(7)};filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))"><rect x="7" y="3" width="14" height="14" rx="2"/><path d="M3 7v12a2 2 0 0 0 2 2h12"/></svg>'
    return (f'<div style="position:relative;width:{w}px;height:{h}px;overflow:hidden;background:{NOCHE} url(/pitch/level-up-calendario/diciembre/feed2-{foto}.jpg?v=2) center/cover">'
            '<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,203,154,0) 55%,rgba(255,203,154,.26) 100%)"></div>'
            '<div style="position:absolute;inset:0;background:radial-gradient(ellipse 85% 30% at 50% 52%,rgba(28,36,51,.42),rgba(28,36,51,0) 100%)"></div>'
            + brillo_css +
            f'<div style="position:absolute;left:{px(8)};right:{px(8)};top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:{px(2)};text-align:center;color:#fff;text-shadow:0 1px {px(10)} rgba(10,14,22,.35)">'
            f'<p style="font-family:Jost,{POP};font-size:{px(12.5)};font-weight:700;line-height:1.05;letter-spacing:{px(.3)};text-transform:uppercase">{t(frase)}</p>'
            f'<p style="font-family:Pacifico,cursive;font-size:{px(17)};line-height:1.25;color:{MELO}">{t(kw)}</p></div>{icono}</div>')


def feed_nuevo(mes_titulo):
    cw, ch, gap = 168, 224, 3
    celdas = "".join(portada_nueva(cw, ch, *x) for x in FEED_NUEVO)
    movil = (f'<div style="position:absolute;left:1180px;top:112px;width:546px;height:900px;background:{NOCHE};border-radius:64px;box-shadow:0 20px 50px rgba(21,31,48,.2)"></div>'
             f'<div style="position:absolute;left:1194px;top:126px;width:518px;height:872px;background:#fff;border-radius:52px;overflow:hidden;display:flex;flex-direction:column">'
             '<div style="height:40px;flex:none;display:flex;justify-content:center;align-items:center"><div style="width:120px;height:28px;background:#111;border-radius:99px"></div></div>'
             '<p style="flex:none;padding:2px 18px 10px;font-weight:700;font-size:16px;color:#111">lucia_entrenadorapersonal</p>'
             f'<div data-no-nav style="flex:1;overflow-y:auto;overflow-x:hidden;scrollbar-width:none"><div style="display:grid;grid-template-columns:repeat(3,{cw}px);gap:{gap}px;justify-content:center">{celdas}</div></div></div>')
    fuentes = "<style>@import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Jost:wght@400;600;700&display=swap');</style>"
    izq = (f'<div style="position:absolute;left:72px;top:150px;width:900px;display:flex;flex-direction:column;gap:14px">'
           '<p style="font-size:13px;letter-spacing:4px;text-transform:uppercase;color:rgba(21,31,48,.5)">Propuesta</p>'
           '<h2 style="font-size:56px;font-weight:700;line-height:1.05">Nuevo feed</h2>'
           '<p style="font-size:18px;line-height:1.6;color:rgba(21,31,48,.75);max-width:760px">Las tres fijadas, lo publicado este mes y lo que está por salir, con las mismas fotos pero con una estética común. Desliza dentro del móvil para ver todo el feed.</p>'
           '<div style="margin-top:22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 40px;max-width:820px">'
           + "".join(f'<div style="padding-top:14px;border-top:1px solid rgba(21,31,48,.1)"><p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{MELO_TXT}">{a}</p><p style="margin-top:6px;font-size:15.5px;line-height:1.55;color:rgba(21,31,48,.8)">{b}</p></div>'
                     for a, b in [("Una sola fórmula", "Frase en mayúsculas y palabra clave en letra manuscrita, siempre en el centro y sin etiquetas."),
                                  ("Un solo acento", "Melocotón para la palabra clave y un degradado melocotón muy suave sobre la foto, a veces como brillo detrás del título."),
                                  ("La misma luz", "Todas las fotos con el mismo ajuste cálido. Nada de blanco y negro."),
                                  ("Siempre Lucía", "Una persona en cada portada, con la cara a la vista y sin texto encima.")])
           + '</div></div>')
    ref = (f'<div style="position:absolute;left:72px;top:880px;width:820px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:22px;border-top:1px solid rgba(21,31,48,.1)">'
           '<div><p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:rgba(21,31,48,.5)">Referencia principal</p>'
           '<p style="margin-top:6px;font-size:17px;font-weight:600">@embarazoyejercicio · Fit Preggo</p></div>'
           f'<a data-no-nav href="https://www.instagram.com/embarazoyejercicio/" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 22px;border-radius:99px;background:{NOCHE};color:{ROTO};font-size:14px;font-weight:600;text-decoration:none">Ver el perfil →</a></div>')
    return {"id": "feed-nuevo", "titulo": "Nuevo feed", "html": seccion("feed-nuevo", ROTO, INK, fuentes + cabecera(mes_titulo) + izq + ref + movil)}


def codigo_visual(mes_titulo):
    fuentes = "<style>@import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Jost:wght@400;600;700&display=swap');</style>"
    lab = lambda x: f'<p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:rgba(21,31,48,.5)">{x}</p>'
    colores = "".join(
        f'<div style="display:flex;flex-direction:column;gap:8px"><div style="width:130px;height:84px;border-radius:12px;background:{c};box-shadow:inset 0 0 0 1px rgba(21,31,48,.1)"></div>'
        f'<p style="font-size:15px;font-weight:600">{n}</p><p style="font-size:13px;color:rgba(21,31,48,.6)">{h} · {u}</p></div>'
        for n, c, h, u in [("Crema", "#F4EEE6", "#F4EEE6", "fondos"), ("Azul noche", NOCHE, "#151F30", "texto y velo"),
                           ("Melocotón", MELO, "#FFCB9A", "único acento"), ("Arena", "#E6DDD1", "#E6DDD1", "neutro")])
    tipos = ('<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px">'
             '<div style="background:#fff;border-radius:14px;padding:22px 26px;display:flex;flex-direction:column;gap:6px">'
             '<p style="font-family:Jost,sans-serif;font-size:34px;font-weight:700;letter-spacing:1px;text-transform:uppercase">La frase</p>'
             '<p style="font-size:14px;line-height:1.5;color:rgba(21,31,48,.65)">Jost negrita en mayúsculas. Corta, máximo cuatro palabras.</p></div>'
             f'<div style="background:{NOCHE};border-radius:14px;padding:22px 26px;display:flex;flex-direction:column;gap:6px">'
             f'<p style="font-family:Pacifico,cursive;font-size:36px;line-height:1.25;color:{MELO}">palabra clave</p>'
             '<p style="font-size:14px;line-height:1.5;color:rgba(247,243,238,.8)">Pacifico en melocotón. Una o dos palabras, siempre debajo.</p></div></div>')
    reglas = "".join(
        f'<div style="display:flex;gap:14px"><p style="font-family:Pacifico,cursive;font-size:24px;line-height:1;color:{MELO_TXT};width:26px;flex:none">{n}</p>'
        f'<div style="display:flex;flex-direction:column;gap:3px"><p style="font-size:15px;font-weight:600">{a}</p><p style="font-size:14px;line-height:1.5;color:rgba(21,31,48,.68)">{b}</p></div></div>'
        for n, (a, b) in enumerate([("Lucía en el centro", "Una persona en cada portada, con la cara a la vista. El título nunca la tapa."),
                                    ("Un solo acento", "Melocotón para la palabra clave. Ningún otro color de texto."),
                                    ("Degradado sutil", "Un velo melocotón suave abajo y, en algunas portadas, un brillo arriba."),
                                    ("La misma luz", "El mismo ajuste cálido en todas las fotos y vídeos. Nunca blanco y negro."),
                                    ("Ropa y fondos", "Crema, blanco, azul marino o melocotón. Fondos limpios y ordenados."),
                                    ("Sin etiquetas", "Solo frase y palabra clave, centradas, para que se lean en el feed.")], 1))
    izq = (f'<div style="position:absolute;left:72px;top:140px;width:1060px;display:flex;flex-direction:column;gap:30px">'
           '<div style="display:flex;flex-direction:column;gap:10px"><p style="font-size:13px;letter-spacing:4px;text-transform:uppercase;color:rgba(21,31,48,.5)">Guía</p>'
           f'<h2 style="font-size:56px;font-weight:700;line-height:1.05">Código visual <span style="font-family:Pacifico,cursive;font-weight:400;color:{MELO_TXT}">Level Up</span></h2></div>'
           f'<div style="display:flex;flex-direction:column;gap:14px">{lab("Colores")}<div style="display:flex;gap:26px">{colores}</div></div>'
           f'<div style="display:flex;flex-direction:column;gap:14px">{lab("Tipografía")}{tipos}</div>'
           f'<div style="display:flex;flex-direction:column;gap:16px">{lab("Reglas")}<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 34px">{reglas}</div></div></div>')
    ejemplo = (f'<div style="position:absolute;left:1270px;top:130px;display:flex;flex-direction:column;gap:12px;align-items:center">'
               '<div style="width:486px;height:864px;border-radius:18px;overflow:hidden;box-shadow:0 14px 40px rgba(21,31,48,.16);background:#151F30 url(/pitch/level-up-calendario/diciembre/dom-20-portada-nueva.jpg?v=1) center/cover"></div>'
               '<p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:rgba(21,31,48,.5)">Ejemplo · portada de reel</p></div>')
    return {"id": "codigo-visual", "titulo": "Código visual", "html": seccion("codigo-visual", ROTO, INK, fuentes + cabecera(mes_titulo) + izq + ejemplo)}


def dia(anio, mes, d, nombre, mes_titulo):
    wd = calendar.weekday(anio, mes, d)
    sid = did(anio, mes, d)
    i = info(anio, mes, d)
    sen = SENALADAS.get((anio, mes), {}).get(d)
    chips = f'<p style="font-size:20px;letter-spacing:2px;text-transform:uppercase;background:{NOCHE};color:{ROTO};padding:10px 20px">' + ("Carrusel" if i and "Carrusel" in (i.get("serie") or "") else "Reel") + '</p>'
    pr = PRUEBA_DIA.get((anio, mes), {}).get(d)
    if pr:
        chips += f'<p style="font-size:20px;letter-spacing:1px;background:{MELO};color:{INK};padding:10px 20px;font-weight:700">' + ("Reel de prueba" if pr == "solo" else "+ Reel de prueba (2.º vídeo)") + '</p>'
    if i:
        chips += f'<p style="font-size:20px;letter-spacing:1px;background:#fff;color:{INK};padding:10px 20px;border:1px solid rgba(21,31,48,.15)">{t(i["serie"])}</p>'
        chips += f'<p style="font-size:20px;letter-spacing:1px;background:{PILAR.get(i["pilar"], NOCHE)};color:#fff;padding:10px 20px">{t(i["pilar"])}</p>'
    if i and i["montado"]:
        chips += '<p style="font-size:20px;letter-spacing:1px;background:#2F8A6A;color:#fff;padding:10px 20px;font-weight:600">✓ Vídeo montado</p>'
    if sen:
        chips += f'<p style="font-size:20px;letter-spacing:1px;background:{MELO};color:{INK};padding:10px 20px;font-weight:600">{sen}</p>'
    titulo = (f'<p style="font-size:24px;font-weight:600;line-height:1.25">{(i["num"] + " · ") if i["num"] else ""}{t(i["titulo"])}</p>'
              if i else '<p style="font-size:24px;font-weight:600;line-height:1.25;color:rgba(21,31,48,.35)">Reel por asignar</p>')
    copy = i["copy"] if i else ""
    caja = ('<div style="display:flex;flex-direction:column;gap:12px;width:680px;margin-top:18px;padding-top:22px;border-top:1px solid rgba(21,31,48,.1)">'
            f'<p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:{MELO_TXT};font-weight:600">Copy</p>'
            + (f'<p data-no-nav style="font-size:15.5px;line-height:1.6;color:rgba(21,31,48,.82);user-select:text;cursor:text">{t(copy)}</p>' if copy
               else '<p style="font-size:15.5px;line-height:1.6;color:rgba(21,31,48,.4)">Pendiente.</p>') + '</div>')
    izq = (f'<div style="position:absolute;left:72px;top:150px;width:720px;display:flex;flex-direction:column;gap:12px">'
           f'<p style="font-size:13px;letter-spacing:4px;text-transform:uppercase;color:rgba(21,31,48,.5)">{"Carrusel" if "Carrusel" in ((i or {}).get("serie") or "") else "Reel"}</p>'
           f'<h2 style="font-size:56px;font-weight:700;line-height:1">{DIAS[wd]} {d}</h2>'
           f'{titulo}{caja}</div>')
    car = "Carrusel" in ((i or {}).get("serie") or "")
    sw, sh = (520, 650) if car else (380, 676)
    dx = 930 + sw + 70
    mus = (i or {}).get("musica")
    cab_ig = (f'<div style="position:absolute;left:930px;top:104px;width:{sw}px;display:flex;align-items:center;gap:12px">'
              '<div style="width:46px;height:46px;border-radius:99px;flex:none;background:#ddd url(/pitch/level-up/marca/perfil-actual.png) center/cover;box-shadow:0 0 0 2px #fff,0 0 0 4px #E1306C"></div>'
              '<div style="display:flex;flex-direction:column;gap:2px;min-width:0">'
              f'<p style="font-size:17px;font-weight:700;color:{INK}">lucia_entrenadorapersonal</p>'
              f'<p style="font-size:15px;color:{INK};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">♫ {mus}</p></div>'
              f'<p style="margin-left:auto;font-size:22px;font-weight:700;color:{INK}">···</p></div>') if mus else ""
    reel = (
            f'<div data-slot="{sid}" data-tipo="{"carrusel" if car else "reel"}" style="position:absolute;overflow:hidden;left:930px;top:170px;width:{sw}px;height:{sh}px;border-radius:18px;box-shadow:0 14px 40px rgba(21,31,48,.14)">'
            f'{portada_reel(sw, sh, i, 18)}</div>'
            + ((f'<audio id="aud-{sid}" src="{i["audio"]}" loop preload="none"></audio>'
               f'<button data-no-nav type="button" aria-label="Activar sonido" onclick="var a=document.getElementById(\'aud-{sid}\'),b=this;if(!a._io){{a._io=new IntersectionObserver(function(e){{if(!e[0].isIntersecting&amp;&amp;!a.paused){{a.pause();b.querySelector(\'.on\').style.display=\'none\';b.querySelector(\'.off\').style.display=\'block\'}}}});a._io.observe(b)}}if(a.paused){{a.play();this.querySelector(\'.off\').style.display=\'none\';this.querySelector(\'.on\').style.display=\'block\';this.setAttribute(\'aria-label\',\'Silenciar\')}}else{{a.pause();this.querySelector(\'.on\').style.display=\'none\';this.querySelector(\'.off\').style.display=\'block\';this.setAttribute(\'aria-label\',\'Activar sonido\')}}" '
               f'style="position:absolute;z-index:6;left:{930 + sw - 64}px;top:{170 + sh - 64}px;width:44px;height:44px;border:0;border-radius:99px;background:rgba(20,20,20,.7);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0">'
               '<svg class="off" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
               '<svg class="on" style="display:none" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg></button>') if (i or {}).get("audio") else '')
            + f'<div data-horas="{sid}" style="position:absolute;left:930px;top:{170 + sh + 26}px;display:flex;align-items:center;gap:10px">'
            '<p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:rgba(21,31,48,.5)">Mejor hora</p>'
            f'<p style="font-size:15px;color:{INK};font-weight:600">{HORAS[wd][0]}</p>'
            f'<p style="font-size:12.5px;color:rgba(21,31,48,.5)">· {HORAS[wd][1]}</p></div>')
    der = ""
    if i:
        bloques = [("Gancho", limpio(i["gancho"]), "#DDF1E4"), ("Cierre", limpio(i["cierre"]), "#DCE7F8"), ("Objetivo", i["objetivo"], "#FFF1E2")]
        if i.get("musica"):
            bloques.append(("Música · añadir en Instagram", i.get("musica_nota") or f"{i['musica']}. Al publicar, «Añadir música» y elegir el fragmento más reconocible.", "#F1E6F5"))
        der = f'<div style="position:absolute;left:{dx}px;top:170px;width:{1848 - dx}px;display:flex;flex-direction:column">'
        for n, (et, txt, c) in enumerate(bloques):
            der += (f'<div style="padding:{"0" if n == 0 else "18px"} 0 18px;border-bottom:1px solid rgba(21,31,48,.1);display:flex;flex-direction:column;gap:6px">'
                    f'<p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{MELO_TXT}">{et}</p>'
                    f'<p style="font-size:15.5px;line-height:1.55;color:rgba(21,31,48,.82)">{t(txt)}</p></div>')
        if i["num"]:
            der += ('<p style="margin-top:18px;font-size:14px;line-height:1.5;color:rgba(21,31,48,.55)">Guion completo en '
                    '<a href="/pitch/level-up-propuestas" target="_blank" style="color:inherit;font-weight:600">la presentación de guiones</a>.</p>')
        url = DRIVE.get((anio, mes), {}).get(d)
        if url:
            der += (f'<a data-drive="{sid}" href="{url}" target="_blank" rel="noopener noreferrer" '
                    f'style="display:inline-block;align-self:flex-start;margin-top:18px;color:{INK};font-size:14px;font-weight:600;text-decoration:none;border-bottom:1px solid {INK};padding-bottom:2px">'
                    f'{"Descargar diapositivas" if car else "Descargar vídeo y portada"} en Drive →</a>')
        der += "</div>"
    return {"id": sid, "titulo": f"{DIAS[wd]} {d}", "html": seccion(sid, ROTO, INK, cabecera(mes_titulo) + izq + reel + der)}


def portada_paid(mes_titulo):
    return {"id": "paid-portada", "titulo": "Paid", "html": seccion("paid-portada", NOCHE, ROTO,
        f'<p style="position:absolute;left:0;width:1920px;top:330px;text-align:center;font-size:24px;letter-spacing:8px;text-transform:uppercase;color:rgba(247,243,238,.7)">Level Up Workout · {mes_titulo}</p>'
        f'<p style="position:absolute;left:0;width:1920px;top:400px;text-align:center;font-size:160px;font-weight:700;line-height:1;color:{MELO}">Paid</p>'
        '<div style="position:absolute;left:930px;top:600px;width:60px;height:2px;background:rgba(247,243,238,.4)"></div>'
        '<p style="position:absolute;left:0;width:1920px;top:640px;text-align:center;font-size:34px;font-weight:500">Anuncios en Meta · propuesta de campaña</p>')}


PAID = [
    dict(id="paid", titulo="Anuncio Navidad", sub="Story 9:16 · oferta y qué incluye",
         texto="Partimos de un formato que funciona en el sector: oferta arriba, precio tachado, fotos reales, qué incluye y una llamada a la acción clara. Lo adaptamos a Level Up con su marca, sus fotos con alumnas y sus precios reales.",
         cambios="Estética de la marca (crema, azul noche y Pacifico) en lugar del rojo agresivo. Fotos de Lucía entrenando con alumnas en vez de antes y después, que Meta restringe en anuncios de fitness y no encaja con su público. Precio real: 17,99 € al mes o 14,99 € al mes con el plan anual, y prueba gratis de 5 días como gancho.",
         ref=("paid-referencia.jpg", 676, 1196), prop=("paid-propuesta.jpg", 1080, 1920)),
    dict(id="paid-2", titulo="No es la edad", sub="Post 4:5 · mensaje para mujeres +35",
         texto="Anuncio de mensaje: una etiqueta de público (MUJER +35), una frase potente que rompe la excusa de la edad y dos líneas que llevan a la solución. Una sola foto de Lucía, cercana y con energía, y un botón claro.",
         cambios="Pasamos de «hombre +35» a «mujer +35», su público. Mantenemos el contraste fuerte, pero con su azul noche y su melocotón en lugar del negro y el amarillo. Quitamos la prueba social inventada («más de 200 padres») hasta tener un dato real de alumnas. El botón lleva a la prueba gratis de 5 días.",
         ref=("paid-referencia-2.jpg", 0, 0), prop=("paid-propuesta-2.jpg", 1080, 1350)),
    dict(id="paid-3", titulo="Promoción Navidad", sub="Story 9:16 · precio y galería",
         texto="Variante más directa del primer anuncio: titular de promoción, precio grande y una galería de fotos con las tarjetas ligeramente giradas, que da sensación de álbum y de cosa real. Sirve para probar en Meta qué funciona mejor contra el anuncio 1.",
         cambios="Galería de fotos de Lucía (sola y con alumnas) en vez de antes y después. Fondo azul noche de la marca en lugar del granate. Precio real de 14,99 € al mes con el plan anual y la prueba gratis de 5 días como llamada a la acción.",
         ref=("paid-referencia-3.jpg", 0, 0), prop=("paid-propuesta-3.jpg", 1080, 1920)),
]


def paid(a, mes_titulo):
    izq = ('<div style="position:absolute;left:72px;top:150px;width:600px;display:flex;flex-direction:column;gap:20px">'
           f'<p style="font-size:20px;letter-spacing:4px;text-transform:uppercase;color:rgba(21,31,48,.6)">Paid · {a["sub"]}</p>'
           f'<h2 style="font-size:64px;font-weight:700;line-height:1.02;color:{MELO_TXT}">{a["titulo"]}</h2>'
           f'<p style="font-size:21px;line-height:1.5;color:rgba(21,31,48,.82)">{a["texto"]}</p>'
           '<div style="background:#fff;padding:20px 24px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(21,31,48,.08)">'
           f'<p style="font-size:14px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{MELO_TXT}">Qué cambiamos</p>'
           f'<p style="font-size:18px;line-height:1.45">{a["cambios"]}</p></div></div>')
    def pieza(x, et, src, w, h):
        return (f'<p style="position:absolute;left:{x}px;top:118px;font-size:17px;letter-spacing:3px;text-transform:uppercase;color:rgba(21,31,48,.6)">{et}</p>'
                f'<div style="position:absolute;left:{x}px;top:152px;width:{w}px;height:{h}px;display:flex;align-items:flex-start;justify-content:flex-start">'
                f'<img src="/pitch/level-up-calendario/diciembre/{src}?v=1" alt="{et}" style="max-width:{w}px;max-height:{h}px;border-radius:20px;box-shadow:0 24px 60px rgba(21,31,48,.22)"></div>')
    der = pieza(760, "Referencia de partida", a["ref"][0], 470, 800) + pieza(1290, "Propuesta para Lucía", a["prop"][0], 470, 800)
    return {"id": a["id"], "titulo": a["titulo"], "html": seccion(a["id"], ROTO, INK, cabecera(mes_titulo) + izq + der)}


def paid_todos(mes_titulo):
    H = 740
    piezas = []
    for n, a in enumerate(PAID, 1):
        w, h = a["prop"][1], a["prop"][2]
        piezas.append((n, a, round(H * w / h)))
    gap = 90
    x = (1920 - (sum(p[2] for p in piezas) + gap * (len(piezas) - 1))) // 2
    html = ""
    for n, a, w in piezas:
        html += (f'<div style="position:absolute;left:{x}px;top:150px;width:{w}px;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center">'
                 f'<p style="font-size:17px;letter-spacing:4px;text-transform:uppercase;font-weight:600;color:{MELO_TXT}">Anuncio {n}</p>'
                 f'<p style="font-size:24px;font-weight:700;line-height:1.1">{a["titulo"]}</p>'
                 f'<p style="font-size:16px;color:rgba(21,31,48,.6)">{a["sub"]}</p></div>'
                 f'<img src="/pitch/level-up-calendario/diciembre/{a["prop"][0]}?v=1" alt="Anuncio {n} · {a["titulo"]}" '
                 f'style="position:absolute;left:{x}px;top:270px;width:{w}px;height:{H}px;object-fit:cover;border-radius:20px;box-shadow:0 24px 60px rgba(21,31,48,.22)">')
        x += w + gap
    return {"id": "paid", "titulo": "Anuncios", "html": seccion("paid", ROTO, INK, cabecera(mes_titulo) + html)}


def cierre(mes_titulo):
    return seccion("cierre", NOCHE, ROTO,
        f'<p style="position:absolute;left:0;width:1920px;top:380px;text-align:center;font-size:88px;font-weight:700;color:{MELO}">Level Up Workout</p>'
        '<div style="position:absolute;left:930px;top:520px;width:60px;height:2px;background:rgba(247,243,238,.4)"></div>'
        f'<p style="position:absolute;left:0;width:1920px;top:570px;text-align:center;font-size:32px;font-weight:500">Calendario de publicaciones · {mes_titulo}</p>')


def main():
    anio, mes, nombre = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    mes_titulo = f"{nombre.capitalize()} {anio}"
    diapos = [
        {"id": "portada", "titulo": "Calendario de publicaciones", "html": portada(anio, mes, mes_titulo)},
        {"id": "calendario", "titulo": "Calendario", "html": calendario_diapo(anio, mes, nombre, mes_titulo)},
        {"id": "feed", "titulo": f"Feed de {nombre}", "html": feed(anio, mes, nombre, mes_titulo)},
        feed_nuevo(mes_titulo),
        codigo_visual(mes_titulo),
    ]
    diapos += [dia(anio, mes, d, nombre, mes_titulo) for d in reels(anio, mes) if not publicado(anio, mes, d)]
    diapos.append(portada_paid(mes_titulo))
    diapos.append(paid_todos(mes_titulo))
    diapos.append({"id": "cierre", "titulo": "Cierre", "html": cierre(mes_titulo)})

    out = BASE / nombre
    out.mkdir(parents=True, exist_ok=True)
    (out / "diapos.ts").write_text(
        "/**\n"
        f" * Calendario de {nombre} de Level Up Workout (lienzo de 1920×1080).\n"
        " * Generado con scripts/build-level-up-calendario.py; no se edita a mano.\n"
        " */\n\n"
        'import type { DiapoHtml } from "../../barkita/diapos";\n\n'
        "export const DIAPOS: DiapoHtml[] = " + json.dumps(diapos, ensure_ascii=False, indent=2) + ";\n")
    if not (out / "contenido.ts").exists():
        (out / "contenido.ts").write_text(
            'import type { Contenido } from "../../medios/Medios";\n\n'
            f"/** Vídeos montados de cada reel de {nombre}: se añaden a medida que Lucía los manda. */\n"
            "export const CONTENIDO: Contenido = {};\n")
    comp = "CalendarioLevelUp" + nombre.capitalize()
    (out / "page.tsx").write_text(
        'import type { Metadata } from "next";\n'
        'import BarkitaDeck from "../../barkita/BarkitaDeck";\n'
        'import "../../barkita/barkita.css";\n'
        'import "../level-up-calendario.css";\n'
        'import { DIAPOS } from "./diapos";\n'
        'import { CONTENIDO } from "./contenido";\n\n'
        "/**\n"
        f" * Calendario de publicaciones de Level Up Workout · {nombre} {anio}.\n"
        " * Misma estructura que el de Don Lay. Oculto como el resto de /pitch\n"
        " * (noindex y bloqueado en robots.ts). Solo pasa de página en los márgenes.\n"
        " */\n"
        "export const metadata: Metadata = {\n"
        f'  title: "Calendario {nombre} · Level Up",\n'
        "  robots: { index: false, follow: false },\n"
        "};\n\n"
        f"export default function {comp}() {{\n"
        f'  return <BarkitaDeck diapos={{DIAPOS}} marca="Level Up · Calendario {nombre}" tema="bk--levelup" contenido={{CONTENIDO}} soloMargenes />;\n'
        "}\n")
    print(len(diapos), "diapositivas →", out)


if __name__ == "__main__":
    main()
