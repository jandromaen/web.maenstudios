import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FormularioAcceso from "../../components/talents/FormularioAcceso";
import { createPageMetadata } from "../../seo-config";

/* noIndex: una pantalla de acceso no aporta nada en Google y competiría con
   /talents, que es la que sí queremos posicionar. */
export const metadata: Metadata = createPageMetadata({
  title: "Entrar en Talents",
  description: "Entra en tu cuenta de Maen Talents.",
  path: "/talents/acceso",
  noIndex: true,
});

export default function AccesoPage() {
  return (
    <main className="tl-alta">
      <h1>Entra en tu cuenta</h1>
      <Suspense fallback={<p className="form-status">Cargando…</p>}>
        <FormularioAcceso modo="entrar" />
      </Suspense>
      <p className="tl-otro">
        ¿Aún no tienes cuenta?
        <br />
        <Link href="/talents/inscripcion/creador">Soy creador</Link> ·{" "}
        <Link href="/talents/inscripcion/marca">Soy una marca</Link>
      </p>
    </main>
  );
}
