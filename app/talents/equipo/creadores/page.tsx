import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Cuenta from "../../../components/talents/Cuenta";
import { cuentaActual } from "../../../lib/cuenta";
import { seVeAqui, type Trabajo } from "../../../lib/talents";
import { createPageMetadata } from "../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Creadores", description: "Panel interno de Maen.", path: "/talents/equipo/creadores", noIndex: true,
});
export const dynamic = "force-dynamic";

export default async function CreadoresEquipo() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/equipo/creadores");
  if (cuenta.rol !== "equipo") notFound();
  const { data } = await cuenta.supabase.from("creadores")
    .select("id, nombre, apellido, ciudad, publicado, aprobado_en, retirado_en, creador_trabajos(*)").order("nombre");
  return (
    <Cuenta rol="equipo" titulo="Creadores">
      <div className="cuenta-lista">
        {(data ?? []).map((c) => {
          const piezas = (c.creador_trabajos as Trabajo[]).filter(seVeAqui).length;
          return (
            <article className="oferta" key={c.id}>
              <div className="oferta-cabecera">
                <span>{c.ciudad}</span>
                <span className="tag-pill">{c.retirado_en ? "Retirado" : c.aprobado_en ? "Aprobado" : c.publicado ? "Por aprobar" : "Sin terminar"}</span>
              </div>
              <h2>{c.nombre} {c.apellido ?? ""}</h2>
              <p>{piezas === 0 ? "Sin piezas en su ficha" : piezas === 1 ? "1 pieza en su ficha" : `${piezas} piezas en su ficha`}</p>
              <Link className="btn btn-ghost" href={`/talents/equipo/creador/${c.id}`}>Portfolio</Link>
            </article>
          );
        })}
      </div>
    </Cuenta>
  );
}
