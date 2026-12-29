"use client";

import { useEffect, useState } from "react";
import { COOKIE_CONSENT_KEY } from "../../lib/consent";
import { incrustar, urlDeFoto, type Trabajo } from "../../lib/talents";

/**
 * Una pieza del portfolio, vista sin salir de la ficha.
 *
 * Lo subido sale de nuestro almacenamiento. Los reels los sirve su red dentro
 * de un marco, y esa red pone sus cookies: si no se han aceptado, se pide un
 * toque antes de cargarla.
 */
export default function Obra({ t, nombre }: { t: Trabajo; nombre: string }) {
  const [ver, setVer] = useState(false);
  const marco = t.tipo === "enlace" ? incrustar(t.url) : null;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(COOKIE_CONSENT_KEY) === "1") setVer(true);
    } catch {
      /* sin almacenamiento: se queda en el toque */
    }
  }, []);

  const pie = t.titulo ?? t.marca;
  const alt = `Trabajo de ${nombre}${t.marca ? ` para ${t.marca}` : ""}`;
  let pieza: React.ReactNode = null;
  if (t.tipo === "foto") {
    // eslint-disable-next-line @next/next/no-img-element
    pieza = <img src={urlDeFoto(t.url) ?? ""} alt={alt} loading="lazy" decoding="async" />;
  } else if (t.tipo === "video") {
    pieza = <video src={urlDeFoto(t.url) ?? ""} poster={urlDeFoto(t.miniatura ?? null) ?? undefined} controls playsInline preload="none" aria-label={alt} />;
  } else if (marco && ver) {
    pieza = <iframe src={marco.src} title={alt} loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen scrolling="no" />;
  } else if (marco) {
    pieza = (
      <button type="button" onClick={() => setVer(true)}>
        <span aria-hidden="true">▶</span>
        Ver {marco.red === "TikTok" ? "TikTok" : "reel"}
        <small>Se abre aquí. {marco.red} usa cookies.</small>
      </button>
    );
  }
  if (!pieza) return null;
  return (
    <figure className={`obra obra--${t.tipo}`}>
      <div>{pieza}</div>
      {pie ? <figcaption>{pie}</figcaption> : null}
    </figure>
  );
}
