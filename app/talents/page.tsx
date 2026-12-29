import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import Marquee from "../components/Marquee";
import Statement from "../components/Statement";
import { BreadcrumbJsonLd, FaqJsonLd } from "../components/JsonLd";
import { createPageMetadata } from "../seo-config";
import { HeroReels } from "../components/HeroMedia";
import TalentForm from "../components/TalentForm";
import FormularioMarca from "../components/talents/FormularioMarca";
import { PLANES_MARCA } from "../lib/planes-marca";
import { reelsDeHero } from "../clients";

export const metadata: Metadata = createPageMetadata({
  title: "Talents — creadores y UGC para marcas",
  description:
    "Red de creadores y talento para campañas de UGC, Reels y contenido auténtico en redes sociales. Maen Studios conecta marcas de Barcelona y Madrid con perfiles que generan confianza.",
  path: "/talents",
  keywords: [
    "UGC España",
    "creadores contenido marcas",
    "talento social media",
    "campañas influencers Madrid",
    "campañas influencers Barcelona",
  ],
});

/**
 * Reel del medio del hero, elegido a mano.
 *
 * Los otros dos salen del reparto automático de reels de cliente, que reparte
 * marcas entre secciones sin repetir ninguna. Este no: es una pieza concreta
 * que se quiere ahí, así que se pone tal cual en el hueco central en vez de
 * meterla en el reparto. Para cambiarla basta con sustituir el fichero.
 */
const REEL_CENTRAL = {
  src: "/talents/hero/gozice.mp4",
  poster: "/talents/hero/gozice-poster.jpg",
};

const reelsDelHero = (() => {
  const [primero, ...resto] = reelsDeHero("talents");
  return [primero, REEL_CENTRAL, ...resto];
})();

const pasos = [
  {
    n: "01",
    title: "Definimos la oferta",
    sub: "Qué das y qué pides",
    desc: "Una cena, una noche, una prenda, un tratamiento. Acordamos contigo qué ofreces, qué contenido esperas a cambio y qué tipo de creador buscas.",
  },
  {
    n: "02",
    title: "Filtramos a los creadores",
    sub: "Perfil a perfil",
    desc: "La movemos en nuestra red y revisamos cada candidatura: cómo graba, a quién llega y si encaja con tu marca. Solo te pasamos los que tienen sentido.",
  },
  {
    n: "03",
    title: "Tú eliges",
    sub: "La última palabra es tuya",
    desc: "Ves el trabajo de cada creador y apruebas con quién quieres colaborar. Nadie visita tu local ni recibe tu producto sin tu visto bueno.",
  },
  {
    n: "04",
    title: "Coordinamos y comprobamos",
    sub: "De la reserva a la publicación",
    desc: "Cerramos fechas o envíos, recordamos lo acordado y comprobamos que el contenido se publica. Si alguien falla, lo gestionamos nosotros.",
  },
];

const ofertas = [
  {
    title: "Restaurantes y bares",
    items: ["Cenas y menús degustación", "Aperturas y cartas nuevas", "Brunch, cócteles y eventos"],
  },
  {
    title: "Hoteles",
    items: ["Noches y escapadas", "Spa, rooftop y restaurante", "Temporada baja"],
  },
  {
    title: "Moda",
    items: ["Lanzamientos y drops", "Looks y styling", "Visitas a tienda"],
  },
  {
    title: "Belleza y bienestar",
    items: ["Tratamientos y clases", "Rutinas con producto", "Centros y estudios"],
  },
];

const faqs = [
  {
    q: "¿Qué incluye el precio del plan?",
    a: "La búsqueda, el filtrado, la coordinación y el seguimiento de los creadores de ese mes. El producto o la experiencia que ofreces va por tu cuenta. Si para una acción quieres a un creador que cobra tarifa, te pasamos su presupuesto antes y decides.",
  },
  {
    q: "¿Quién publica el contenido?",
    a: "Depende de lo que busques. En una colaboración, el creador publica en su perfil. En UGC, graba la pieza y la publicas tú en el tuyo. Lo acordamos en el primer paso.",
  },
  {
    q: "¿Puedo usar los vídeos en mis redes o en anuncios?",
    a: "Sí, cuando está acordado con el creador. Dejamos por escrito dónde y durante cuánto tiempo puedes usar cada pieza antes de empezar.",
  },
  {
    q: "¿Y si un creador no cumple?",
    a: "Hacemos el seguimiento nosotros. Si no publica lo acordado, deja de trabajar con nuestra red y te buscamos un sustituto.",
  },
  {
    q: "¿En qué ciudades trabajáis?",
    a: "Tenemos oficina en Barcelona y Madrid, que es donde más creadores hay para visitas. Para envíos de producto trabajamos en toda España.",
  },
];

const talentTypes = [
  {
    title: "Con qué perfiles trabajamos",
    items: [
      "Microinfluencers de nicho",
      "Creadores de gastronomía",
      "Moda y streetwear",
      "Lifestyle y bienestar",
      "Familias y hogar",
      "Deporte y fitness",
      "Actores y presentadores",
      "Clientes reales de la marca",
    ],
  },
  {
    title: "Qué producimos con ellos",
    items: [
      "Reviews de producto",
      "Testimoniales a cámara",
      "Unboxings y primeras impresiones",
      "Contenido de uso cotidiano",
      "Visitas a local o tienda",
      "Colaboraciones de campaña",
      "Contenido para Ads",
      "Sorteos y activaciones",
    ],
  },
];

export default function TalentsPage() {
  return (
    <>
      <SiteHeader />

      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Talents", path: "/talents" },
        ]}
      />
      <FaqJsonLd items={faqs} />

      <main>
        <section className="page-hero page-hero--media">
          <div className="container">
            <div className="page-hero-copy">
              <span className="index-label">Maen Talents by Maen Studios</span>
              <h1>Creadores que llenan tu marca de vida</h1>
              <p className="lead">
                Ponemos a tu restaurante, hotel o marca en manos de
                microinfluencers y creadores de{" "}
                <Link href="/blog/que-es-ugc-como-usarlo">UGC</Link> elegidos
                uno a uno. Tú ofreces la experiencia, nosotros nos ocupamos de
                todo lo demás.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="#planes">
                  Ver planes
                </Link>
                <Link className="btn btn-ghost" href="/talents/creadores">
                  Ver creadores
                </Link>
                <Link className="btn btn-ghost" href="#red-de-creadores">
                  Soy creador/a
                </Link>
              </div>
              <div className="page-hero-meta">
                <span>
                  <strong>Barcelona</strong> · <strong>Madrid</strong>
                </span>
                <span>Desde 250 € al mes</span>
                <span>Respuesta en 24h</span>
              </div>
            </div>
            <HeroReels reels={reelsDelHero} />
          </div>
        </section>

        <Marquee
          items={[
            "UGC",
            "Microinfluencers",
            "Reviews",
            "Testimoniales",
            "Campañas",
            "Casting",
            "Briefing",
            "Derechos de uso",
          ]}
        />

        <section className="page-section" style={{ paddingTop: "clamp(56px, 8vw, 96px)" }}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Cómo funciona</span>
              <h2>De la oferta a la publicación</h2>
            </div>
            <div className="service-index">
              {pasos.map((p) => (
                <article className="service-row" key={p.n}>
                  <div>
                    <div className="idx">{p.n}</div>
                    <h3>{p.title}</h3>
                    <div className="sub">{p.sub}</div>
                  </div>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section" id="planes">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Planes para marcas</span>
              <h2>Elige cuántos creadores quieres al mes</h2>
            </div>
            <div className="planes-grid planes-grid--tres">
              {PLANES_MARCA.map((p) => (
                <article className={`plan${p.destacado ? " plan--destacado" : ""}`} key={p.id}>
                  {p.destacado ? <span className="plan-sello">Recomendado</span> : null}
                  <h3 className="plan-quien">{p.nombre}</h3>
                  <div className="plan-precio">
                    {p.precio} €<small>+ IVA / mes</small>
                  </div>
                  <p className="plan-creadores">{p.creadores} creadores al mes</p>
                  <p className="plan-detalle">{p.para}</p>
                  <ul className="plan-lista">
                    {p.incluye.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="plan-boton">
                    <Link className={`btn ${p.destacado ? "btn-primary" : "btn-ghost"}`} href="#contratar">
                      Quiero este plan
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="plan-medida">
              <div>
                <h3>A medida</h3>
                <p>
                  Campañas con creadores de tarifa, embajadores de marca, UGC
                  para anuncios o producción con nuestro equipo de cámara.
                </p>
              </div>
              <Link className="btn btn-ghost" href="#contratar">
                Cuéntanos la idea
              </Link>
            </div>
            <p className="form-note" style={{ marginTop: 20 }}>
              El producto o la experiencia que recibe el creador corre a cargo
              de la marca.
            </p>
          </div>
        </section>

        <section className="page-section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Para quién</span>
              <h2>Qué puedes ofrecer</h2>
            </div>
            <div className="cap-grid">
              {ofertas.map((col) => (
                <div className="cap-col" key={col.title}>
                  <h3>{col.title}</h3>
                  <ul className="cap-list">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Statement
          before="La gente confía en personas"
          after="no en marcas"
          invert
          sub="Un mismo mensaje rinde distinto según quién lo diga. Por eso el UGC funciona: aporta la prueba social que una marca no puede darse a sí misma."
        />

        <section className="page-section" style={{ paddingTop: "clamp(64px, 10vw, 110px)" }}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Alcance</span>
              <h2>Perfiles y formatos</h2>
            </div>
            <div className="cap-grid">
              {talentTypes.map((col) => (
                <div className="cap-col" key={col.title}>
                  <h3>{col.title}</h3>
                  <ul className="cap-list">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">FAQ</span>
              <h2>Preguntas frecuentes</h2>
            </div>
            <div className="faq-list">
              {faqs.map((f) => (
                <details className="faq-item" key={f.q}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="page-section" id="contratar">
          <div className="container container-narrow">
            <div className="section-head">
              <span className="eyebrow">Para marcas</span>
              <h2>Empezamos con tus creadores</h2>
              <p>
                Cuéntanos qué marca eres y qué te gustaría ofrecer. Te
                respondemos en 24 horas con una propuesta.
              </p>
            </div>
            <FormularioMarca />
          </div>
        </section>

        <section className="page-band">
          <div className="container">
            <span className="eyebrow">¿Eres creador/a?</span>
            <h2>Entra en la red</h2>
            <p className="lead">
              Más de 60 creadores ya nos han pedido entrar. Si grabas bien,
              queremos ver tu trabajo.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#red-de-creadores">
                Enviar mi candidatura
              </Link>
              <Link className="btn btn-ghost" href="/talents/acceso">
                Ya tengo cuenta
              </Link>
            </div>
          </div>
        </section>

        <section className="page-section" id="red-de-creadores" style={{ paddingTop: "clamp(56px, 8vw, 96px)" }}>
          <div className="container container-narrow">
            <div className="section-head">
              <span className="eyebrow">Candidatura</span>
              <h2>Enséñanos cómo grabas</h2>
              <p>
                Trabajamos con creadores para campañas de UGC de marcas de
                restauración, moda, producto y lifestyle. Cuando entra una
                campaña que encaja con tu perfil, te escribimos.
              </p>
            </div>
            <TalentForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
