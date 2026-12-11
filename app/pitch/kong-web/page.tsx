import type { Metadata } from "next";
import { redirect } from "next/navigation";

/**
 * Propuesta de web de KONG (versión navegable). Las páginas son HTML
 * estático en public/pitch/kong-web/, exportadas del lienzo de diseño.
 * Oculta como el resto de /pitch.
 */
export const metadata: Metadata = {
  title: "KONG · Web",
  robots: { index: false, follow: false },
};

export default function KongWeb() {
  redirect("/pitch/kong-web/index.html");
}
