"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";

export type Accion = { texto: string; cambio: Record<string, unknown>; principal?: boolean };

/**
 * Botones que cambian una fila con la sesion de quien pulsa.
 *
 * Que cambios valen lo decide la base de datos (RLS y los triggers
 * «_protege»), no esta pantalla: aqui solo se ofrecen los que tienen sentido.
 */
export default function Acciones({
  tabla, id, acciones,
}: { tabla: "candidaturas" | "anuncios" | "creadores" | "valoraciones"; id: string; acciones: Accion[] }) {
  const router = useRouter();
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");

  async function aplicar(cambio: Record<string, unknown>) {
    setOcupado(true);
    setError("");
    const { data, error } = await crearCliente().from(tabla).update(cambio).eq("id", id).select("id");
    if (error || !data?.length) {
      setError(error?.code === "P0001" ? "Ya están cubiertas todas las plazas." : "No se ha podido guardar. Recarga la página y prueba otra vez.");
    } else {
      router.refresh();
    }
    setOcupado(false);
  }

  return (
    <>
      <div className="cuenta-acciones">
        {acciones.map((a) => (
          <button key={a.texto} type="button" disabled={ocupado}
            className={`btn ${a.principal ? "btn-primary" : "btn-ghost"}`} onClick={() => aplicar(a.cambio)}>
            {a.texto}
          </button>
        ))}
      </div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
    </>
  );
}
