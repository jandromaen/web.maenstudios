import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd, FaqJsonLd } from "../components/JsonLd";
import { PLANES_MARCA } from "../lib/planes-marca";
import { createPageMetadata } from "../seo-config";

export const metadata: Metadata = createPageMetadata({
  title: "Talents — creadores y UGC para marcas",
  description:
    "Red de creadores de contenido, microinfluencers y UGC para marcas de Barcelona, Madrid y toda España. Inscríbete como creador o pide creadores para tu marca.",
  path: "/talents",
  keywords: [
    "UGC España",
    "creadores contenido marcas",
    "talento social media",
    "campañas influencers Madrid",
    "campañas influencers Barcelona",
  ],
});

const PASOS = {
  creador: ["Creas tu ficha gratis", "Te apuntas a las ofertas que te gustan", "Vives la experiencia y la publicas"],
  marca: ["Nos dices cuántos creadores necesitas", "Filtramos y te proponemos perfiles", "Eliges tú y nosotros coordinamos"],
};

const FAQS = [
  { q: "¿Cuánto cuesta para un creador?", a: "Nada. Inscribirte y apuntarte a ofertas es gratis." },
  { q: "¿Hace falta tener muchos seguidores?", a: "No. Miramos cómo grabas. Algunas ofertas piden un mínimo y lo verás antes de apuntarte." },
  { q: "¿Qué incluye el plan de una marca?", a: "La búsqueda, el filtrado, la coordinación y el seguimiento de los creadores. El producto o la experiencia corre a cargo de la marca. Si un creador cobra tarifa, te pasamos el precio antes." },
  { q: "¿Y si alguien no cumple?", a: "Marcas y creadores se valoran después de cada colaboración. Maen revisa las incidencias y quedan registradas." },
];

export default function TalentsPage() {
  return (
    <main>
      <BreadcrumbJsonLd items={[{ name: "Inicio", path: "/" }, { name: "Talents", path: "/talents" }]} />
      <FaqJsonLd items={FAQS} />

      {/* Dos puertas. Toda la pagina se resume en saber cual es la tuya. */}
      <section className="tl-puertas" aria-label="Inscripción">
        <Link className="tl-puerta" href="/talents/inscripcion/creador">
          <div>
            <h2>Soy creador</h2>
            <p>Influencers y creadores de contenido. Apúntate a ofertas de marcas.</p>
          </div>
          <span className="tl-ir">Inscribirme como creador</span>
        </Link>
        <Link className="tl-puerta tl-puerta--marca" href="/talents/inscripcion/marca">
          <div>
            <h2>Soy una marca</h2>
            <p>Dinos cuántos creadores necesitas y elige entre los que te proponemos.</p>
          </div>
          <span className="tl-ir">Inscribir mi marca</span>
        </Link>
      </section>

      <section className="tl-seccion">
        <h1>Marcas y creadores de contenido, sin complicaciones</h1>
        <div className="tl-dos">
          <div>
            <h3>Si eres creador</h3>
            <ol>{PASOS.creador.map((p) => <li key={p}>{p}</li>)}</ol>
          </div>
          <div>
            <h3>Si eres una marca</h3>
            <ol>{PASOS.marca.map((p) => <li key={p}>{p}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="tl-seccion" id="planes">
        <h2>Planes para marcas</h2>
        <ul className="tl-planes">
          {PLANES_MARCA.map((p) => (
            <li key={p.id}>
              <strong>{p.creadores} creadores</strong>
              <strong>{p.precio} €</strong>
              <span>{p.para}</span>
              <span>al mes + IVA</span>
            </li>
          ))}
        </ul>
        <p>¿Necesitas otra cosa? <Link href="/contacto" style={{ textDecoration: "underline" }}>Hablemos</Link>.</p>
      </section>

      <section className="tl-seccion">
        <h2>Preguntas</h2>
        <div className="tl-faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
