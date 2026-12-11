/**
 * Cifras y contenido de la propuesta para Pilatus (Pilatus Brand: mochilas,
 * fundas y accesorios para trabajar, entrenar y viajar; Madrid).
 *
 * Dos planes, como se habló en la reunión:
 * - Planning Maen: el de siempre. Lo hacemos todo nosotros.
 * - Planning Estratégico: ponemos la estrategia y ellos ejecutan
 *   (graban, editan y publican).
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
  /** Si un mes quieren rodaje nuestro: la hora de cliente con cuota. */
  horaExtra: 100,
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

/* ── Comparativa ───────────────────────────────────────────────────────── */

/** true = incluido, false = no; string = matiz. */
export const COMPARATIVA: { que: string; maen: boolean | string; estr: boolean | string }[] = [
  { que: "Auditoría y estrategia", maen: true, estr: true },
  { que: "Ideas y guiones de cada pieza", maen: true, estr: true },
  { que: "Calendario mensual", maen: true, estr: true },
  { que: "Informe de resultados", maen: true, estr: true },
  { que: "Rodaje de foto y vídeo", maen: "1 al mes", estr: "Lo hacéis vosotros" },
  { que: "Edición", maen: true, estr: "La revisamos" },
  { que: "Copys", maen: true, estr: false },
  { que: "Publicación", maen: true, estr: false },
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
    porque: "La conversación con vuestros clientes la lleváis vosotros, con cualquiera de los dos planes.",
  },
  {
    que: "Publicidad en Meta y TikTok",
    porque:
      "Se puede sumar a cualquiera de los dos planes: la gestión va aparte y la inversión la pagáis directamente a cada plataforma.",
  },
];

/** Portada: producto, moda y complementos. */
export const PORTADA = ["libertine-blends", "macala", "aluxe", "gota", "canallita"];

/** Muestra: sin repetir los de portada. */
export const MUESTRA = ["te-pone", "pigili-originals", "gozice", "daddies", "jansana", "besmaya"];
