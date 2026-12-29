"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";
import { INCIDENCIAS, nombreIncidencia, type Reputacion as Rep, type Valoracion } from "../../lib/valoraciones";

const ESTADO = { pendiente: "Maen lo está revisando", valida: "Confirmada por Maen", anulada: "Descartada por Maen" };

export function Reputacion({ r }: { r?: Rep }) {
  if (!r || (!r.total && !r.incidencias)) return <span className="reputacion">Sin valoraciones</span>;
  return (
    <span className="reputacion">
      <span aria-hidden="true">★</span> {String(r.media).replace(".", ",")} ({r.total})
      {r.incidencias ? <strong> · {r.incidencias} {r.incidencias === 1 ? "incidencia" : "incidencias"}</strong> : null}
    </span>
  );
}

/** Lo que cada parte ha dicho de una colaboracion, y el hueco para decirlo. */
export default function Valoraciones({
  candidaturaId, autor, lista, aQuien,
}: { candidaturaId: string; autor: "marca" | "creador"; lista: Valoracion[]; aQuien: string }) {
  const mia = lista.find((v) => v.autor === autor);
  const suya = lista.find((v) => v.autor !== autor);
  return (
    <div className="valoraciones">
      {mia ? (
        <p className="form-note">
          Has puesto {mia.estrellas} de 5{mia.incidencia ? ` y avisado de «${nombreIncidencia(mia.incidencia, autor)}». ${ESTADO[mia.estado]}.` : "."}
          {mia.respuesta ? ` Su respuesta: ${mia.respuesta}` : ""}
        </p>
      ) : <Formulario candidaturaId={candidaturaId} autor={autor} aQuien={aQuien} />}
      {suya?.incidencia ? <Aviso v={suya} /> : suya ? <p className="form-note">Te han puesto {suya.estrellas} de 5.{suya.comentario ? ` «${suya.comentario}»` : ""}</p> : null}
    </div>
  );
}

export function Aviso({ v }: { v: Valoracion }) {
  const router = useRouter();
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="aviso-incidencia">
      <strong>Han avisado de una incidencia: {nombreIncidencia(v.incidencia!, v.autor)}</strong>
      <p>{v.comentario}</p>
      <p className="form-note">{ESTADO[v.estado]}.</p>
      {v.respuesta ? <p>Tu respuesta: {v.respuesta}</p> : (
        <form className="form" onSubmit={async (e) => {
          e.preventDefault();
          const { error } = await crearCliente().from("valoraciones").update({ respuesta: texto.trim() }).eq("id", v.id);
          if (error) setError("No se ha podido enviar. Prueba otra vez."); else router.refresh();
        }}>
          <label>Tu versión<textarea required maxLength={1000} value={texto} onChange={(e) => setTexto(e.target.value)} /></label>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <button className="btn btn-primary" type="submit">Responder</button>
        </form>
      )}
    </div>
  );
}

function Formulario({ candidaturaId, autor, aQuien }: { candidaturaId: string; autor: "marca" | "creador"; aQuien: string }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [estrellas, setEstrellas] = useState(0);
  const [incidencia, setIncidencia] = useState("");
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");

  if (!abierto) {
    return <button type="button" className="btn btn-ghost" onClick={() => setAbierto(true)}>Valorar a {aQuien}</button>;
  }
  return (
    <form className="form" onSubmit={async (e) => {
      e.preventDefault();
      if (!estrellas) { setError("Elige cuántas estrellas."); return; }
      const { error } = await crearCliente().from("valoraciones").insert({
        candidatura_id: candidaturaId, autor, estrellas,
        incidencia: incidencia || null, comentario: comentario.trim() || null,
        /* Los pone la base de datos a partir de la colaboracion. */
        creador_id: "00000000-0000-0000-0000-000000000000", marca_clave: "-",
      });
      if (error) setError("No se ha podido enviar. Prueba otra vez."); else router.refresh();
    }}>
      <div className="estrellas" role="radiogroup" aria-label="Estrellas">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={estrellas === n} aria-label={`${n} de 5`}
            className={n <= estrellas ? "activa" : ""} onClick={() => setEstrellas(n)}>★</button>
        ))}
      </div>
      <label>
        ¿Hubo algún problema?
        <select value={incidencia} onChange={(e) => setIncidencia(e.target.value)}>
          <option value="">No, todo bien</option>
          {INCIDENCIAS[autor].map(([k, t]) => <option key={k} value={k}>{t}</option>)}
        </select>
      </label>
      <label>
        {incidencia ? "Qué pasó" : "Comentario (opcional)"}
        <textarea value={comentario} required={Boolean(incidencia)} minLength={incidencia ? 10 : undefined} maxLength={1000}
          onChange={(e) => setComentario(e.target.value)} />
      </label>
      <p className="form-note">
        {incidencia ? "Maen lo revisa antes de que cuente, y la otra parte lo leerá y podrá responder." : "La otra parte verá tu valoración."}
      </p>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      <button className="btn btn-primary" type="submit">Enviar valoración</button>
    </form>
  );
}
