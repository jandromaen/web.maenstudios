/**
 * Guiones y calendario de Level Up Workout para la intranet.
 * Generado con scripts/build-intranet-level-up.py desde los guiones de
 * scripts/build-level-up-propuestas.py: no se edita a mano.
 */

export type Guion = { n: number; bloque: string; serie: string; pilar: string; objetivo: string;
  titulo: string; gancho: string; cierre: string; lugar: string; descripcion: string };
export type Semana = { semana: string; fechas: string; items: { dia: string; pieza: string }[] };

export const GUIONES: Guion[] = [
  {
    "n": 1,
    "bloque": "Atracción",
    "serie": "Nivel 0",
    "pilar": "Atraer",
    "objetivo": "Que lo guarden y lo envíen",
    "titulo": "¿Te duele aquí?",
    "gancho": "«¿Te duele aquí cuando acabas el día?»",
    "cierre": "«Guárdalo para esta noche y mándaselo a quien se pasa el día sentada.»",
    "lugar": "Todo en el salón: la llegada con la mochila y los movimientos en la alfombra.",
    "descripcion": "Dolor de espalda después de trabajar o de un día con niños: 3 movimientos de movilidad para hacer en casa antes de cenar. Si el dolor es fuerte o no se va, consulta con un profesional."
  },
  {
    "n": 2,
    "bloque": "Atracción",
    "serie": "¿Te ha pasado?",
    "pilar": "Atraer",
    "objetivo": "Que lo envíen",
    "titulo": "15 minutos bastan",
    "gancho": "«Tengo quince minutos… no me da tiempo a entrenar. ¿Seguro?»",
    "cierre": "«Mándaselo a esa persona que siempre dice que no tiene tiempo.»",
    "lugar": "Sofá del salón del bar. El circuito, ahí mismo: la flexión, con las manos en el sofá.",
    "descripcion": "Entreno en casa de 10-15 minutos: un circuito de 3 ejercicios. Para las que creen que no tienen tiempo para entrenar."
  },
  {
    "n": 3,
    "bloque": "Atracción",
    "serie": "Nivel 0",
    "pilar": "Atraer",
    "objetivo": "Comentarios",
    "titulo": "Tu entreno de 20'",
    "gancho": "«Las tres claves para que tu entreno de veinte minutos sea efectivo.»",
    "cierre": "«¿Quieres un ejemplo de entreno de veinte minutos con estas tres claves? Coméntamelo y te lo preparo.»",
    "lugar": "Porche cubierto: espacio para enseñar cada clave entrenando.",
    "descripcion": "Las 3 claves para que tu entreno de 20 minutos sea efectivo. Entrenamiento para mujeres que empiezan desde cero."
  },
  {
    "n": 4,
    "bloque": "Enseñanza",
    "serie": "Si notas… · 1/3",
    "pilar": "Enseñar",
    "objetivo": "Que lo guarden",
    "titulo": "Sentadilla sin glúteo",
    "gancho": "«Si haces sentadillas y solo las notas en los cuádriceps, mira esto»",
    "cierre": "«Guárdalo y pruébalo en tu próximo entreno.»",
    "lugar": "Terraza de la piscina. Mismo encuadre en los 3 de la mini serie.",
    "descripcion": "Sentadillas y no notas el glúteo: cómo influye la profundidad, y una alternativa si tienes limitaciones de movilidad."
  },
  {
    "n": 5,
    "bloque": "Enseñanza",
    "serie": "Si notas… · 2/3",
    "pilar": "Enseñar",
    "objetivo": "Comentarios con palabra clave",
    "titulo": "Abdominales sin cuello",
    "gancho": "«Si al hacer abdominales te duele el cuello, para»",
    "cierre": "«Comenta ABDOMEN y te envío un vídeo del dead bug, mi ejercicio de abdominales favorito.»",
    "lugar": "Terraza de la piscina, mismo encuadre que el anterior.",
    "descripcion": "Abdominales y solo notas el cuello: el error y cómo corregir la posición. Comenta ABDOMEN y te mando el dead bug."
  },
  {
    "n": 6,
    "bloque": "Enseñanza",
    "serie": "Si notas… · 3/3",
    "pilar": "Enseñar",
    "objetivo": "Comentarios con NIVEL0",
    "titulo": "Puente sin lumbares",
    "gancho": "«Si en el puente de glúteo notas las lumbares, es por esto»",
    "cierre": "«Si quieres un entreno de glúteo para empezar desde cero, comenta NIVEL0 y te lo mando.»",
    "lugar": "Terraza de la piscina, mismo encuadre que los anteriores.",
    "descripcion": "Puente de glúteo y notas las lumbares: el error, cómo controlar pelvis y costillas y una alternativa con recorrido más corto."
  },
  {
    "n": 7,
    "bloque": "Enseñanza",
    "serie": "Nivel 0",
    "pilar": "Enseñar",
    "objetivo": "Comentarios",
    "titulo": "Tu primera flexión",
    "gancho": "«¿Todavía no puedes hacer una flexión? Empieza por aquí»",
    "cierre": "«¿Ya te sale una flexión o aún no? Dímelo en comentarios.»",
    "lugar": "Porche de ladrillo: la silla y la mesa para la flexión inclinada.",
    "descripcion": "¿Todavía no puedes hacer una flexión? Qué tienes que trabajar y cómo empezar con flexiones inclinadas."
  },
  {
    "n": 8,
    "bloque": "Conexión",
    "serie": "¿Te ha pasado?",
    "pilar": "Conectar",
    "objetivo": "Comentarios y envíos",
    "titulo": "Día 1 vs. día 4",
    "gancho": "Texto: «Día 1 entrenando en casa» (sin hablar)",
    "cierre": "(A cámara) «¿Te ha pasado? Cuéntamelo y te ayudo.»",
    "lugar": "Día 1: salón. Día 2: la escalera del recibidor. Día 4: el sofá.",
    "descripcion": "¿Empiezas a entrenar en casa con muchas ganas y lo dejas a la semana? No es falta de fuerza de voluntad: es empezar demasiado fuerte."
  },
  {
    "n": 9,
    "bloque": "Conexión",
    "serie": "Mitos 35+",
    "pilar": "Conectar",
    "objetivo": "Comentarios y envíos",
    "titulo": "Más fuertes",
    "gancho": "«¿Por qué nos preocupa tanto adelgazar y tan poco ganar fuerza?»",
    "cierre": "(A cámara) «¿Deberíamos hablar más de ganar fuerza y menos de perder kilos? Te leo.»",
    "lugar": "Porche de ladrillo, plano cerrado a cámara.",
    "descripcion": "Por qué las mujeres deberíamos hablar más de ganar fuerza y menos de perder peso. Entrenamiento para mujeres."
  },
  {
    "n": 10,
    "bloque": "Conexión",
    "serie": "Mitos 35+",
    "pilar": "Conectar",
    "objetivo": "Me gusta y comentarios",
    "titulo": "Lo que ojalá hubiera sabido",
    "gancho": "Texto: «5 cosas que me habría gustado saber cuando empecé a entrenar (la última es la mejor)»",
    "cierre": "(Sin hablar) Texto en pantalla: «¿Cuál te habría gustado saber a ti?»",
    "lugar": "Planos de ti por la casa: zapatillas en el recibidor, comida en el comedor, entreno en la terraza.",
    "descripcion": "5 cosas que me habría gustado saber cuando empecé a entrenar. Graduada en Ciencias del Deporte y entrenadora de mujeres."
  },
  {
    "n": 11,
    "bloque": "Conexión",
    "serie": "¿Te ha pasado?",
    "pilar": "Atraer",
    "objetivo": "Comentarios con palabra clave",
    "titulo": "Sin plan vs. con plan",
    "gancho": "Texto: «Si tienes una amiga que dice que no tiene tiempo para entrenar, mándale esto»",
    "cierre": "(A cámara) «Mándaselo y que empiece hoy.»",
    "lugar": "Todo en el salón, con el móvil fijo. Planos sencillos: sofá, esterilla y a cámara.",
    "descripcion": "No te falta tiempo para entrenar en casa: te falta un plan. 20 minutos con plan cunden más que una hora buscando qué hacer."
  },
  {
    "n": 12,
    "bloque": "Educación",
    "serie": "Mitos 35+",
    "pilar": "Enseñar",
    "objetivo": "Comentarios con NIVEL0",
    "titulo": "Fuerza después de los 35",
    "gancho": "«¿Por qué es tan importante que las mujeres entrenemos fuerza?»",
    "cierre": "(A cámara) «Si nunca has hecho fuerza, comenta NIVEL0 y te enseño a empezar.»",
    "lugar": "Porche de ladrillo, plano cerrado a cámara.",
    "descripcion": "Por qué las mujeres deberíamos entrenar fuerza a partir de los 35: músculo, huesos y menopausia. Empieza desde cero."
  },
  {
    "n": 13,
    "bloque": "Educación",
    "serie": "Mitos 35+",
    "pilar": "Conectar",
    "objetivo": "Comentarios",
    "titulo": "Entrenar embarazada",
    "gancho": "«Entrené durante todo mi embarazo. Esto es lo que aprendí»",
    "cierre": "«¿Entrenaste durante tu embarazo? Cuéntame cómo te fue.»",
    "lugar": "Montaje con tus vídeos de embarazada. Solo grabas el cierre a cámara, en el salón.",
    "descripcion": "¿Por qué entrenar durante el embarazo? Lo que aprendí entrenando en el mío. Siempre con el visto bueno de tu ginecóloga o matrona."
  },
  {
    "n": 14,
    "bloque": "Educación",
    "serie": "Mitos 35+",
    "pilar": "Enseñar",
    "objetivo": "Comentarios",
    "titulo": "¿Hidratos en la cena?",
    "gancho": "«Cenar hidratos no te hace engordar»",
    "cierre": "«¿Qué mito te has creído durante años? Dímelo y hago un vídeo.»",
    "lugar": "Mesa del comedor junto al bar, por la noche y con las lámparas encendidas.",
    "descripcion": "¿Cenar hidratos engorda? Lo que de verdad importa en tu alimentación si entrenas."
  },
  {
    "n": 15,
    "bloque": "Educación",
    "serie": "Nivel 0",
    "pilar": "Enseñar",
    "objetivo": "Que lo guarden",
    "titulo": "Glúteo: más que estética",
    "gancho": "«Tu glúteo no es solo estética: es lo que te levanta de la silla»",
    "cierre": "«Guarda este vídeo para tu próximo entreno.»",
    "lugar": "La escalera del recibidor para subir escaleras. Los ejercicios, en la terraza de la piscina.",
    "descripcion": "Para qué sirve el glúteo más allá de la estética, y 3 ejercicios para fortalecerlo en casa."
  },
  {
    "n": 16,
    "bloque": "Lifestyle + humor",
    "serie": "Expectativa vs. realidad",
    "pilar": "Atraer",
    "objetivo": "Envíos",
    "titulo": "Expectativa vs. realidad",
    "gancho": "Texto: «Expectativa: entrenar teniendo hijos»",
    "cierre": "Texto: «¿Cuál hago la próxima?»",
    "lugar": "Realidad: la alfombra del salón con los juguetes. Otra opción: el tobogán de la fachada.",
    "descripcion": "Expectativa vs. realidad de entrenar teniendo hijos. Entrenadora y madre."
  },
  {
    "n": 17,
    "bloque": "Lifestyle + humor",
    "serie": "¿Te ha pasado?",
    "pilar": "Atraer",
    "objetivo": "Envíos",
    "titulo": "Mis 20 minutos",
    "gancho": "Texto: «Cuando por fin tengo 20 minutos para entrenar»",
    "cierre": "Sin petición: el chiste se envía solo. Si acaso, texto final «Etiqueta a otra madre».",
    "lugar": "Alfombra del salón de la chimenea, con los juguetes alrededor.",
    "descripcion": "Cuando por fin tienes 20 minutos para entrenar… Madres que entrenan, esto va por vosotras."
  },
  {
    "n": 18,
    "bloque": "Lifestyle + humor",
    "serie": "¿Te ha pasado?",
    "pilar": "Atraer",
    "objetivo": "Envíos",
    "titulo": "Mi mayor motivación",
    "gancho": "Texto: «Mi mayor motivación cuando salgo a correr»",
    "cierre": "Texto final: «¿Te suena?». El final puede salir sobre la marcha: si sale mejor otra cosa, se usa.",
    "lugar": "Puerta del recibidor, en selfie.",
    "descripcion": "Mi mayor motivación para salir a correr. Si eres madre, lo entiendes."
  }
];

export const CALENDARIO: Semana[] = [
  {
    "semana": "Este domingo",
    "fechas": "29 nov",
    "items": [
      {
        "dia": "Dom 29",
        "pieza": "04 · Sentadilla sin glúteo (1/3)"
      }
    ]
  },
  {
    "semana": "Semana de Laponia",
    "fechas": "1-6 dic · programada",
    "items": [
      {
        "dia": "Mar 1",
        "pieza": "05 · Abdominales sin cuello (2/3)"
      },
      {
        "dia": "Jue 3",
        "pieza": "06 · Puente sin lumbares (3/3)"
      },
      {
        "dia": "Dom 6",
        "pieza": "17 · Mis 20 minutos (¡MAMIIII!)"
      }
    ]
  },
  {
    "semana": "Vuelta",
    "fechas": "8-13 dic",
    "items": [
      {
        "dia": "Mar 8",
        "pieza": "12 · Fuerza después de los 35"
      },
      {
        "dia": "Jue 10",
        "pieza": "Laponia · Entreno a −25 °C"
      },
      {
        "dia": "Dom 13",
        "pieza": "02 · 15 minutos bastan"
      }
    ]
  },
  {
    "semana": "Antes de Navidad",
    "fechas": "15-20 dic",
    "items": [
      {
        "dia": "Mar 15",
        "pieza": "09 · Más fuertes"
      },
      {
        "dia": "Jue 17",
        "pieza": "11 · Sin plan vs. con plan"
      },
      {
        "dia": "Dom 20",
        "pieza": "18 · Mi mayor motivación"
      }
    ]
  }
];
