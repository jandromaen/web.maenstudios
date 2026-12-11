/**
 * Cifras y contenido de la propuesta para Pilatus (Pilatus Brand: mochilas,
 * fundas y accesorios para trabajar, entrenar y viajar; Madrid).
 *
 * Dos planes, como se habló en la reunión, cada uno en su presentación:
 * - /pitch/pilatus: Planning Maen, el de siempre. Lo hacemos todo nosotros.
 * - /pitch/pilatus-estrategico: ponemos la estrategia y ellos ejecutan
 *   (graban, editan y publican). Sin nada de rodaje nuestro.
 *
 * Todo lo negociable vive aquí y no repartido por el JSX: si cambia un precio
 * o una partida, se toca este archivo y la página entera cuadra. Los totales
 * se calculan sumando el desglose.
 *
 * ⚠️ PRECIOS DE PARTIDA, SIN CONFIRMAR: 2.500 €/mes el Planning Maen (mismo
 * fee que Bipi y la base de Libertine) y 900 €/mes el Estratégico.
 *
 * Reglas de Maen que esta propuesta respeta:
 * - No gestionamos colaboraciones con creadores/influencers.
 * - El community cubre la publicación; no respondemos comentarios ni DMs.
 * - Máximo dos reels por semana.
 */

export const CLIENTE = {
  nombre: "Pilatus",
};

export const CANALES = ["Instagram", "TikTok"];

/* ── Diagnóstico y estrategia (común a los dos planes) ─────────────────
   Sale de mirar @pilatusbrand el 11 dic 2026. Las cifras de vistas son las
   que enseña Instagram en la pestaña de reels. */

export const HOY = [
  { cifra: "26 mil", que: "seguidores en Instagram", nota: "Cuenta verificada, con 784 publicaciones" },
  { cifra: "1–8 mil", que: "vistas por reel, lo habitual", nota: "En producto, podcast y lifestyle" },
  { cifra: "73,5 mil", que: "vistas en el reel más visto", nota: "Un sorteo, igual que el segundo (40,9 mil)" },
  { cifra: "5", que: "territorios en destacados", nota: "Travel, Work, Train, Lifestyle y Podcast" },
];

export const FORTALEZAS = [
  { titulo: "Producto con imagen propia", texto: "La estética de producto está muy cuidada: las radiografías, los bodegones y el amarillo ya son reconocibles." },
  { titulo: "Marcas que os avalan", texto: "Colaboraciones como la de Volkswagen y una línea de empresa con clientes grandes. Pocas marcas de mochilas pueden enseñar eso." },
  { titulo: "Los territorios ya están", texto: "Work, Train y Travel están en vuestra propia frase y en los destacados. No hay que inventarlos, hay que contarlos." },
  { titulo: "Un podcast propio", texto: "Una conversación con invitados de peso que muy pocas marcas de producto se pueden permitir." },
];

export const RETOS = [
  { titulo: "El alcance depende de los sorteos", texto: "Los dos reels más vistos son sorteos. Cuando no hay premio, las vistas vuelven a las mil o dos mil." },
  { titulo: "El producto casi nunca está en uso", texto: "Mucho bodegón y 3D, poca mochila en el metro, en el gimnasio o en el avión, que es donde se decide la compra." },
  { titulo: "El podcast habla de otra cosa", texto: "Los clips hablan de empresa y recursos humanos. Suman a la marca personal de los invitados, pero no llevan a la mochila." },
  { titulo: "Dos públicos en el mismo feed", texto: "Cliente final y regalo corporativo conviven sin una línea clara, y ninguno de los dos sabe del todo qué contenido es para él." },
];

export const INSIGHT = {
  antes: "Pilatus no vende mochilas.",
  despues: "Vende el día de alguien que trabaja, entrena y viaja sin cambiar de mochila.",
};

/** De dónde partimos y a dónde llevamos la comunicación. */
export const CAMBIO = [
  { de: "Producto en bodegón", a: "Producto en la vida real, de las 8 a las 22" },
  { de: "Alcance comprado con sorteos", a: "Alcance que se gana con series que la gente espera" },
  { de: "Publicaciones sueltas", a: "Pilares fijos y formatos que se repiten cada semana" },
  { de: "Feed de catálogo", a: "Feed de marca: con tono, humor y punto de vista" },
  { de: "B2C y empresa mezclados", a: "Un pilar propio para Pilatus for Business" },
];

export const PILARES = [
  { tag: "Work", titulo: "La oficina y el camino", texto: "Metro, coworking, reuniones. El portátil protegido y todo en su sitio." },
  { tag: "Train", titulo: "Del trabajo al gimnasio", texto: "Una sola mochila para todo el día. La rutina de quien no tiene tiempo de pasar por casa." },
  { tag: "Travel", titulo: "Equipaje de mano", texto: "Qué cabe, cómo se organiza y cómo pasa el control. Escapadas y viajes de trabajo." },
  { tag: "Business", titulo: "Pilatus for Business", texto: "Welcome packs y regalo corporativo contados con casos reales, para quien decide en empresa." },
];

export const FORMATOS = [
  { nombre: "Qué llevo en la mochila", texto: "Gente real vacía su Pilatus. El formato que más se guarda en mochilas y bolsos." },
  { nombre: "De 8 a 22", texto: "Un día entero con una sola mochila: oficina, gimnasio y cena. El producto se demuestra solo." },
  { nombre: "Built for more", texto: "Pruebas de verdad: lluvia, peso, el portátil cayendo. La durabilidad se enseña, no se dice." },
  { nombre: "Desde dentro", texto: "Alex y Rodri, el diseño y las decisiones de la marca. La cara que hay detrás de Pilatus." },
  { nombre: "Pilatus for Business", texto: "Cómo se monta el welcome pack de una empresa, del logo a la entrega." },
];

/** Semana tipo: dos reels y dos carruseles. Nunca en sábado. */
export const SEMANA = [
  { dia: "Lunes", tipo: "Reel", texto: "Work. Arranca la semana: De 8 a 22 o Qué llevo en la mochila." },
  { dia: "Martes", tipo: "Carrusel", texto: "Producto en detalle: compartimentos, medidas y para quién es." },
  { dia: "Jueves", tipo: "Reel", texto: "Train o Travel, alternando. Built for more una vez al mes." },
  { dia: "Domingo", tipo: "Carrusel", texto: "Desde dentro o Pilatus for Business, alternando." },
];

export const OBJETIVOS = [
  { que: "Alcance sin sorteos", texto: "Que las vistas de un reel normal se acerquen a las de un sorteo." },
  { que: "Guardados y compartidos", texto: "La señal de que el contenido sirve, no solo de que se ve." },
  { que: "Visitas a la web", texto: "Clics al enlace de la bio y a la ficha de cada producto." },
  { que: "Contactos de empresa", texto: "Peticiones de presupuesto que llegan desde el pilar Business." },
];

/* ── Planning Maen (lo hacemos todo) ───────────────────────────────────── */

export const DESGLOSE_MAEN = [
  {
    concepto: "Dirección estratégica y creativa",
    importe: 450,
    horas: 10,
    perfil: "Brand Manager",
    detalle: "Briefing mensual, enfoque de cada pieza y guiones",
  },
  {
    concepto: "Rodaje mensual de foto y vídeo",
    importe: 700,
    horas: 4,
    perfil: "Cámara y fotógrafo",
    detalle: "Una sesión al mes en Madrid, producto y producto en uso",
  },
  {
    concepto: "Edición y postproducción",
    importe: 800,
    horas: 18,
    perfil: "Editor",
    detalle: "Reels, carruseles, stories y retoque de producto",
  },
  {
    concepto: "Calendario y copys",
    importe: 300,
    horas: 7,
    perfil: "Brand Manager",
    detalle: "Qué sale, dónde y qué día, con los textos escritos",
  },
  {
    concepto: "Programación y publicación",
    importe: 150,
    horas: 4,
    perfil: "Community Manager",
    detalle: "Publicación en Instagram y TikTok",
  },
  {
    concepto: "Informe de resultados",
    importe: 100,
    horas: 3,
    perfil: "Brand Manager",
    detalle: "Informe mensual y ajustes para el mes siguiente",
  },
] as const;

export const MAEN = {
  nombre: "Planning Maen",
  resumen: "Lo hacemos todo: de la idea a la publicación.",
  reelsSemana: 2,
  postsSemana: 2,
  get reelsMes() {
    return this.reelsSemana * 4;
  },
  get postsMes() {
    return this.postsSemana * 4;
  },
  storiesSemana: "3–5",
  sesionesMes: 1,
  horasRodaje: 4,
  precioMes: DESGLOSE_MAEN.reduce((t, l) => t + l.importe, 0),
  horasNuestras: DESGLOSE_MAEN.reduce((t, l) => t + l.horas, 0),
  permanencia: 3,
};

export const METODO_MAEN = [
  {
    nombre: "Dirección estratégica y creativa",
    resumen: "Un briefing al mes con vosotros. De aquí sale todo lo que se rueda.",
  },
  {
    nombre: "Producción",
    resumen:
      "Una sesión de foto y vídeo al mes. La mochila en el metro, en la oficina, en el gimnasio y en el aeropuerto: donde se usa.",
  },
  {
    nombre: "Postproducción",
    resumen: "Montaje, color, subtítulos y retoque. Aquí la grabación se convierte en pieza.",
  },
  {
    nombre: "Calendario y publicación",
    resumen:
      "Qué sale, dónde y qué día, con los copys escritos. Lo veis cerrado antes de que se publique nada.",
  },
  {
    nombre: "Resultados",
    resumen: "Qué ha funcionado, qué no y qué cambiamos el mes siguiente por eso.",
  },
];

/* ── Planning Estratégico (nosotros pensamos, vosotros ejecutáis) ──────── */

export const DESGLOSE_ESTRATEGICO = [
  {
    concepto: "Sesión estratégica mensual",
    importe: 250,
    horas: 5,
    perfil: "Estratega",
    detalle: "Qué contamos este mes, a quién y con qué objetivo",
  },
  {
    concepto: "Plan de contenidos",
    importe: 300,
    horas: 7,
    perfil: "Estratega",
    detalle: "Ideas de reel con gancho, estructura y llamada a la acción",
  },
  {
    concepto: "Calendario mensual",
    importe: 100,
    horas: 3,
    perfil: "Brand Manager",
    detalle: "Qué se publica cada día y en qué canal",
  },
  {
    concepto: "Revisión antes de publicar",
    importe: 150,
    horas: 4,
    perfil: "Estratega",
    detalle: "Feedback semanal sobre lo que grabáis y editáis",
  },
  {
    concepto: "Informe y ajustes",
    importe: 100,
    horas: 2,
    perfil: "Estratega",
    detalle: "Qué ha funcionado y qué cambiamos el mes siguiente",
  },
] as const;

export const ESTRATEGICO = {
  nombre: "Planning Estratégico",
  resumen: "Ponemos la estrategia. Grabáis, editáis y publicáis vosotros.",
  ideasMes: 8,
  precioMes: DESGLOSE_ESTRATEGICO.reduce((t, l) => t + l.importe, 0),
  horasNuestras: DESGLOSE_ESTRATEGICO.reduce((t, l) => t + l.horas, 0),
  permanencia: 3,
};

/** El reparto del Planning Estratégico, para que nadie dé nada por hecho. */
export const NOSOTROS = [
  "Auditoría de Instagram y TikTok el primer mes",
  "Pilares de contenido y tono de la marca en redes",
  `${ESTRATEGICO.ideasMes} ideas de reel al mes, con gancho, estructura y llamada a la acción`,
  "Calendario mensual con qué se publica y cuándo",
  "Revisión semanal de lo que grabáis antes de publicarlo",
  "Informe mensual con lo que cambiamos",
];

export const VOSOTROS = [
  "Grabar el contenido con el equipo o creadores que ya tenéis",
  "Editarlo siguiendo las ideas y la revisión",
  "Publicarlo en los días del calendario",
  "Responder comentarios y mensajes",
];

/** Lo que tienen en la mano cada mes con el Planning Estratégico. */
export const ENTREGABLES_ESTRATEGICO = [
  { titulo: "Documento de estrategia", texto: "Pilares, tono, formatos y objetivos del mes. El primer mes, con la auditoría completa." },
  { titulo: "8 guiones de reel", texto: "Gancho de los tres primeros segundos, planos, texto en pantalla y llamada a la acción." },
  { titulo: "Calendario del mes", texto: "Qué sale cada día y en qué canal, con la idea de cada carrusel." },
  { titulo: "Revisión semanal", texto: "Os devolvemos cada pieza con cambios concretos antes de publicarla." },
  { titulo: "Informe mensual", texto: "Qué ha funcionado, qué no y qué cambia el mes siguiente." },
];

export const EQUIPO_MAEN = [
  { rol: "Brand Manager", hace: "Lleva la cuenta: decide qué se cuenta cada mes, escribe guiones y copys y os presenta los resultados." },
  { rol: "Cámara y fotógrafo", hace: "Rueda la sesión del mes en Madrid: producto, producto en uso y gente real." },
  { rol: "Editor", hace: "Monta los reels, corrige color y prepara las versiones para Instagram y TikTok." },
  { rol: "Community Manager", hace: "Programa y publica en el día y la hora que toca." },
];

export const METODO_ESTRATEGICO = [
  {
    nombre: "Auditoría",
    resumen:
      "Solo el primer mes. Qué os funciona hoy, qué no y qué oportunidades se están quedando sin aprovechar.",
  },
  {
    nombre: "Sesión estratégica",
    resumen:
      "Una reunión al mes para decidir qué se cuenta: lanzamientos, campañas, B2C y regalo corporativo.",
  },
  {
    nombre: "Plan de contenidos y calendario",
    resumen: `${ESTRATEGICO.ideasMes} ideas de reel listas para grabar y el calendario del mes.`,
  },
  {
    nombre: "Revisión",
    resumen: "Cada semana nos pasáis lo que tenéis y os decimos qué cambiar antes de publicar.",
  },
  {
    nombre: "Resultados",
    resumen: "Informe mensual. El plan del mes siguiente sale de aquí.",
  },
];

/** Lo que no entra en ninguno de los dos, dicho claro. */
export const FUERA = [
  {
    que: "Colaboraciones con influencers",
    porque:
      "No gestionamos creadores ni colaboraciones. Lo nuestro es el contenido de marca, que es la base de todo lo demás.",
  },
  {
    que: "Respuesta a comentarios y mensajes",
    porque: "La conversación con vuestros clientes la lleváis vosotros.",
  },
  {
    que: "Publicidad en Meta y TikTok",
    porque:
      "Se puede sumar más adelante: la gestión va aparte y la inversión la pagáis directamente a cada plataforma.",
  },
];

/** Portada: producto, moda y complementos. */
export const PORTADA = ["libertine-blends", "macala", "aluxe", "gota", "canallita"];

/** Muestra: sin repetir los de portada. */
export const MUESTRA = ["te-pone", "pigili-originals", "gozice", "daddies", "jansana", "besmaya"];
