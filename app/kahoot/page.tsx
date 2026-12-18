import type { Metadata } from "next";
import Kahoot from "./Kahoot";

/** Kahoot de la cena de Maen: vista de móvil (jugadores). Oculta, como /pitch. */
export const metadata: Metadata = {
  title: "Maen Kahoot",
  robots: { index: false, follow: false },
};

export default function KahootMovil() {
  return <Kahoot rol="movil" />;
}
