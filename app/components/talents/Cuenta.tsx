import { cuentaActual, type Rol } from "../../lib/cuenta";
import CambiarVista from "./CambiarVista";
import NavCuenta from "./NavCuenta";

/** El marco de todas las pantallas con sesion: titulo, menu y contenido. */
export default async function Cuenta({
  rol, titulo, texto, children,
}: { rol: Rol; titulo: string; texto?: string; children: React.ReactNode }) {
  const cuenta = await cuentaActual();
  return (
    <>
      <main className="cuenta">
        <div className="container container-narrow">
          {cuenta?.esEquipo ? <CambiarVista actual={rol} /> : null}
          <NavCuenta rol={rol} />
          <h1>{titulo}</h1>
          {texto ? <p className="cuenta-texto">{texto}</p> : null}
          {children}
        </div>
      </main>
    </>
  );
}
