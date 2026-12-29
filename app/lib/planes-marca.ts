/**
 * Los planes de Maen Talents para marcas.
 *
 * Son un servicio gestionado, no la suscripción de autoservicio de lib/planes:
 * aquí el equipo filtra, propone y coordina. Se contratan por formulario, así
 * que no llevan precio de Stripe. Todo lo que se lee en la página sale de aquí.
 */
export type PlanMarca = {
  id: string;
  nombre: string;
  /** Sin IVA, al mes. */
  precio: number;
  creadores: number;
  para: string;
  incluye: string[];
  destacado?: boolean;
};

export const PLANES_MARCA: PlanMarca[] = [
  {
    id: "inicio",
    nombre: "Inicio",
    precio: 250,
    creadores: 5,
    para: "Un local o una marca que quiere empezar a moverse con creadores.",
    incluye: [
      "Definimos contigo qué ofreces y qué pides",
      "Selección y filtrado de perfiles",
      "Tú apruebas a cada creador",
      "Coordinación de visitas o envíos",
      "Seguimiento hasta que se publica",
    ],
  },
  {
    id: "impulso",
    nombre: "Impulso",
    precio: 450,
    creadores: 10,
    para: "Marcas que quieren presencia todas las semanas.",
    destacado: true,
    incluye: [
      "Todo lo del plan Inicio",
      "Briefing creativo para cada acción",
      "Hasta dos ofertas activas a la vez",
      "Informe mensual con piezas y resultados",
    ],
  },
  {
    id: "escala",
    nombre: "Escala",
    precio: 800,
    creadores: 20,
    para: "Grupos, varios locales o lanzamientos.",
    incluye: [
      "Todo lo del plan Impulso",
      "Acciones en Barcelona y Madrid",
      "Ofertas activas sin límite",
      "Una persona de contacto en Maen",
    ],
  },
];

export const OPCIONES_PLAN = [
  ...PLANES_MARCA.map((p) => `${p.nombre} · ${p.creadores} creadores · ${p.precio} €/mes`),
  "A medida",
  "Aún no lo tengo claro",
] as const;

export const SECTORES_MARCA = [
  "Restaurante o bar",
  "Hotel o alojamiento",
  "Moda",
  "Belleza y bienestar",
  "Alimentación o producto",
  "Otro",
] as const;
