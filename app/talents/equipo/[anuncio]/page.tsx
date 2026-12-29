import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Acciones, { type Accion } from "../../../components/talents/Acciones";
import Cuenta from "../../../components/talents/Cuenta";
import TarjetaCandidato, { type Candidatura } from "../../../components/talents/TarjetaCandidato";
import { Plazas } from "../../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../../lib/cuenta";
import type { EstadoCandidatura } from "../../../lib/ofertas";
import type { Reputacion } from "../../../lib/valoraciones";
import { createPageMetadata } from "../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Solicitudes", description: "Panel interno de Maen.", path: "/talents/equipo", noIndex: true,
});
export const dynamic = "force-dynamic";

const descartar: Accion = { texto: "Descartar", cambio: { estado: "descartada" } };

function acciones(estado: EstadoCandidatura, conCuenta: boolean): Accion[] {
  if (estado === "enviada") {
    return conCuenta
      ? [{ texto: "Pasar a la marca", cambio: { estado: "preseleccionada" }, principal: true }, descartar]
      /* La marca no tiene cuenta: elige Maen en su nombre. */
      : [{ texto: "Elegir", cambio: { estado: "aceptada" }, principal: true }, descartar];
  }
  if (estado === "preseleccionada") return [{ texto: "Elegir por la marca", cambio: { estado: "aceptada" } }, descartar];
  if (estado === "aceptada") return [
    { texto: "No cumplió", cambio: { estado: "incumplida" } },
    { texto: "Liberar plaza", cambio: { estado: "descartada" } },
  ];
  if (estado === "publicada") return [{ texto: "Está bien publicado", cambio: { estado: "verificada" }, principal: true }];
  return [];
}

export default async function SolicitudesOferta({ params }: { params: Promise<{ anuncio: string }> }) {
  const { anuncio: id } = await params;
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/equipo");
  if (cuenta.rol !== "equipo") notFound();

  const { data: oferta } = await cuenta.supabase.from("anuncios")
    .select("titulo, estado, plazas, plazas_cubiertas, marca_id, marca_nombre").eq("id", id).maybeSingle();
  if (!oferta) notFound();
  const { data } = await cuenta.supabase.from("candidaturas")
    .select("id, creador_id, valoraciones(*), mensaje, estado, enlace_publicado, creadores(slug, nombre, apellido, ciudad, foto, seguidores, instagram, creador_contacto(email, telefono))")
    .eq("anuncio_id", id).order("created_at");
  const lista = (data ?? []) as unknown as Candidatura[];
  const { data: reps } = await cuenta.supabase.from("reputacion").select("*").eq("tipo", "creador")
    .in("clave", lista.map((c) => c.creador_id));
  const rep = new Map(((reps ?? []) as Reputacion[]).map((r) => [r.clave, r]));

  return (
    <Cuenta rol="equipo" titulo={oferta.titulo} texto={oferta.marca_nombre ?? undefined}>
      <Link className="back-link" href="/talents/equipo">← Volver a gestión</Link>
      <Plazas total={oferta.plazas} cubiertas={oferta.plazas_cubiertas} />
      {oferta.estado === "abierto" ? <Acciones tabla="anuncios" id={id} acciones={[{ texto: "Cerrar oferta", cambio: { estado: "cerrado" } }]} /> : null}
      {lista.length === 0 ? <div className="cuenta-caja"><p>Todavía no se ha apuntado nadie.</p></div>
        : <div className="cuenta-lista">{lista.map((c) => (
            <TarjetaCandidato key={c.id} valora={!oferta.marca_id} reputacion={rep.get(c.creador_id)} c={c} acciones={acciones(c.estado, Boolean(oferta.marca_id))} />
          ))}</div>}
    </Cuenta>
  );
}
