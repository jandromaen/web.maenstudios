"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";

/** El creador pega el enlace de lo que ha publicado y Maen lo comprueba. */
export default function EnviarPublicacion({ id }: { id: string }) {
  const router = useRouter();
  const [enlace, setEnlace] = useState("");
  const [error, setError] = useState("");
  return (
    <form className="form" onSubmit={async (e) => {
      e.preventDefault();
      setError("");
      const { error } = await crearCliente().from("candidaturas")
        .update({ estado: "publicada", enlace_publicado: enlace.trim() }).eq("id", id);
      if (error) setError("No se ha podido enviar. Revisa que el enlace empiece por https://");
      else router.refresh();
    }}>
      <label>
        Enlace de tu publicación
        <input type="url" required pattern="https://.*" value={enlace} placeholder="https://www.instagram.com/reel/…"
          onChange={(e) => setEnlace(e.target.value)} />
      </label>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button className="btn btn-primary" type="submit">Ya lo he publicado</button>
    </form>
  );
}
