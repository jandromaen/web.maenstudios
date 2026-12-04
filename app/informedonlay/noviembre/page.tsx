import type { Metadata } from "next";
import InformeDeck from "../InformeDeck";
import "../informe.css";

/**
 * Informe de Instagram de noviembre de 2026 de Don Lay: el primer mes con el
 * calendario de Maen Studios, comparado con la etapa anterior (abril–octubre)
 * y con octubre. Oculto como el resto: noindex y bloqueado en robots.
 */
export const metadata: Metadata = {
  title: "Don Lay · Informe de noviembre",
  robots: { index: false, follow: false },
};

export default function InformeDonLayNoviembre() {
  return <InformeDeck version="noviembre" />;
}
