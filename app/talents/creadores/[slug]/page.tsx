import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "../../../components/JsonLd";
import { crearClienteServidor } from "../../../lib/supabase/servidor";
import Obra from "../../../components/talents/Obra";
import { compacto } from "../../../lib/ofertas";
import { seVeAqui, urlDeFoto, type Creador, type Trabajo } from "../../../lib/talents";
import { createPageMetadata, SITE_URL } from "../../../seo-config";

export const revalidate = 300;

async function buscar(slug: string) {
  const supabase = await crearClienteServidor();
  /* RLS se encarga de que una ficha sin publicar o retirada no exista para
     quien no es su dueño: aquí no hay que acordarse de filtrar. */
  const { data } = await supabase
    .from("creadores")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (!data) return null;

  const { data: trabajos } = await supabase
    .from("creador_trabajos")
    .select("*")
    .eq("creador_id", (data as Creador).id)
    .order("orden");

  return { creador: data as Creador, trabajos: (trabajos ?? []) as Trabajo[] };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ficha = await buscar(slug);
  if (!ficha) {
    return createPageMetadata({
      title: "Creador no encontrado",
      description: "Catálogo de creadores UGC de Maen Talents.",
      path: "/talents/creadores",
      noIndex: true,
    });
  }

  const { creador: c } = ficha;
  const nombre = `${c.nombre}${c.apellido ? ` ${c.apellido}` : ""}`;
  return createPageMetadata({
    title: `${nombre} — creador UGC en ${c.ciudad}`,
    description:
      c.bio?.slice(0, 160) ??
      `${nombre} es creador de contenido UGC en ${c.ciudad}. Mira su trabajo en Maen Talents.`,
    path: `/talents/creadores/${c.slug}`,
    keywords: ["creador UGC", `UGC ${c.ciudad}`, ...(c.sectores ?? [])],
  });
}

export default async function FichaCreador({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ficha = await buscar(slug);
  if (!ficha) notFound();

  const { creador: c, trabajos } = ficha;
  /* Los enlaces a webs externas no se enseñan: aquí se mira el trabajo sin salir. */
  const obras = trabajos.filter(seVeAqui);
  const nombre = `${c.nombre}${c.apellido ? ` ${c.apellido}` : ""}`;
  const foto = urlDeFoto(c.foto);

  /* Person y no LocalBusiness: es una persona, y marcarla como negocio le
     mezclaría los datos a Google con los de Maen Studios. */
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: nombre,
    jobTitle: "Creador de contenido UGC",
    address: { "@type": "PostalAddress", addressLocality: c.ciudad, addressCountry: "ES" },
    ...(foto ? { image: foto } : {}),
    ...(c.bio ? { description: c.bio } : {}),
    url: `${SITE_URL}/talents/creadores/${c.slug}`,
    ...(c.instagram || c.tiktok
      ? {
          sameAs: [
            ...(c.instagram ? [`https://www.instagram.com/${c.instagram}/`] : []),
            ...(c.tiktok ? [`https://www.tiktok.com/@${c.tiktok}`] : []),
          ],
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Talents", path: "/talents" },
          { name: "Creadores", path: "/talents/creadores" },
          { name: nombre, path: `/talents/creadores/${c.slug}` },
        ]}
      />

      <main className="tl-ficha">
        <Link className="back-link" href="/talents/creadores">← Creadores</Link>

        <header>
          {foto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt={`Foto de ${nombre}, creador de contenido UGC en ${c.ciudad}`} />
          ) : null}
          <div>
            <h1>{nombre}</h1>
            <p className="tl-datos">
              {[c.ciudad, c.seguidores ? `${compacto(c.seguidores)} seguidores` : null, ...(c.sectores ?? [])].filter(Boolean).join(" · ")}
            </p>
            {c.bio ? <p>{c.bio}</p> : null}
            {/* Sin datos de contacto a la vista: lo coordina Maen. */}
            <Link className="btn btn-primary" href="/talents/inscripcion/marca">
              Quiero trabajar con {c.nombre}
            </Link>
          </div>
        </header>

        {obras.length ? (
          <section className="obras" aria-label={`Trabajo de ${nombre}`}>
            {obras.map((t) => <Obra key={t.id} t={t} nombre={nombre} />)}
          </section>
        ) : (
          <p className="obras-vacio">{c.nombre} está preparando su portfolio.</p>
        )}

        <p className="form-note">
          ¿Esta ficha usa contenido que no le pertenece?{" "}
          <Link href={`/talents/creadores/${c.slug}/denunciar`}>Avísanos</Link>.
        </p>
      </main>
    </>
  );
}
