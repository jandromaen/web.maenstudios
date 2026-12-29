import Link from "next/link";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Cuenta from "../../../../components/talents/Cuenta";
import Portfolio from "../../../../components/talents/Portfolio";
import { cuentaActual } from "../../../../lib/cuenta";
import { seVeAqui, type Trabajo } from "../../../../lib/talents";
import { createPageMetadata } from "../../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio", description: "Panel interno de Maen.", path: "/talents/equipo", noIndex: true,
});
export const dynamic = "force-dynamic";

export default async function PortfolioEquipo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/equipo");
  if (cuenta.rol !== "equipo") notFound();
  const [{ data: c }, { data }] = await Promise.all([
    cuenta.supabase.from("creadores").select("nombre, apellido, slug").eq("id", id).maybeSingle(),
    cuenta.supabase.from("creador_trabajos").select("*").eq("creador_id", id).order("orden"),
  ]);
  if (!c) notFound();
  const trabajos = (data ?? []) as Trabajo[];
  const externas = trabajos.filter((t) => !seVeAqui(t) && /^https?:\/\//.test(t.url));
  return (
    <Cuenta rol="equipo" titulo={`${c.nombre} ${c.apellido ?? ""}`} texto="Sube piezas solo si el creador te las ha pasado o te ha dado permiso.">
      <Link className="back-link" href="/talents/equipo/creadores">← Todos los creadores</Link>
      {externas.map((t) => (
        <p className="form-note" key={t.id}>
          Su web: <a href={t.url} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>{t.url}</a>
        </p>
      ))}
      <Portfolio creadorId={id} inicial={trabajos} />
    </Cuenta>
  );
}
