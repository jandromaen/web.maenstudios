import type { Metadata } from "next";
import PlanDeck from "../maen-plan-100k/PlanDeck";
import { DIAPOS } from "./diapos";
import "../maen-plan-100k/plan.css";

/**
 * KONG · estado del proyecto web (diciembre 2026).
 * Oculta como el resto de /pitch: noindex aquí, /pitch/ bloqueado en
 * robots.ts y fuera del sitemap. Diapositivas: scripts/build-kong-estado.py.
 */
export const metadata: Metadata = {
  title: "KONG · Estado de la web",
  robots: { index: false, follow: false },
};

export default function KongEstado() {
  return <PlanDeck diapos={DIAPOS} marca="Maen Studios × KONG" />;
}
