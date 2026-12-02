import type { Metadata } from "next";
import BarkitaDeck from "../../barkita/BarkitaDeck";
import "../../barkita/barkita.css";
import "../level-up-calendario.css";
import { DIAPOS } from "./diapos";
import { CONTENIDO } from "./contenido";

/**
 * Calendario de publicaciones de Level Up Workout · diciembre 2026.
 * Misma estructura que el de Don Lay. Oculto como el resto de /pitch
 * (noindex y bloqueado en robots.ts). Solo pasa de página en los márgenes.
 */
export const metadata: Metadata = {
  title: "Calendario diciembre · Level Up",
  robots: { index: false, follow: false },
};

export default function CalendarioLevelUpDiciembre() {
  return <BarkitaDeck diapos={DIAPOS} marca="Level Up · Calendario diciembre" tema="bk--levelup" contenido={CONTENIDO} soloMargenes />;
}
