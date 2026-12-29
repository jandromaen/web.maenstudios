import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Cuenta from "../../components/talents/Cuenta";
import PanelCreador from "../../components/talents/PanelCreador";
import { cuentaActual } from "../../lib/cuenta";
import type { Creador, Trabajo } from "../../lib/talents";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Tu ficha",
  description: "Edita tu ficha de Maen Talents.",
  path: "/talents/panel",
  noIndex: true,
});

/* Depende de la sesión, así que no se puede prerenderizar. */
export const dynamic = "force-dynamic";

export default async function PanelPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso?volver=/talents/panel");
  if (cuenta.rol === "equipo" || (cuenta.rol === "marca" && !cuenta.nueva)) redirect("/talents/cuenta");
  const { supabase, usuario } = cuenta;

  const [{ data: creador }, { data: trabajos }, { data: contacto }] = await Promise.all([
    supabase.from("creadores").select("*").eq("id", usuario.id).maybeSingle(),
    supabase.from("creador_trabajos").select("*").eq("creador_id", usuario.id).order("orden"),
    supabase.from("creador_contacto").select("telefono").eq("creador_id", usuario.id).maybeSingle(),
  ]);

  return (
    <Cuenta
      rol="creador"
      titulo={creador ? "Mi ficha" : "Crea tu ficha"}
      texto="Es lo que miran las marcas para elegirte. Es gratis."
    >
      <PanelCreador
        inicial={(creador as Creador) ?? null}
        trabajosIniciales={(trabajos as Trabajo[]) ?? []}
        usuarioId={usuario.id}
        email={usuario.email ?? ""}
        telefonoInicial={contacto?.telefono ?? ""}
      />
    </Cuenta>
  );
}
