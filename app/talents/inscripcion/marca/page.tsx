import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FormularioAcceso from "../../../components/talents/FormularioAcceso";
import { createPageMetadata } from "../../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Inscripción de marcas",
  description: "Inscribe tu marca en Maen Talents y pide creadores de contenido, microinfluencers o UGC para tu negocio.",
  path: "/talents/inscripcion/marca",
});

export default function InscripcionMarcaPage() {
  return (
    <main className="tl-alta">
      <h1>Inscripción de marcas</h1>
      <p>Crea tu cuenta y dinos qué creadores necesitas.</p>
      <Suspense fallback={<p className="form-status">Cargando…</p>}>
        <FormularioAcceso modo="registro" tipo="marca" />
      </Suspense>
      <p className="tl-otro">
        ¿Ya tienes cuenta? <Link href="/talents/acceso">Entra</Link>
        <br />
        ¿Eres creador de contenido? <Link href="/talents/inscripcion/creador">Inscríbete aquí</Link>
      </p>
    </main>
  );
}
