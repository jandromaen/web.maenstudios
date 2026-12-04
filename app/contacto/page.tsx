import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ContactForm from "../components/ContactForm";
import ContactEmails from "../components/ContactEmails";
import { BreadcrumbJsonLd, ContactPageJsonLd } from "../components/JsonLd";
import {
  createPageMetadata,
  OFFICES,
  PHONE,
  PHONE_DISPLAY,
} from "../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Contacto — agencia de contenido en Barcelona y Madrid",
  description:
    "Contacta con Maen Studios: oficinas en Barcelona (Carrer del Bruc 61) y Madrid (Calle de Génova 3). Teléfono +34 688 629 688. Dirección creativa, producción audiovisual y community management. Respondemos en menos de 24h.",
  path: "/contacto",
  keywords: [
    "contacto agencia contenido",
    "presupuesto contenido redes",
    "contratar agencia social media",
    "agencia contenido Madrid contacto",
    "agencia contenido Barcelona contacto",
  ],
});

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />
      <ContactPageJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", path: "/" },
          { name: "Contacto", path: "/contacto" },
        ]}
      />

      <main>
        {/* Abre la página: lo primero es a quién le escribes. Jandro lo pidió
            así el 4/12/2026, por delante del titular y del formulario. */}
        <section className="bd-founders" id="estudio">
          <div className="container bd-founders-grid">
            <div className="bd-founders-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/equipo/founders.jpg"
                alt="Richi y Jandro, fundadores de Maen Studios"
                width={941}
                height={1672}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="bd-founders-copy">
              <span className="eyebrow">Fundadores</span>
              <h2>Detrás de Maen hay dos personas</h2>
              <p>
                Montamos el estudio en 2020 y seguimos metidos en cada
                proyecto. Cuando trabajas con Maen no hablas con un
                departamento: hablas con nosotros.
              </p>
              <dl className="bd-founders-names">
                <div>
                  <dt>Richi</dt>
                  <dd>Founder · Director Creativo</dd>
                </div>
                <div>
                  <dt>Jandro</dt>
                  <dd>Founder · Director de Cuentas</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="page-hero contact-hero">
          <div className="container">
            <div className="page-hero-copy">
              <span className="index-label">Contacto</span>
              <h1>Cuéntanos tu proyecto</h1>
              <p className="lead">
                Te respondemos en menos de 24h con una primera idea y un
                presupuesto cerrado. Sin compromiso.
              </p>
            </div>

            {/* Los datos de contacto van con el titular y no debajo del
                formulario: quien entra aquí quiere el correo o el teléfono.
                Ojo, que con los fundadores delante vuelve a haber una pantalla
                por encima de ellos; si eso estorba, lo que se sube es este
                aside, no se baja a los fundadores. */}
            <aside className="contact-aside">
              <div className="contact-block">
                <span className="contact-label">Correo</span>
                <ContactEmails />
              </div>

              {PHONE ? (
                <div className="contact-block">
                  <span className="contact-label">Teléfono</span>
                  <a className="contact-value" href={`tel:${PHONE}`}>
                    {PHONE_DISPLAY || PHONE}
                  </a>
                </div>
              ) : null}

              <div className="contact-block">
                <span className="contact-label">Oficinas</span>
                {OFFICES.map((office) => (
                  <div className="contact-office" key={office.id}>
                    <Link className="contact-value" href={office.landingPath}>
                      {office.city}
                    </Link>
                    <address>
                      {office.streetAddress
                        ? `${office.streetAddress}, ${office.postalCode}`
                        : office.addressRegion}
                      {office.mapUrl ? (
                        <>
                          {" · "}
                          <a
                            href={office.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Maps ↗
                          </a>
                        </>
                      ) : null}
                    </address>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="page-section contact-section" id="formulario">
          <div className="container container-narrow">
            <div className="section-head">
              <span className="eyebrow">Formulario</span>
              <h2>Cuéntanos qué necesitas</h2>
            </div>
            <ContactForm origen="contacto" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
