import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Acciones from "../../components/talents/Acciones";
import Cuenta from "../../components/talents/Cuenta";
import EnviarPublicacion from "../../components/talents/EnviarPublicacion";
import { cuentaActual } from "../../lib/cuenta";
import { ESTADO_CREADOR, fecha, type EstadoCandidatura, type Oferta } from "../../lib/ofertas";
import Valoraciones from "../../components/talents/Valoraciones";
import { VALORABLES, type Valoracion } from "../../lib/valoraciones";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Mis solicitudes", description: "Las ofertas a las que te has apuntado.",
  path: "/talents/solicitudes", noIndex: true,
});
export const dynamic = "force-dynamic";

type Fila = {
  id: string; valoraciones: Valoracion[]; estado: EstadoCandidatura; created_at: string; enlace_publicado: string | null;
  anuncios: Pick<Oferta, "titulo" | "marca_nombre" | "ofrece" | "pide" | "plazo"> | null;
};

export default async function SolicitudesPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/solicitudes");
  if (cuenta.rol !== "creador") redirect("/talents/cuenta");

  const { data } = await cuenta.supabase.from("candidaturas")
    .select("id, valoraciones(*), estado, created_at, enlace_publicado, anuncios(titulo, marca_nombre, ofrece, pide, plazo)")
    .eq("creador_id", cuenta.usuario.id).order("created_at", { ascending: false });
  const lista = (data ?? []) as unknown as Fila[];

  return (
    <Cuenta rol="creador" titulo="Mis solicitudes">
      {lista.length === 0 ? (
        <div className="cuenta-caja">
          <p>Todavía no te has apuntado a ninguna oferta.</p>
          <Link className="btn btn-primary" href="/talents/anuncios">Ver ofertas</Link>
        </div>
      ) : (
        <div className="cuenta-lista">
          {lista.map((s) => (
            <article className={`oferta${s.estado === "aceptada" ? " oferta--elegida" : ""}`} key={s.id}>
              <div className="oferta-cabecera">
                <span>{s.anuncios?.marca_nombre ?? "Marca"} · {fecha(s.created_at)}</span>
                <span className="tag-pill">{ESTADO_CREADOR[s.estado]}</span>
              </div>
              <h2>{s.anuncios?.titulo ?? "Oferta"}</h2>
              {s.estado === "aceptada" ? (
                <>
                  <p>Recibes {s.anuncios?.ofrece}. A cambio publicas {s.anuncios?.pide}. Maen te escribe para cerrar la fecha. Recuerda etiquetarlo como colaboración o publicidad.</p>
                  <EnviarPublicacion id={s.id} />
                </>
              ) : null}
              {s.enlace_publicado ? <p><a href={s.enlace_publicado} target="_blank" rel="noreferrer">Ver mi publicación</a></p> : null}
              {s.estado === "enviada" || s.estado === "preseleccionada"
                ? <Acciones tabla="candidaturas" id={s.id} acciones={[{ texto: "Retirarme", cambio: { estado: "retirada" } }]} />
                : null}
              {VALORABLES.includes(s.estado)
                ? <Valoraciones candidaturaId={s.id} autor="creador" lista={s.valoraciones} aQuien={s.anuncios?.marca_nombre ?? "la marca"} />
                : null}
            </article>
          ))}
        </div>
      )}
    </Cuenta>
  );
}
