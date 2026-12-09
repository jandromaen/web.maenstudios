import type { Metadata } from "next";
import BarkitaDeck from "../../barkita/BarkitaDeck";
import "../../barkita/barkita.css";
import "../../donlay-calendario/donlay-calendario.css";
import "../donlay-briefing.css";
import { DIAPOS } from "./diapos";

/**
 * Briefing de rodaje de Don Lay · cobertura nocturna, viernes 11 de diciembre de 2026.
 *
 * Cocina, barra y servicio de cenas. Mismo visor y estilo que el briefing de
 * noviembre. Oculto como el resto de /pitch (noindex y bloqueado en robots.ts).
 */
export const metadata: Metadata = {
  title: "Briefing cobertura nocturna · Don Lay",
  robots: { index: false, follow: false },
};

const FUENTES = "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600&display=swap";

export default function BriefingDiciembre() {
  return (
    <>
      <link rel="stylesheet" href={FUENTES} precedence="default" />
      <BarkitaDeck
        diapos={DIAPOS}
        marca="Don Lay · Briefing cobertura nocturna"
        tema="bk--donlay bk--donlay-briefing"
      />
    </>
  );
}
