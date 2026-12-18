import type { Metadata } from "next";
import Kahoot from "../Kahoot";

/** Kahoot de la cena de Maen: pantalla grande (presentador). Oculta, como /pitch. */
export const metadata: Metadata = {
  title: "Maen Kahoot · Pantalla",
  robots: { index: false, follow: false },
};

export default function KahootPantalla() {
  return <Kahoot rol="pantalla" />;
}
