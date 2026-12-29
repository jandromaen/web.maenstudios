import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { Accion } from "../../../components/talents/Acciones";
import Cuenta from "../../../components/talents/Cuenta";
import TarjetaCandidato, { type Candidatura } from "../../../components/talents/TarjetaCandidato";
import { Plazas } from "../../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../../lib/cuenta";
import { createPageMetadata } from "../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Elige a tus creadores", description: "Creadores seleccionados por Maen para tu oferta.",
  path: "/talents/marca", noIndex: true,
});
export const dynamic = "force-dynamic";

const ELEGIR: Accion[] = [
  { texto: "Elegir", cambio: { estado: "aceptada" }, principal: true },
  { texto: "No encaja", cambio: { estado: "rechazada" } },
];

export default async function ElegirPage({ params }: { params: Promise<{ anuncio: string }> }) {
  const { anuncio: id } = await params;
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/marca");
  if (cuenta.rol !== "marca") redirect("/talents/cuenta");

  const { data: oferta } = await cuenta.supabase.from("anuncios")
    .select("titulo, estado, plazas, plazas_cubiertas").eq("id", id).maybeSingle();
  if (!oferta) notFound();
  const { data } = await cuenta.supabase.from("candidaturas")
    .select("id, mensaje, estado, enlace_publicado, creadores(slug, nombre, apellido, ciudad, foto, seguidores, instagram)")
    .eq("anuncio_id", id).order("created_at");
  const lista = (data ?? []) as unknown as Candidatura[];

  return (
    <Cuenta rol="marca" titulo={oferta.titulo}>
      <Link className="back-link" href="/talents/marca">← Volver a mis ofertas</Link>
      <Plazas total={oferta.plazas} cubiertas={oferta.plazas_cubiertas} />
      {lista.length === 0
        ? <div className="cuenta-caja"><p>Estamos filtrando las solicitudes. Aquí verás solo a los creadores que encajan.</p></div>
        : <div className="cuenta-lista">{lista.map((c) => (
            <TarjetaCandidato key={c.id} paraMarca c={c} acciones={c.estado === "preseleccionada" ? ELEGIR : []} />
          ))}</div>}
    </Cuenta>
  );
}
