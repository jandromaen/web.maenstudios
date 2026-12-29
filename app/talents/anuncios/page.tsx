import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Aplicar from "../../components/talents/Aplicar";
import Cuenta from "../../components/talents/Cuenta";
import TarjetaOferta from "../../components/talents/TarjetaOferta";
import { cuentaActual } from "../../lib/cuenta";
import type { Oferta } from "../../lib/ofertas";
import { claveMarca, type Reputacion } from "../../lib/valoraciones";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Ofertas para creadores",
  description: "Marcas que buscan creadores en Maen Talents.",
  path: "/talents/anuncios",
  noIndex: true,
});
export const dynamic = "force-dynamic";

export default async function OfertasPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/anuncios");
  if (cuenta.rol !== "creador") redirect("/talents/cuenta");

  if (!cuenta.aprobado) {
    return (
      <Cuenta rol="creador" titulo="Ofertas">
        <div className="cuenta-caja">
          <h2>Primero, tu ficha</h2>
          <p>Complétala y envíanosla. Cuando la aprobemos, verás aquí las ofertas y podrás apuntarte.</p>
          <Link className="btn btn-primary" href="/talents/panel">Ir a mi ficha</Link>
        </div>
      </Cuenta>
    );
  }

  const [{ data: ofertas }, { data: mias }, { data: reps }] = await Promise.all([
    cuenta.supabase.from("anuncios").select("*").eq("estado", "abierto").order("created_at", { ascending: false }),
    cuenta.supabase.from("candidaturas").select("anuncio_id").eq("creador_id", cuenta.usuario.id),
    cuenta.supabase.from("reputacion").select("*").eq("tipo", "marca"),
  ]);
  const rep = new Map(((reps ?? []) as Reputacion[]).map((r) => [r.clave, r]));
  const aplicadas = new Set((mias ?? []).map((m) => m.anuncio_id));
  const lista = (ofertas ?? []) as Oferta[];

  return (
    <Cuenta rol="creador" titulo="Ofertas" texto="Marcas que buscan creadores ahora mismo. Apúntate a las que encajen contigo.">
      {lista.length === 0 ? <div className="cuenta-caja"><p>Ahora no hay ofertas abiertas. Vuelve pronto.</p></div> : (
        <div className="cuenta-lista">
          {lista.map((o) => (
            <TarjetaOferta key={o.id} o={o} reputacion={rep.get(claveMarca(o))}>
              {o.plazas_cubiertas >= o.plazas && !aplicadas.has(o.id)
                ? null
                : <Aplicar anuncioId={o.id} yaAplicado={aplicadas.has(o.id)} />}
            </TarjetaOferta>
          ))}
        </div>
      )}
    </Cuenta>
  );
}
