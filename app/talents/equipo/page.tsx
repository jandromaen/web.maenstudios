import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Acciones from "../../components/talents/Acciones";
import Cuenta from "../../components/talents/Cuenta";
import EventoPrueba from "../../components/talents/EventoPrueba";
import NuevaOferta from "../../components/talents/NuevaOferta";
import { Plazas } from "../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../lib/cuenta";
import { ESTADO_OFERTA, compacto, type Oferta } from "../../lib/ofertas";
import { nombreIncidencia, type Valoracion } from "../../lib/valoraciones";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Gestión de Talents", description: "Panel interno de Maen.", path: "/talents/equipo", noIndex: true,
});
export const dynamic = "force-dynamic";

type Pendiente = {
  id: string; slug: string; nombre: string; apellido: string | null; ciudad: string; bio: string | null;
  instagram: string | null; tiktok: string | null; seguidores: number | null; acepta: string;
  creador_contacto: { email: string; telefono: string | null } | null;
};

type Incidencia = Valoracion & {
  creador_id: string;
  creadores: { nombre: string; apellido: string | null } | null;
  candidaturas: { anuncios: { titulo: string; marca_nombre: string | null } | null } | null;
};

export default async function EquipoPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/equipo");
  if (!cuenta.esEquipo) notFound();
  const { supabase } = cuenta;

  const [{ data: fichas }, { data: ofertas }, { data: marcas }, { data: avisos }] = await Promise.all([
    supabase.from("creadores")
      .select("id, slug, nombre, apellido, ciudad, bio, instagram, tiktok, seguidores, acepta, creador_contacto(email, telefono)")
      .eq("publicado", true).is("aprobado_en", null).is("retirado_en", null).order("created_at"),
    supabase.from("anuncios").select("*, candidaturas(estado)").neq("estado", "cerrado").order("created_at", { ascending: false }),
    supabase.from("marcas").select("id, empresa").order("empresa"),
    supabase.from("valoraciones").select("*, creadores(nombre, apellido), candidaturas(anuncios(titulo, marca_nombre))")
      .eq("estado", "pendiente").order("created_at"),
  ]);
  const incidencias = (avisos ?? []) as unknown as Incidencia[];
  const pendientes = (fichas ?? []) as unknown as Pendiente[];
  const lista = (ofertas ?? []) as (Oferta & { candidaturas: { estado: string }[] })[];

  return (
    <Cuenta rol="equipo" titulo="Gestión">
      <NuevaOferta equipo marcas={marcas ?? []} />
      <EventoPrueba hay={lista.some((o) => o.prueba && o.marca_id === cuenta.usuario.id)} />

      {incidencias.length ? (
        <>
          <h2 className="cuenta-seccion">Incidencias por revisar ({incidencias.length})</h2>
          <div className="cuenta-lista">
            {incidencias.map((v) => {
              const creador = `${v.creadores?.nombre ?? "Creador"} ${v.creadores?.apellido ?? ""}`.trim();
              const marca = v.candidaturas?.anuncios?.marca_nombre ?? "Marca";
              return (
                <article className="oferta oferta--elegida" key={v.id}>
                  <div className="oferta-cabecera">
                    <span>{v.autor === "marca" ? `${marca} avisa sobre ${creador}` : `${creador} avisa sobre ${marca}`}</span>
                    <span className="tag-pill">{v.estrellas} de 5</span>
                  </div>
                  <h2>{nombreIncidencia(v.incidencia ?? "", v.autor)}</h2>
                  <p>{v.comentario}</p>
                  <p>{v.respuesta ? `Responde: ${v.respuesta}` : "La otra parte todavía no ha respondido."}</p>
                  <p className="form-note">{v.candidaturas?.anuncios?.titulo}</p>
                  <Acciones tabla="valoraciones" id={v.id} acciones={[
                    { texto: "Confirmar", cambio: { estado: "valida" }, principal: true },
                    { texto: "No es cierta", cambio: { estado: "anulada" } },
                  ]} />
                </article>
              );
            })}
          </div>
        </>
      ) : null}

      <h2 className="cuenta-seccion">Ofertas activas</h2>
      <div className="cuenta-lista">
        {lista.length === 0 ? <p className="form-note">No hay ofertas abiertas.</p> : lista.map((o) => {
          const cuantas = (e: string) => o.candidaturas.filter((c) => c.estado === e).length;
          return (
            <article className="oferta" key={o.id}>
              <div className="oferta-cabecera">
                <span>{o.marca_nombre ?? "Marca"}{o.ciudad ? ` · ${o.ciudad}` : ""}</span>
                <span className="tag-pill">{ESTADO_OFERTA[o.estado]}</span>
              </div>
              <h2>{o.titulo}</h2>
              {o.estado === "en_revision" ? (
                <>
                  <p>{o.descripcion}</p>
                  <p>Pide {o.plazas} creadores. Ofrece {o.ofrece ?? "sin indicar"}. A cambio de {o.pide ?? "sin indicar"}.</p>
                  <Acciones tabla="anuncios" id={o.id} acciones={[
                    { texto: "Abrir a creadores", cambio: { estado: "abierto" }, principal: true },
                    { texto: "Cerrar", cambio: { estado: "cerrado" } },
                  ]} />
                </>
              ) : (
                <>
                  <Plazas total={o.plazas} cubiertas={o.plazas_cubiertas} />
                  <p className="form-note">{cuantas("enviada")} por filtrar · {cuantas("preseleccionada")} esperando a la marca · {cuantas("publicada")} por comprobar</p>
                  <div className="cuenta-acciones"><Link className="btn btn-primary" href={`/talents/equipo/${o.id}`}>Ver solicitudes</Link></div>
                </>
              )}
            </article>
          );
        })}
      </div>

      <p className="cuenta-seccion"><Link className="btn btn-ghost" href="/talents/equipo/creadores">Todos los creadores</Link></p>

      <h2 className="cuenta-seccion">Creadores por aprobar ({pendientes.length})</h2>
      <div className="cuenta-lista">
        {pendientes.length === 0 ? <p className="form-note">No hay fichas pendientes.</p> : pendientes.map((c) => (
          <article className="oferta" key={c.id}>
            <h2>{c.nombre} {c.apellido ?? ""}</h2>
            <p className="form-note">{[c.ciudad, c.seguidores ? `${compacto(c.seguidores)} seguidores` : null, c.acepta === "tarifa" ? "Solo cobrando" : c.acepta === "intercambio" ? "Solo intercambio" : "Intercambio y tarifa"].filter(Boolean).join(" · ")}</p>
            {c.bio ? <p>{c.bio}</p> : null}
            <p className="candidato-enlaces">
              <Link href={`/talents/equipo/creador/${c.id}`}>Ver portfolio</Link>
              {c.instagram ? <a href={`https://www.instagram.com/${encodeURIComponent(c.instagram)}/`} target="_blank" rel="noreferrer">Instagram</a> : null}
              {c.tiktok ? <a href={`https://www.tiktok.com/@${encodeURIComponent(c.tiktok)}`} target="_blank" rel="noreferrer">TikTok</a> : null}
            </p>
            {c.creador_contacto ? <p className="form-note">{[c.creador_contacto.email, c.creador_contacto.telefono].filter(Boolean).join(" · ")}</p> : null}
            <Acciones tabla="creadores" id={c.id} acciones={[
              { texto: "Aprobar", cambio: { aprobado_en: new Date().toISOString() }, principal: true },
              { texto: "No encaja", cambio: { retirado_en: new Date().toISOString(), retirado_motivo: "No encaja con la red" } },
            ]} />
          </article>
        ))}
      </div>
    </Cuenta>
  );
}
