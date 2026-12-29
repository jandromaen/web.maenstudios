"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";
import { SECTORES } from "../../lib/talents";

/**
 * Pedir creadores. La usan la marca (queda en revision) y Maen (se abre ya,
 * tambien para marcas que no tienen cuenta).
 */
export default function NuevaOferta({
  marcaId, equipo = false, marcas = [],
}: { marcaId?: string; equipo?: boolean; marcas?: { id: string; empresa: string }[] }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [tipo, setTipo] = useState("intercambio");
  const [cliente, setCliente] = useState("");
  const [sectores, setSectores] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (!abierto) {
    return (
      <button type="button" className="btn btn-primary cuenta-nueva" onClick={() => setAbierto(true)}>
        {equipo ? "Publicar una oferta" : "Pedir creadores"}
      </button>
    );
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const t = (k: string) => String(d.get(k) ?? "").trim() || null;
    const n = (k: string) => (t(k) ? Number(t(k)) : null);
    const deCliente = marcas.find((m) => m.id === cliente);
    setEnviando(true);
    setError("");
    const { error } = await crearCliente().from("anuncios").insert({
      marca_id: equipo ? (deCliente?.id ?? null) : marcaId,
      marca_nombre: equipo ? (deCliente?.empresa ?? t("marca_nombre")) : null,
      titulo: t("titulo"), descripcion: t("descripcion"), ciudad: t("ciudad"),
      plazas: n("plazas") ?? 5, tipo, ofrece: t("ofrece"), pide: t("pide"),
      seguidores_min: n("seguidores_min"),
      presupuesto_desde: tipo === "pagada" ? n("presupuesto") : null,
      plazo: t("plazo"), sectores,
      ...(equipo ? { estado: "abierto" } : {}),
    });
    setEnviando(false);
    if (error) { setError("No se ha podido guardar. Revisa los datos y prueba otra vez."); return; }
    setAbierto(false);
    setSectores([]);
    router.refresh();
  }

  return (
    <form className="form cuenta-caja" onSubmit={enviar}>
      <h2>{equipo ? "Nueva oferta" : "¿Qué necesitas?"}</h2>
      {equipo ? (
        <div className="form-row">
          <label>
            Marca con cuenta
            <select value={cliente} onChange={(e) => setCliente(e.target.value)}>
              <option value="">No tiene cuenta</option>
              {marcas.map((m) => <option key={m.id} value={m.id}>{m.empresa}</option>)}
            </select>
          </label>
          {cliente ? null : <label>Nombre de la marca<input name="marca_nombre" required /></label>}
        </div>
      ) : null}
      <label>Título<input name="titulo" required maxLength={90} placeholder="Ven a probar nuestra carta de invierno" /></label>
      <div className="form-row">
        <label>Cuántos creadores<input name="plazas" type="number" min={1} max={100} defaultValue={5} required /></label>
        <label>Ciudad<input name="ciudad" placeholder="Barcelona" /></label>
      </div>
      <label>De qué va<textarea name="descripcion" required placeholder="Cuéntales qué es la marca y qué buscas." /></label>
      <div className="form-row">
        <label>
          Tipo
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="intercambio">Intercambio</option>
            <option value="pagada">Pagada</option>
          </select>
        </label>
        {tipo === "pagada" ? <label>Pago por creador (€)<input name="presupuesto" type="number" min={1} required /></label> : null}
      </div>
      <div className="form-row">
        <label>Qué reciben<input name="ofrece" required placeholder="Cena para dos" /></label>
        <label>Qué publican<input name="pide" required placeholder="1 Reel y 3 stories" /></label>
      </div>
      <div className="form-row">
        <label>Seguidores mínimos (opcional)<input name="seguidores_min" type="number" min={0} /></label>
        <label>Fecha límite (opcional)<input name="plazo" type="date" /></label>
      </div>
      <fieldset className="cuenta-sectores">
        <legend>Temáticas</legend>
        {SECTORES.map((s) => (
          <button key={s} type="button" aria-pressed={sectores.includes(s)}
            onClick={() => setSectores(sectores.includes(s) ? sectores.filter((x) => x !== s) : [...sectores, s])}>{s}</button>
        ))}
      </fieldset>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <div className="cuenta-acciones">
        <button className="btn btn-primary" type="submit" disabled={enviando}>{equipo ? "Publicar" : "Enviar a Maen"}</button>
        <button className="btn btn-ghost" type="button" onClick={() => setAbierto(false)}>Cancelar</button>
      </div>
    </form>
  );
}
