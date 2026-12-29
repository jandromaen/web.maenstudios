import type { Metadata } from "next";
import Link from "next/link";
import "./talents.css";

/* Permite «Añadir a pantalla de inicio»: se abre a pantalla completa y entra
   directa a la cuenta, sin pasar por las tiendas de apps. */
export const metadata: Metadata = {
  manifest: "/talents/app.json",
  appleWebApp: { capable: true, title: "Talents", statusBarStyle: "default" },
};

/**
 * Maen Talents tiene marco propio: blanco, sin el menu de la agencia y con una
 * sola cosa que hacer en cada pantalla.
 */
export default function TalentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="tl" data-theme="light">
      <header className="tl-cabecera">
        <Link href="/talents" className="tl-marca">Maen Talents</Link>
        <nav aria-label="Principal">
          <Link href="/talents/creadores">Creadores</Link>
          <Link href="/talents/cuenta">Mi cuenta</Link>
        </nav>
      </header>
      {children}
      <footer className="tl-pie">
        <Link href="/">Una marca de Maen Studios</Link>
        <span>
          <Link href="/contacto">Contacto</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/cookies">Cookies</Link>
        </span>
      </footer>
    </div>
  );
}
