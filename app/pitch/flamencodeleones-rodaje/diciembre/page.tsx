import type { Metadata } from "next";
import BarkitaDeck from "../../barkita/BarkitaDeck";
import "../../barkita/barkita.css";
import "../flamencodeleones-rodaje.css";
import { DIAPOS } from "./diapos";

/**
 * Plan de producción de Flamenco de Leones · rodaje del miércoles 16 de
 * diciembre de 2026: 6 reels y 6 carruseles para Navidad, Reyes y enero.
 *
 * Mismo visor que los briefings de Don Lay, con la estética de la cuenta
 * (granate, crema y dorado). Oculto como el resto de /pitch (noindex y
 * bloqueado en robots.ts).
 */
export const metadata: Metadata = {
  title: "Plan de producción · Flamenco de Leones",
  robots: { index: false, follow: false },
};

const FUENTES =
  "https://fonts.googleapis.com/css2?family=Limelight&family=Lato:wght@300;400;700&display=swap";

export default function RodajeDiciembre() {
  return (
    <>
      <link rel="stylesheet" href={FUENTES} precedence="default" />
      <BarkitaDeck
        diapos={DIAPOS}
        marca="Flamenco de Leones · Plan de producción"
        tema="bk--fdl"
      />
    </>
  );
}
