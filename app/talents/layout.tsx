import type { Metadata } from "next";

/* Permite «Añadir a pantalla de inicio»: se abre a pantalla completa y entra
   directa a la cuenta, sin pasar por las tiendas de apps. */
export const metadata: Metadata = {
  manifest: "/talents/app.json",
  appleWebApp: { capable: true, title: "Talents", statusBarStyle: "black" },
};

export default function TalentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
