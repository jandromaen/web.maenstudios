import type { Metadata } from "next";
import BarkitaDeck from "../../barkita/BarkitaDeck";
import "../../barkita/barkita.css";
import "../../flamencodeleones-rodaje/flamencodeleones-rodaje.css";
import { DIAPOS } from "./diapos";
import { CONTENIDO } from "./contenido";

/**
 * Calendario de publicaciones de Flamenco de Leones · enero 2027: posts los
 * martes y viernes, reels los domingos. Mismo visor y dinámica que los
 * calendarios de Don Lay, con el tema de la cuenta (.bk--fdl). Oculto como el
 * resto de /pitch (noindex y bloqueado en robots.ts).
 */
export const metadata: Metadata = {
  title: "Calendario enero · Flamenco de Leones",
  robots: { index: false, follow: false },
};

const FUENTES =
  "https://fonts.googleapis.com/css2?family=Limelight&family=Lato:wght@300;400;700&display=swap";

export default function CalendarioEnero() {
  return (
    <>
      <link rel="stylesheet" href={FUENTES} precedence="default" />
      <BarkitaDeck
        diapos={DIAPOS}
        marca="Flamenco de Leones · Calendario enero"
        tema="bk--fdl"
        contenido={CONTENIDO}
      />
    </>
  );
}
