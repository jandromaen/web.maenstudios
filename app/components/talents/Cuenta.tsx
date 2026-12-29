import SiteFooter from "../SiteFooter";
import SiteHeader from "../SiteHeader";
import type { Rol } from "../../lib/cuenta";
import NavCuenta from "./NavCuenta";

/** El marco de todas las pantallas con sesion: titulo, menu y contenido. */
export default function Cuenta({
  rol, titulo, texto, children,
}: { rol: Rol; titulo: string; texto?: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="cuenta">
        <div className="container container-narrow">
          <NavCuenta rol={rol} />
          <h1>{titulo}</h1>
          {texto ? <p className="cuenta-texto">{texto}</p> : null}
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
