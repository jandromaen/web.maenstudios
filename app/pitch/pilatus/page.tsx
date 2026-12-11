import type { Metadata } from "next";
import PilatusDeck from "./PilatusDeck";
import { clients, type Client } from "../../clients";
import { MUESTRA, PORTADA } from "./propuesta";
import "../deck.css";

/** Propuesta para Pilatus. Oculta: noindex y /pitch/ fuera de robots. */
export const metadata: Metadata = {
  title: "Propuesta para Pilatus",
  robots: { index: false, follow: false },
};

export default function PropuestaPilatus() {
  const resolver = (slugs: readonly string[]) =>
    slugs
      .map((slug) => clients.find((c) => c.slug === slug))
      .filter((c): c is Client => Boolean(c?.previewVideo));

  return <PilatusDeck muestra={resolver(MUESTRA)} portada={resolver(PORTADA)} />;
}
