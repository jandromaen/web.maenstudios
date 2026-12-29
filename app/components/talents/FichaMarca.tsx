"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";

export type Marca = { empresa: string; web: string | null; telefono: string | null };

export default function FichaMarca({ id, email, inicial }: { id: string; email: string; inicial: Marca | null }) {
  const router = useRouter();
  const [mensaje, setMensaje] = useState("");
  return (
    <form className="form cuenta-caja" onSubmit={async (e) => {
      e.preventDefault();
      const d = new FormData(e.currentTarget);
      const t = (k: string) => String(d.get(k) ?? "").trim() || null;
      const { error } = await crearCliente().from("marcas")
        .upsert({ id, email, empresa: t("empresa"), web: t("web"), telefono: t("telefono") });
      setMensaje(error ? "No se ha podido guardar. Prueba otra vez." : "Guardado.");
      if (!error && !inicial) {
        /* Marca nueva: avisa por correo y entra en el CRM como cualquier lead.
           El origen no empieza por «talents» porque eso el CRM lo descarta. */
        await fetch("/api/contacto", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: t("empresa"), email, telefono: t("telefono"), origen: "marcas-talents",
            comentarios: `Marca nueva en Maen Talents.\nInstagram o web: ${t("web") ?? "Sin indicar"}`,
          }),
        }).catch(() => {});
      }
      if (!error) router.refresh();
    }}>
      <h2>{inicial ? "Datos de la marca" : "Empecemos por tu marca"}</h2>
      <label>Nombre de la marca<input name="empresa" required defaultValue={inicial?.empresa ?? ""} /></label>
      <div className="form-row">
        <label>Instagram o web<input name="web" defaultValue={inicial?.web ?? ""} /></label>
        <label>Teléfono<input name="telefono" type="tel" defaultValue={inicial?.telefono ?? ""} /></label>
      </div>
      <button className={`btn ${inicial ? "btn-ghost" : "btn-primary"}`} type="submit">Guardar</button>
      {mensaje ? <p className="form-status" role="status">{mensaje}</p> : null}
    </form>
  );
}
