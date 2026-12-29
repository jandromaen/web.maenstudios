export type Valoracion = {
  id: string; candidatura_id: string; autor: "marca" | "creador"; estrellas: number;
  incidencia: string | null; comentario: string | null; respuesta: string | null;
  estado: "pendiente" | "valida" | "anulada";
};
export type Reputacion = { tipo: string; clave: string; media: number | null; total: number; incidencias: number };

/** Que puede reprochar cada parte a la otra. */
export const INCIDENCIAS = {
  marca: [["no_se_presento", "No se presentó"], ["cancelo_tarde", "Canceló a última hora"], ["no_publico", "No publicó lo acordado"], ["otra", "Otra cosa"]],
  creador: [["oferta_incumplida", "La oferta no era lo prometido"], ["cancelo_tarde", "Cancelaron a última hora"], ["mal_trato", "Mal trato"], ["otra", "Otra cosa"]],
} as const;

const NOMBRES: Record<string, string> = Object.fromEntries([...INCIDENCIAS.marca, ...INCIDENCIAS.creador]);
export const nombreIncidencia = (i: string, autor: "marca" | "creador") =>
  Object.fromEntries(INCIDENCIAS[autor] as readonly (readonly [string, string])[])[i] ?? NOMBRES[i] ?? i;

export const VALORABLES = ["aceptada", "publicada", "verificada", "incumplida"];
export const claveMarca = (o: { marca_id: string | null; marca_nombre: string | null }) =>
  o.marca_id ?? (o.marca_nombre ?? "").trim().toLowerCase();
