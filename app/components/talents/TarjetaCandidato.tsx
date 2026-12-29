import Link from "next/link";
import { ESTADO_GESTION, compacto, type EstadoCandidatura } from "../../lib/ofertas";
import { urlDeFoto } from "../../lib/talents";
import type { Reputacion as Rep, Valoracion } from "../../lib/valoraciones";
import { VALORABLES } from "../../lib/valoraciones";
import Acciones, { type Accion } from "./Acciones";
import Valoraciones, { Reputacion } from "./Valoraciones";

export type Candidatura = {
  id: string; creador_id: string; valoraciones: Valoracion[]; mensaje: string | null; estado: EstadoCandidatura; enlace_publicado: string | null;
  creadores: {
    slug: string; nombre: string; apellido: string | null; ciudad: string; foto: string | null;
    seguidores: number | null; instagram: string | null;
    creador_contacto?: { email: string; telefono: string | null } | null;
  } | null;
};

export default function TarjetaCandidato({ c, acciones, paraMarca = false, valora = false, reputacion }: {
  c: Candidatura; acciones: Accion[]; paraMarca?: boolean; valora?: boolean; reputacion?: Rep;
}) {
  const k = c.creadores;
  const foto = urlDeFoto(k?.foto ?? null);
  return (
    <article className="candidato">
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={foto} alt={`Foto de ${k?.nombre}`} />
      ) : <div className="candidato-inicial" aria-hidden="true">{k?.nombre?.[0] ?? "?"}</div>}
      <div>
        <div className="oferta-cabecera">
          <h3>{k ? `${k.nombre} ${k.apellido ?? ""}` : "Ficha no disponible"}</h3>
          <span className="tag-pill">{paraMarca && c.estado === "preseleccionada" ? "Por decidir" : ESTADO_GESTION[c.estado]}</span>
        </div>
        <p className="form-note">
          {[k?.ciudad, k?.seguidores ? `${compacto(k.seguidores)} seguidores` : null, k?.instagram ? `@${k.instagram}` : null].filter(Boolean).join(" · ")}
        </p>
        <Reputacion r={reputacion} />
        {k?.creador_contacto ? (
          <p className="form-note">{[k.creador_contacto.email, k.creador_contacto.telefono].filter(Boolean).join(" · ")}</p>
        ) : null}
        {c.mensaje ? <p className="candidato-mensaje">{c.mensaje}</p> : null}
        <p className="candidato-enlaces">
          {k ? <Link href={`/talents/creadores/${k.slug}`}>Ver ficha</Link> : null}
          {c.enlace_publicado ? <a href={c.enlace_publicado} target="_blank" rel="noreferrer">Ver publicación</a> : null}
        </p>
        {acciones.length ? <Acciones tabla="candidaturas" id={c.id} acciones={acciones} /> : null}
        {valora && VALORABLES.includes(c.estado)
          ? <Valoraciones candidaturaId={c.id} autor="marca" lista={c.valoraciones} aQuien={k?.nombre ?? "creador"} /> : null}
      </div>
    </article>
  );
}
