import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FormularioAcceso from "../../../components/talents/FormularioAcceso";
import { createPageMetadata } from "../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Inscripción de creadores",
  description: "Inscríbete gratis como creador de contenido, influencer o UGC en Maen Talents y apúntate a ofertas de marcas.",
  path: "/talents/inscripcion/creador",
});

export default function InscripcionCreadorPage() {
  return (
    <main className="tl-alta">
      <h1>Inscripción de creadores</h1>
      <p>Para influencers y creadores de contenido. Es gratis.</p>
      <Suspense fallback={<p className="form-status">Cargando…</p>}>
        <FormularioAcceso modo="registro" tipo="creador" />
      </Suspense>
      <p className="tl-otro">
        ¿Ya tienes cuenta? <Link href="/talents/acceso">Entra</Link>
        <br />
        ¿Tienes una marca? <Link href="/talents/inscripcion/marca">Inscribe tu marca</Link>
      </p>
    </main>
  );
}
