import Link from "next/link";
import type { Metadata } from "next";
import { crearClienteServidor } from "../../lib/supabase/servidor";
import { compacto } from "../../lib/ofertas";
import { urlDeFoto, type Creador } from "../../lib/talents";
import { createPageMetadata } from "../../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Creadores UGC en España",
  description:
    "Catálogo de creadores de contenido UGC para marcas: perfiles con su trabajo real, por ciudad y por sector. Barcelona, Madrid y toda España.",
  path: "/talents/creadores",
  keywords: [
    "creadores UGC",
    "buscar creadores de contenido",
    "UGC España",
    "creadores UGC Barcelona",
    "creadores UGC Madrid",
  ],
});

/* El catálogo es público a propósito: es lo que trae marcas por Google. Lo que
   abre la suscripción es escribirles, no verlos. Se revalida cada cinco
   minutos para no consultar la base de datos en cada visita. */
export const revalidate = 300;

export default async function CatalogoPage() {
  const supabase = await crearClienteServidor();
  /* Con la clave pública: RLS ya deja fuera lo no publicado y lo retirado, así
     que aquí no hace falta repetir el filtro ni usar la clave de servicio. */
  const { data } = await supabase
    .from("creadores")
    .select("id,slug,nombre,apellido,ciudad,bio,foto,sectores,seguidores")
    /* Maen ve tambien las fichas a medias, y aqui no pintan nada. */
    .eq("publicado", true)
    .order("created_at", { ascending: false });

  const creadores = (data ?? []) as Creador[];

  return (
    <main className="tl-catalogo">
      <h1>Creadores</h1>
      {creadores.length === 0 ? (
        <p className="tl-datos">Todavía no hay fichas publicadas.</p>
      ) : (
        <ul>
          {creadores.map((c) => {
            const foto = urlDeFoto(c.foto);
            const nombre = `${c.nombre}${c.apellido ? ` ${c.apellido}` : ""}`;
            return (
              <li key={c.id}>
                <Link href={`/talents/creadores/${c.slug}`}>
                  <span className="tl-foto">
                    {foto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={foto} alt={`Foto de ${nombre}, creador de contenido UGC en ${c.ciudad}`} loading="lazy" decoding="async" />
                    ) : c.nombre[0]}
                  </span>
                  <strong>{nombre}</strong>
                  <span className="tl-datos">
                    {[c.ciudad, c.seguidores ? `${compacto(c.seguidores)} seguidores` : null].filter(Boolean).join(" · ")}
                  </span>
                  {c.sectores?.length ? <span className="tl-datos">{c.sectores.slice(0, 2).join(", ")}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <p className="tl-otro">
        ¿Quieres aparecer aquí? <Link href="/talents/inscripcion/creador">Inscríbete como creador</Link>
      </p>
    </main>
  );
}
