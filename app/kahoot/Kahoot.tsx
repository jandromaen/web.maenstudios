"use client";

import { useEffect, useRef } from "react";
import { crearCliente } from "../lib/supabase/cliente";

/**
 * Maen Kahoot: juego de preguntas para la cena de empresa.
 *
 * La lógica vive en /public/kahoot (juego.js y preguntas.js) como JavaScript
 * plano, para poder cambiar preguntas sin tocar React. Este componente solo
 * monta el canal en directo y carga esos ficheros.
 *
 * El directo va por Supabase Realtime (broadcast + presence), sin tablas: nada
 * se guarda en la base de datos. La pantalla manda el estado completo cada 2 s
 * y los móviles mandan su respuesta.
 */
type Fn = (d: unknown) => void;

export default function Kahoot({ rol }: { rol: "pantalla" | "movil" }) {
  const hecho = useRef(false);

  useEffect(() => {
    if (hecho.current) return;
    hecho.current = true;

    const w = window as unknown as Record<string, unknown>;
    w.MAEN_ROL = rol;

    let room: Record<string, unknown> | null = null;
    try {
      const sb = crearCliente();
      const yo = Math.random().toString(36).slice(2, 10);
      const ch = sb.channel("maenhoot-cena-2026", {
        config: { broadcast: { self: false }, presence: { key: yo } },
      });
      const oyentes: Record<string, Fn[]> = {};
      const alCambiarGente: Array<() => void> = [];
      const alConectar: Array<() => void> = [];
      let conectado = false;
      let presencia: Record<string, unknown> | null = null;

      for (const ev of ["state", "ans", "hola"]) {
        ch.on("broadcast", { event: ev }, ({ payload }) => {
          (oyentes[ev] || []).forEach((f) => f(payload));
        });
      }
      ch.on("presence", { event: "sync" }, () => alCambiarGente.forEach((f) => f()));

      ch.subscribe((estado) => {
        if (estado === "SUBSCRIBED") {
          conectado = true;
          if (presencia) ch.track(presencia);
          alConectar.forEach((f) => f());
          alCambiarGente.forEach((f) => f());
        } else if (estado === "CLOSED" || estado === "CHANNEL_ERROR" || estado === "TIMED_OUT") {
          conectado = false;
        }
      });

      room = {
        emit: (ev: string, data: unknown) => {
          if (conectado) ch.send({ type: "broadcast", event: ev, payload: data });
        },
        on: (ev: string, f: Fn) => {
          (oyentes[ev] ||= []).push(f);
        },
        track: (p: Record<string, unknown>) => {
          presencia = p;
          if (conectado) ch.track(p);
        },
        people: () =>
          Object.values(ch.presenceState()).map(
            (arr) => (arr as unknown as Record<string, unknown>[])[0] || {},
          ),
        onPeople: (f: () => void) => alCambiarGente.push(f),
        onReady: (f: () => void) => (conectado ? f() : alConectar.push(f)),
        connected: () => conectado,
      };
    } catch {
      room = null;
    }
    w.MAEN_ROOM = room;

    const cargar = (src: string) =>
      new Promise<void>((ok) => {
        const s = document.createElement("script");
        s.src = `${src}?v=${Date.now()}`;
        s.onload = () => ok();
        s.onerror = () => ok();
        document.body.appendChild(s);
      });
    cargar("/kahoot/preguntas.js").then(() => cargar("/kahoot/juego.js"));
  }, [rol]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/kahoot/juego.css" />
      <div id="maenhoot">
        <div id="mh-app">
          <p style={{ color: "#c9bde8" }}>Cargando…</p>
        </div>
      </div>
    </>
  );
}
