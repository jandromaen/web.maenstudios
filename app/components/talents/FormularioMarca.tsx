"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { EMAIL_PROJECTS } from "../../site-data";
import { OPCIONES_PLAN, SECTORES_MARCA } from "../../lib/planes-marca";
import { trackEvent } from "../../lib/consent";
import SelectField from "../SelectField";

/**
 * Solicitud de una marca para Maen Talents.
 *
 * El origen es «marcas-talents» y no «talents-marcas» a propósito: el CRM
 * descarta como lead todo lo que empieza por «talents», que son creadores.
 */
export default function FormularioMarca() {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const form = e.currentTarget;
    const d = new FormData(form);
    const campo = (k: string) => String(d.get(k) ?? "").trim();
    setEnviando(true);
    setError("");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: campo("nombre"),
          email: campo("email"),
          telefono: campo("telefono"),
          comentarios: [
            `Marca: ${campo("marca")}`,
            `Instagram o web: ${campo("web") || "Sin indicar"}`,
            `Sector: ${campo("sector") || "Sin indicar"}`,
            `Plan de Maen Talents: ${campo("plan") || "Sin indicar"}`,
            "",
            campo("mensaje"),
          ].join("\n"),
          empresa: campo("empresa"), // honeypot
          origen: "marcas-talents",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error);
      trackEvent("generate_lead", {
        origen: "marcas-talents",
        plan: campo("plan") || "sin indicar",
      });
      form.reset();
      router.push("/gracias");
    } catch (err) {
      setError(
        (err instanceof Error && err.message) ||
          `No hemos podido enviar la solicitud. Escríbenos a ${EMAIL_PROJECTS}.`,
      );
      setEnviando(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={enviar}>
      <div className="form-row">
        <label>
          Nombre de la marca *
          <input name="marca" type="text" placeholder="Tu negocio" autoComplete="organization" required />
        </label>
        <label>
          Instagram o web
          <input name="web" type="text" placeholder="@tumarca" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Tu nombre *
          <input name="nombre" type="text" placeholder="Nombre y apellido" autoComplete="name" required />
        </label>
        <label>
          Teléfono
          <input name="telefono" type="tel" placeholder="+34 600 000 000" autoComplete="tel" />
        </label>
      </div>
      <label>
        Correo electrónico *
        <input name="email" type="email" placeholder="tu@email.com" autoComplete="email" required />
      </label>
      <div className="form-row">
        <SelectField name="sector" label="Sector" placeholder="Selecciona un sector" options={SECTORES_MARCA} />
        <SelectField name="plan" label="Plan" placeholder="Selecciona un plan" options={OPCIONES_PLAN} />
      </div>
      <label>
        Qué te gustaría ofrecer a los creadores
        <textarea name="mensaje" rows={4} placeholder="Una cena para dos, una noche de hotel, una prenda, un tratamiento…" />
      </label>

      <div className="hp-field" aria-hidden="true">
        <label>
          Empresa
          <input name="empresa" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="btn btn-primary" type="submit" disabled={enviando}>
        {enviando ? "Enviando…" : "Pedir mis creadores"}
      </button>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <p className="form-note">
        Al enviar aceptas nuestra <a href="/privacidad">política de privacidad</a>.
      </p>
    </form>
  );
}
