import type { Metadata } from "next";
import PilatusDeck from "../pilatus/PilatusDeck";
import { clients, type Client } from "../../clients";
import { MUESTRA, PORTADA } from "../pilatus/propuesta";
import "../deck.css";

/** Propuesta para Pilatus: Planning Estratégico. Oculta: noindex y /pitch/ fuera de robots. */
export const metadata: Metadata = {
  title: "Propuesta para Pilatus · Planning Estratégico",
  robots: { index: false, follow: false },
};

export default function PropuestaPilatusEstrategico() {
  const resolver = (slugs: readonly string[]) =>
    slugs
      .map((slug) => clients.find((c) => c.slug === slug))
      .filter((c): c is Client => Boolean(c?.previewVideo));

  return <PilatusDeck plan="estrategico" muestra={resolver(MUESTRA)} portada={resolver(PORTADA)} />;
}
