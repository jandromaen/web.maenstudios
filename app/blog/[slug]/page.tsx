import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { BreadcrumbJsonLd, BlogPostingJsonLd, FaqJsonLd } from "../../components/JsonLd";
import { posts, getPost, type Post } from "../../blog-data";
import { createPageMetadata, SITE_URL } from "../../seo-config";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return createPageMetadata({
      title: "Artículo no encontrado",
      description: "Blog de Maen Studios.",
      path: "/blog",
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    /*
      La imagen social propia del articulo, la que genera opengraph-image.tsx
      con su titulo.

      Sin esto se colaba la imagen generica de la web: createPageMetadata pone
      OG_IMAGE por defecto y, al declarar openGraph.images, Next deja de usar
      el opengraph-image de la ruta. Resultado: compartir cualquiera de los 19
      articulos en WhatsApp o LinkedIn enseñaba el mismo cartel de Maen en vez
      del titulo del articulo, que es justo lo que se escribio para eso.
    */
    image: {
      url: `${SITE_URL}/blog/${post.slug}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: post.title,
    },
  });
}

/** Palabras del artículo: señal de profundidad para el schema. */
function countWords(post: Post) {
  return post.content.reduce((total, block) => {
    /* Las imágenes no suman palabras: su pie es un apoyo, no cuerpo del
       artículo, y contarlo inflaría la señal de profundidad del schema. */
    if (block.type === "img") return total;
    const text =
      block.type === "ul" ? block.items.join(" ") : block.text;
    return total + text.split(/\s+/).filter(Boolean).length;
  }, 0);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Primero artículos de la misma categoría: enlazado interno con más sentido
  const sameCategory = posts.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  );
  const others = posts.filter(
    (p) => p.slug !== post.slug && p.category !== post.category,
  );
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <SiteHeader />

      <BlogPostingJsonLd
        title={post.title}
        description={post.description}
        slug={post.slug}
        datePublished={post.date}
        dateModified={post.updated}
        wordCount={countWords(post)}
        keywords={post.keywords}
      />
      {post.faq ? <FaqJsonLd items={post.faq} /> : null}
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <main>
        <article className="blog-article">
          <div className="container">
            {/* Cabecera a todo el ancho. Antes iba en container-narrow (760px)
                dentro de una pagina de 1440, asi que el titular se partia en
                cuatro lineas y sobraba media pantalla a cada lado. */}
            <header className="blog-head">
              <div className="blog-head-top">
                <Link className="back-link" href="/blog">
                  ← Volver a news
                </Link>
                <span className="index-label">{post.category}</span>
              </div>
            <h1>{post.title}</h1>
            <p className="lead">{post.excerpt}</p>
            <div className="blog-card-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated && post.updated !== post.date ? (
                <span>
                  · Actualizado el{" "}
                  <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              ) : null}
              <span>· {post.readingMinutes} min</span>
            </div>
            </header>

            {/*
              La foto del articulo, cuando la tiene.

              Hasta ahora solo salia en la tarjeta del listado: dentro del
              articulo no habia una sola imagen en ninguno de los 19, solo el
              logo de la cabecera. Un texto de 1.500 palabras a pelo se
              abandona antes.

              Las entradas sin foto no llevan nada aqui a proposito. Su
              miniatura del listado es la imagen generada con el titulo, y
              repetir el titulo justo debajo del titulo no aporta nada.
            */}
            {post.image ? (
              <figure className="blog-foto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                />
              </figure>
            ) : null}

            {/* Rejilla: los metadatos ocupan el margen izquierdo, que estaba
                vacio, y el texto queda optica­mente centrado y legible. Estirar
                el cuerpo a 1440px daria lineas de 200 caracteres. */}
            <div className="blog-layout">
              <aside className="blog-rail">
                <span className="blog-rail-label">{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.readingMinutes} min de lectura</span>
                {post.relatedLanding ? (
                  <Link href={post.relatedLanding.href}>
                    {post.relatedLanding.label}
                  </Link>
                ) : null}
              </aside>

              <div className="blog-cuerpo">
            <div className="blog-body">
              {post.content.map((block, i) => {
                if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
                if (block.type === "ul")
                  return (
                    <ul key={i}>
                      {block.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  );
                if (block.type === "img")
                  return (
                    <figure className="blog-figura" key={i}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={block.src}
                        alt={block.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      {block.caption ? (
                        <figcaption>{block.caption}</figcaption>
                      ) : null}
                    </figure>
                  );
                return <p key={i}>{block.text}</p>;
              })}
            </div>

            {post.faq ? (
              <div className="faq-list">
                <h2>Preguntas frecuentes</h2>
                {post.faq.map((f) => (
                  <details className="faq-item" key={f.q}>
                    <summary>
                      <span>{f.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            ) : null}

            <div className="blog-cta">
              <h2>¿Quieres contenido así para tu marca?</h2>
              <p>
                En Maen Studios somos tu equipo de contenido para redes
                sociales, con oficina en{" "}
                <Link href="/agencia-de-contenido-barcelona">Barcelona</Link> y{" "}
                <Link href="/agencia-de-contenido-madrid">Madrid</Link>.
                Cuéntanos tu proyecto y te respondemos en menos de 24h.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/contacto#formulario">
                  Pedir presupuesto
                </Link>
                {post.relatedLanding ? (
                  <Link
                    className="btn btn-ghost"
                    href={post.relatedLanding.href}
                  >
                    {post.relatedLanding.label}
                  </Link>
                ) : null}
                <Link className="btn btn-ghost" href="/servicios">
                  Ver servicios
                </Link>
              </div>
            </div>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="blog-related">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">Keep reading</span>
                <h2>Más artículos</h2>
              </div>
              <div className="bd-news-list">
                {related.map((p) => (
                  <Link
                    className="bd-news-item"
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                  >
                    <span className="cat">{p.category}</span>
                    <h3>{p.title}</h3>
                    <span className="meta">
                      {new Date(p.date).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                      })}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  );
}
