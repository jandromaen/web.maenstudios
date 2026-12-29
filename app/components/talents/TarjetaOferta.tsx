import type { Oferta } from "../../lib/ofertas";
import { compacto, fecha } from "../../lib/ofertas";
import type { Reputacion as Rep } from "../../lib/valoraciones";
import { Reputacion } from "./Valoraciones";

export function Plazas({ total, cubiertas }: { total: number; cubiertas: number }) {
  const libres = Math.max(total - cubiertas, 0);
  return (
    <div className="plazas">
      <div className="plazas-barra" aria-hidden="true">
        <span style={{ width: `${Math.min((cubiertas / total) * 100, 100)}%` }} />
      </div>
      <strong>{libres === 0 ? "Plazas cubiertas" : `${libres === 1 ? "Queda" : "Quedan"} ${libres} de ${total}`}</strong>
    </div>
  );
}

export default function TarjetaOferta({ o, reputacion, children }: { o: Oferta; reputacion?: Rep; children?: React.ReactNode }) {
  return (
    <article className="oferta">
      <div className="oferta-cabecera">
        <span>{o.marca_nombre ?? "Marca"}{o.ciudad ? ` · ${o.ciudad}` : ""}</span>
        <span className="tag-pill">{o.tipo === "pagada" ? "Pagada" : "Intercambio"}</span>
      </div>
      <Reputacion r={reputacion} />
      <h2>{o.titulo}</h2>
      <p>{o.descripcion}</p>
      <dl className="oferta-datos">
        {o.ofrece ? <div><dt>Recibes</dt><dd>{o.ofrece}</dd></div> : null}
        {o.pide ? <div><dt>Publicas</dt><dd>{o.pide}</dd></div> : null}
        {o.tipo === "pagada" && o.presupuesto_desde ? <div><dt>Pago</dt><dd>{o.presupuesto_desde} € por creador</dd></div> : null}
        {o.seguidores_min ? <div><dt>Seguidores</dt><dd>Desde {compacto(o.seguidores_min)}</dd></div> : null}
        {o.plazo ? <div><dt>Hasta</dt><dd>{fecha(o.plazo)}</dd></div> : null}
      </dl>
      <Plazas total={o.plazas} cubiertas={o.plazas_cubiertas} />
      {children}
    </article>
  );
}
