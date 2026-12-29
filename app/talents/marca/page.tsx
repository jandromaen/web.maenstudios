import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Acciones from "../../components/talents/Acciones";
import Cuenta from "../../components/talents/Cuenta";
import FichaMarca from "../../components/talents/FichaMarca";
import NuevaOferta from "../../components/talents/NuevaOferta";
import { Plazas } from "../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../lib/cuenta";
import { ESTADO_OFERTA, fecha, type Oferta } from "../../lib/ofertas";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Tu cuenta de marca", description: "Pide creadores y elige con quién trabajas.",
  path: "/talents/marca", noIndex: true,
});
export const dynamic = "force-dynamic";

export default async function MarcaPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/marca");
  if (cuenta.rol === "equipo" || (cuenta.rol === "creador" && !cuenta.nueva)) redirect("/talents/cuenta");
  const { supabase, usuario } = cuenta;

  const [{ data: marca }, { data: ofertas }] = await Promise.all([
    supabase.from("marcas").select("empresa, web, telefono").eq("id", usuario.id).maybeSingle(),
    supabase.from("anuncios").select("*, candidaturas(estado)").eq("marca_id", usuario.id).order("created_at", { ascending: false }),
  ]);
  const lista = (ofertas ?? []) as (Oferta & { candidaturas: { estado: string }[] })[];

  return (
    <Cuenta rol="marca" titulo={marca?.empresa ?? "Tu cuenta de marca"}
      texto="Dinos cuántos creadores necesitas. Maen filtra las solicitudes y tú eliges.">
      {marca ? <NuevaOferta marcaId={usuario.id} /> : null}
      <div className="cuenta-lista">
        {lista.map((o) => {
          const porDecidir = o.candidaturas.filter((c) => c.estado === "preseleccionada").length;
          return (
            <article className="oferta" key={o.id}>
              <div className="oferta-cabecera">
                <span>{fecha(o.created_at)}</span>
                <span className="tag-pill">{ESTADO_OFERTA[o.estado]}</span>
              </div>
              <h2>{o.titulo}</h2>
              {o.estado === "en_revision"
                ? <p>Maen la está revisando. La abriremos cuando tengas un plan activo.</p>
                : <Plazas total={o.plazas} cubiertas={o.plazas_cubiertas} />}
              {o.estado !== "en_revision" ? (
                <div className="cuenta-acciones">
                  <Link className={`btn ${porDecidir ? "btn-primary" : "btn-ghost"}`} href={`/talents/marca/${o.id}`}>
                    {porDecidir ? (porDecidir === 1 ? "1 creador por decidir" : `Elegir entre ${porDecidir} creadores`) : "Ver creadores"}
                  </Link>
                </div>
              ) : null}
              {o.estado !== "cerrado" ? <Acciones tabla="anuncios" id={o.id} acciones={[{ texto: "Cerrar oferta", cambio: { estado: "cerrado" } }]} /> : null}
            </article>
          );
        })}
      </div>
      <FichaMarca id={usuario.id} email={usuario.email ?? ""} inicial={marca ?? null} />
    </Cuenta>
  );
}
