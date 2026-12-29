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
};

export const PLANES_MARCA: PlanMarca[] = [
  {
    id: "inicio",
    nombre: "Inicio",
    precio: 250,
    creadores: 5,
    para: "Para empezar",
  },
  {
    id: "impulso",
    nombre: "Impulso",
    precio: 450,
    creadores: 10,
    para: "Para tener presencia cada semana",
  },
  {
    id: "escala",
    nombre: "Escala",
    precio: 800,
    creadores: 20,
    para: "Para grupos y lanzamientos",
  },
];
