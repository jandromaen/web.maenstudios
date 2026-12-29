"use client";

import type { Rol } from "../../lib/cuenta";

const VISTAS: [Rol, string][] = [["equipo", "Maen"], ["creador", "Creador"], ["marca", "Marca"]];

/** Solo para el equipo: ver la cuenta como la ve cada parte. */
export default function CambiarVista({ actual }: { actual: Rol }) {
  return (
    <div className="cambiar-vista" role="group" aria-label="Ver la cuenta como">
      <span>Ver como</span>
      {VISTAS.map(([rol, nombre]) => (
        <button key={rol} type="button" aria-pressed={rol === actual} onClick={() => {
          document.cookie = `talents_vista=${rol}; path=/talents; max-age=31536000; samesite=lax`;
          /* Carga entera a proposito: lo que Next tenga guardado es de la otra vista. */
          window.location.assign("/talents/cuenta");
        }}>{nombre}</button>
      ))}
    </div>
  );
}
