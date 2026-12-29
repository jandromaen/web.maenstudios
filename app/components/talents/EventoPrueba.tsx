"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";

/** Monta o borra el ensayo completo con la cuenta de quien ha entrado. */
export default function EventoPrueba({ hay }: { hay: boolean }) {
  const router = useRouter();
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");
  async function pedir(funcion: "prueba_crea" | "prueba_borra") {
    setOcupado(true);
    setError("");
    const { error } = await crearCliente().rpc(funcion);
    setOcupado(false);
    if (error) setError("No se ha podido. Prueba otra vez."); else router.refresh();
  }
  return (
    <div className="cuenta-caja">
      <h2>Evento de prueba</h2>
      <p>
        {hay
          ? "Cambia arriba a Creador o a Marca para probar cada parte. Solo lo ves tú."
          : "Crea ofertas y valoraciones de ejemplo para probar la web como creador y como marca. Solo las ves tú."}
      </p>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <div className="cuenta-acciones">
        <button className="btn btn-ghost" type="button" disabled={ocupado} onClick={() => pedir("prueba_crea")}>{hay ? "Empezar de cero" : "Crear evento de prueba"}</button>
        {hay ? <button className="btn btn-ghost" type="button" disabled={ocupado} onClick={() => pedir("prueba_borra")}>Borrar</button> : null}
      </div>
    </div>
  );
}
