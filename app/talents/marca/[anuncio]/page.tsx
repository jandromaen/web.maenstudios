import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { Accion } from "../../../components/talents/Acciones";
import Cuenta from "../../../components/talents/Cuenta";
import TarjetaCandidato, { type Candidatura } from "../../../components/talents/TarjetaCandidato";
import { Plazas } from "../../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../../lib/cuenta";
import type { Reputacion } from "../../../lib/valoraciones";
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
    .select("id, creador_id, valoraciones(*), mensaje, estado, enlace_publicado, creadores(slug, nombre, apellido, ciudad, foto, seguidores, instagram)")
    .eq("anuncio_id", id)
    /* RLS ya lo recorta para una marca; esto es para cuando mira Maen. */
    .in("estado", ["preseleccionada", "aceptada", "publicada", "verificada", "incumplida", "rechazada"]).order("created_at");
  const lista = (data ?? []) as unknown as Candidatura[];
  const { data: reps } = await cuenta.supabase.from("reputacion").select("*").eq("tipo", "creador")
    .in("clave", lista.map((c) => c.creador_id));
  const rep = new Map(((reps ?? []) as Reputacion[]).map((r) => [r.clave, r]));

  return (
    <Cuenta rol="marca" titulo={oferta.titulo}>
      <Link className="back-link" href="/talents/marca">← Volver a mis ofertas</Link>
      <Plazas total={oferta.plazas} cubiertas={oferta.plazas_cubiertas} />
      {lista.length === 0
        ? <div className="cuenta-caja"><p>Estamos filtrando las solicitudes. Aquí verás solo a los creadores que encajan.</p></div>
        : <div className="cuenta-lista">{lista.map((c) => (
            <TarjetaCandidato key={c.id} paraMarca valora reputacion={rep.get(c.creador_id)} c={c} acciones={c.estado === "preseleccionada" ? ELEGIR : []} />
          ))}</div>}
    </Cuenta>
  );
}
