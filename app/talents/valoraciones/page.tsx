import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Cuenta from "../../components/talents/Cuenta";
import { Aviso } from "../../components/talents/Valoraciones";
import { cuentaActual } from "../../lib/cuenta";
import { nombreIncidencia, type Reputacion, type Valoracion } from "../../lib/valoraciones";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Tus valoraciones", description: "Lo que dicen de ti en Maen Talents.", path: "/talents/valoraciones", noIndex: true,
});
export const dynamic = "force-dynamic";

type Fila = Valoracion & {
  creadores: { nombre: string; apellido: string | null } | null;
  candidaturas: { anuncios: { titulo: string; marca_nombre: string | null } | null } | null;
};
const estrellas = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

export default async function ValoracionesPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/valoraciones");
  if (cuenta.rol === "equipo") redirect("/talents/cuenta");
  const { supabase, usuario, rol } = cuenta;
  const otro = rol === "marca" ? "creador" : "marca";

  const [{ data: rep }, { data }] = await Promise.all([
    supabase.from("reputacion").select("*").eq("tipo", rol).eq("clave", usuario.id).maybeSingle(),
    supabase.from("valoraciones").select("*, creadores(nombre, apellido), candidaturas(anuncios(titulo, marca_nombre))")
      .eq(rol === "marca" ? "marca_clave" : "creador_id", usuario.id).order("created_at", { ascending: false }),
  ]);
  const r = rep as Reputacion | null;
  const todas = (data ?? []) as unknown as Fila[];
  const recibidas = todas.filter((v) => v.autor === otro);
  const puestas = todas.filter((v) => v.autor === rol);
  const quien = (v: Fila) => rol === "marca"
    ? `${v.creadores?.nombre ?? "Creador"} ${v.creadores?.apellido ?? ""}`.trim()
    : v.candidaturas?.anuncios?.marca_nombre ?? "Marca";

  return (
    <Cuenta rol={rol} titulo="Valoraciones">
      <div className="nota">
        <strong>{r?.total ? String(r.media).replace(".", ",") : "–"}</strong>
        <p>
          {r?.total ? `De 5, con ${r.total} ${r.total === 1 ? "valoración" : "valoraciones"}.` : "Todavía no tienes valoraciones."}
          {" "}{r?.incidencias ? `${r.incidencias} ${r.incidencias === 1 ? "incidencia confirmada" : "incidencias confirmadas"}.` : "Sin incidencias confirmadas."}
        </p>
      </div>

      <h2 className="cuenta-seccion">Lo que dicen de ti</h2>
      <div className="cuenta-lista">
        {recibidas.length === 0 ? <p className="form-note">{rol === "marca" ? "Los creadores te valoran" : "Las marcas te valoran"} al acabar cada colaboración.</p> : recibidas.map((v) => (
          <article className="oferta" key={v.id}>
            <div className="oferta-cabecera">
              <span>{quien(v)}</span>
              <span aria-label={`${v.estrellas} de 5`}>{estrellas(v.estrellas)}</span>
            </div>
            <h2>{v.candidaturas?.anuncios?.titulo ?? "Colaboración"}</h2>
            {v.incidencia ? <Aviso v={v} /> : v.comentario ? <p>{v.comentario}</p> : null}
          </article>
        ))}
      </div>

      {puestas.length ? (
        <>
          <h2 className="cuenta-seccion">Lo que has dicho tú</h2>
          <div className="cuenta-lista">
            {puestas.map((v) => (
              <article className="oferta" key={v.id}>
                <div className="oferta-cabecera">
                  <span>{quien(v)}</span>
                  <span aria-label={`${v.estrellas} de 5`}>{estrellas(v.estrellas)}</span>
                </div>
                <h2>{v.incidencia ? nombreIncidencia(v.incidencia, v.autor) : v.candidaturas?.anuncios?.titulo ?? "Colaboración"}</h2>
                {v.comentario ? <p>{v.comentario}</p> : null}
                {v.respuesta ? <p>Su respuesta: {v.respuesta}</p> : null}
              </article>
            ))}
          </div>
        </>
      ) : null}
    </Cuenta>
  );
}
