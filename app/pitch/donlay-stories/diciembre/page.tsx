import type { Metadata } from "next";
import "../../donlay-calendario/donlay-calendario.css";
import "./stories.css";
import { STORIES, type Story } from "./stories";

/** Planning de stories diarias de Don Lay · 5–31 diciembre 2026. Oculto (noindex). */
export const metadata: Metadata = {
  title: "Stories diciembre · Don Lay",
  robots: { index: false, follow: false },
};

export default function StoriesDiciembre() {
  const dias = new Map<number, Story[]>();
  for (const s of STORIES) dias.set(s.dia, [...(dias.get(s.dia) ?? []), s]);
  const finde = (s: string) => s === "Sábado" || s === "Domingo";
  return (
    <main className="dls">
      <header className="dls-cab">
        <img src="/pitch/donlay-calendario/icono-rojo.svg" alt="" className="dls-ico" />
        <p className="dls-eyebrow">Don Lay · Instagram</p>
        <h1>Stories <em>diciembre</em></h1>
        <p className="dls-intro">
          Una story al día del 5 al 31, ordenadas por fecha. Los días marcados con <b>+ Navidad</b> llevan además una
          story de la campaña festiva. Fines de semana sin enlace de reservas: llevan «Llámanos» o «Contáctanos».
        </p>
        <p className="dls-totales">{STORIES.length} stories · {dias.size} días · {STORIES.filter((s) => s.tipo === "Navidad").length} festivas</p>
      </header>
      <section className="dls-lista">
        {[...dias.entries()].map(([dia, ss]) => (
          <article key={dia} className={`dls-dia${finde(ss[0].semana) ? " dls-dia--finde" : ""}`}>
            <div className="dls-fecha">
              <span className="dls-num">{dia}</span>
              <span className="dls-sem">{ss[0].semana}{finde(ss[0].semana) ? " · finde" : ""}</span>
              {ss.length > 1 && <span className="dls-tag">+ Navidad</span>}
            </div>
            <div className="dls-stories">
              {ss.map((s) => (
                <figure key={s.img} className="dls-story">
                  <a href={s.img} target="_blank" rel="noreferrer"><img src={s.img} alt={s.titulo} loading="lazy" /></a>
                  <figcaption>
                    <span className={`dls-tipo dls-tipo--${s.tipo === "Navidad" ? "nav" : "dia"}`}>{s.total > 1 ? `${s.n}/${s.total} · ` : ""}{s.tipo}</span>
                    <strong>{s.titulo}</strong>
                    <span className="dls-boton">Botón: {s.boton}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
