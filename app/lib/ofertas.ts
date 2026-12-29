/** Ofertas con plazas de Maen Talents: tipos y textos. */

export type EstadoCandidatura =
  | "enviada" | "preseleccionada" | "aceptada" | "publicada"
  | "verificada" | "incumplida" | "descartada" | "rechazada" | "retirada";

export type Oferta = {
  id: string;
  marca_id: string | null;
  marca_nombre: string | null;
  titulo: string;
  descripcion: string;
  ciudad: string | null;
  sectores: string[];
  tipo: "intercambio" | "pagada";
  ofrece: string | null;
  pide: string | null;
  plazas: number;
  plazas_cubiertas: number;
  seguidores_min: number | null;
  presupuesto_desde: number | null;
  plazo: string | null;
  estado: "en_revision" | "abierto" | "cerrado";
  created_at: string;
  prueba?: boolean;
};

/** Lo que lee el creador. Descartada y rechazada se cuentan igual: a quien no
    entra le da lo mismo si lo ha decidido Maen o la marca. */
export const ESTADO_CREADOR: Record<EstadoCandidatura, string> = {
  enviada: "En revisión",
  preseleccionada: "Preseleccionada",
  aceptada: "¡Te han elegido!",
  publicada: "Pendiente de comprobar",
  verificada: "Completada",
  incumplida: "No completada",
  descartada: "Esta vez no",
  rechazada: "Esta vez no",
  retirada: "Retirada",
};

export const ESTADO_GESTION: Record<EstadoCandidatura, string> = {
  enviada: "Nueva",
  preseleccionada: "Pendiente de la marca",
  aceptada: "Elegido",
  publicada: "Publicado",
  verificada: "Comprobado",
  incumplida: "No cumplió",
  descartada: "Descartado",
  rechazada: "No elegido",
  retirada: "Se ha retirado",
};

export const ESTADO_OFERTA = {
  en_revision: "En revisión",
  abierto: "Abierta",
  cerrado: "Cerrada",
} as const;

export const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", timeZone: "Europe/Madrid" });

export const compacto = (n: number) =>
  Intl.NumberFormat("es-ES", { notation: "compact" }).format(n);
