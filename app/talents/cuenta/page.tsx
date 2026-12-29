import { redirect } from "next/navigation";
import { cuentaActual } from "../../lib/cuenta";

export const dynamic = "force-dynamic";

/** Puerta unica: manda a cada cual a su pantalla. Es el inicio de la app. */
export default async function CuentaPage() {
  const cuenta = await cuentaActual();
  if (!cuenta) redirect("/talents/acceso");
  if (cuenta.rol === "equipo") redirect("/talents/equipo");
  if (cuenta.rol === "marca") redirect("/talents/marca");
  redirect(cuenta.aprobado ? "/talents/anuncios" : "/talents/panel");
}
