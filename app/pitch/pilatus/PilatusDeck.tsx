"use client";

import LazyVideo from "../../components/LazyVideo";
import Visor, { useArrastreDeReels, type Diapo } from "../Visor";
import type { Client } from "../../clients";
import {
  DESGLOSE_ESTRATEGICO,
  DESGLOSE_MAEN,
  ESTRATEGICO,
  FUERA,
  MAEN,
  METODO_ESTRATEGICO,
  METODO_MAEN,
  NOSOTROS,
  VOSOTROS,
} from "./propuesta";

/**
 * Propuestas para Pilatus (mochilas y accesorios). Una presentación por plan,
 * con el mismo componente:
 * - plan="maen": el Planning Maen de siempre (/pitch/pilatus).
 * - plan="estrategico": ponemos la estrategia y ellos ejecutan
 *   (/pitch/pilatus-estrategico). Sin nada de rodaje nuestro.
 */

/* En es-ES las cifras de cuatro dígitos no llevan punto («2500»); en un
   presupuesto se lee mejor «2.500». */
const euros = (n: number) =>
  n.toLocaleString("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions);

type Linea = {
  readonly concepto: string;
  readonly importe: number;
  readonly horas: number;
  readonly perfil: string;
};

function Precio({
  kicker,
  precio,
  horas,
  permanencia,
  desglose,
  extra,
}: {
  kicker: string;
  precio: number;
  horas: number;
  permanencia: number;
  desglose: readonly Linea[];
  extra?: { dt: string; dd: string };
}) {
  return (
    <div className="dk-centro dk-centro--ancho">
      <p className="dk-kicker">{kicker}</p>
      <div className="dk-precio-grid">
        <div>
          <div className="dk-cifra">
            {euros(precio)}
            <span className="dk-eur">€</span>
          </div>
          <p className="dk-mes-lbl">al mes + IVA</p>
          <dl className="dk-precio-datos">
            <div>
              <dt>Compromiso</dt>
              <dd>{permanencia} meses</dd>
            </div>
            <div>
              <dt>Después</dt>
              <dd>Mes a mes</dd>
            </div>
            {extra && (
              <div className="dk-opcional">
                <dt>{extra.dt}</dt>
                <dd>{extra.dd}</dd>
              </div>
            )}
          </dl>
        </div>
        <div>
          <h3 className="dk-desglose-tit">Qué estáis pagando cada mes</h3>
          <ul className="dk-desglose">
            {desglose.map((l) => (
              <li key={l.concepto}>
                <div>
                  <strong>{l.concepto}</strong>
                  <span>
                    {l.horas} h · {l.perfil}
                  </span>
                </div>
                <b>{euros(l.importe)} €</b>
              </li>
            ))}
            <li className="dk-desglose-total">
              <div>
                <strong>Total mensual</strong>
                <span>{horas} h de trabajo al mes</span>
              </div>
              <b>{euros(precio)} €</b>
            </li>
          </ul>
        </div>
      </div>
      <p className="dk-pie">Precios sin IVA.</p>
    </div>
  );
}

function Fases({ fases }: { fases: { nombre: string; resumen: string }[] }) {
  return (
    <ol className="dk-fases">
      {fases.map((f, i) => (
        <li key={f.nombre}>
          <span className="dk-fase-num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{f.nombre}</h3>
            <p>{f.resumen}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function PilatusDeck({
  plan,
  muestra,
  portada,
}: {
  plan: "maen" | "estrategico";
  muestra: Client[];
  portada: Client[];
}) {
  const esMaen = plan === "maen";
  const cogerReel = useArrastreDeReels();

  const diapos: Diapo[] = [
    {
      id: "portada",
      titulo: "Portada",
      render: () => (
        <div className="dk-portada">
          <div>
            <p className="dk-kicker">Propuesta para Pilatus</p>
            {esMaen ? (
              <h1>
                <span>Planning</span>
                <span>Maen</span>
                <span className="dk-tenue">lo hacemos todo</span>
              </h1>
            ) : (
              <h1>
                <span>Planning</span>
                <span>Estratégico</span>
                <span className="dk-tenue">vosotros ejecutáis</span>
              </h1>
            )}
            <p className="dk-lead">
              {esMaen
                ? "Hola equipo de Pilatus. Esta es la opción completa: estrategia, rodaje, edición, calendario y publicación, todo hecho por nosotros."
                : "Hola equipo de Pilatus. Esta es la opción estratégica: nosotros decidimos qué contar y cómo, y vosotros lo grabáis, editáis y publicáis."}
            </p>
          </div>
          <div className="dk-baraja" aria-hidden="true">
            {portada.map((c, i) => (
              <div
                className="dk-baraja-reel"
                key={c.slug}
                data-pos={i}
                onPointerDown={cogerReel}
              >
                <div className="dk-reel">
                  <LazyVideo src={c.previewVideo!} poster={c.poster} priority />
                </div>
              </div>
            ))}
            <span className="dk-baraja-pista">Arrástralos ✦</span>
          </div>
        </div>
      ),
    },
    {
      id: "porque",
      titulo: "Por qué importa",
      render: () => (
        <div className="dk-manifiesto">
          <p className="dk-manifiesto-txt">
            Una mochila no se vende{" "}
            <span className="dk-tenue">sobre un fondo blanco</span>.
          </p>
          <p className="dk-manifiesto-txt">
            Se vende en el metro a las ocho, en el gimnasio a las siete y en la
            cola del embarque.
          </p>
          <p className="dk-manifiesto-txt dk-manifiesto-txt--fuerte">
            Queremos que vuestro contenido viva justo ahí.
          </p>
          <p className="dk-pie">
            Designed for work. Built for more. La frase ya la tenéis; lo que
            falta es enseñarla cada semana.
          </p>
        </div>
      ),
    },
    {
      id: "maen-cifras",
      titulo: "Planning Maen en cifras",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{MAEN.nombre}</p>
          <h2>Vuestro mes, en cuatro cifras</h2>
          <div className="dk-cifras">
            <div className="dk-cifra-grande">
              <strong>{MAEN.reelsSemana}</strong>
              <span className="dk-cifra-que">reels cada semana</span>
              <span className="dk-cifra-nota">
                {MAEN.reelsMes} al mes, sin semanas en blanco
              </span>
            </div>
            <div>
              <strong>{MAEN.postsSemana}</strong>
              <span className="dk-cifra-que">carruseles o fotos por semana</span>
              <span className="dk-cifra-nota">
                Más {MAEN.storiesSemana} stories semanales
              </span>
            </div>
            <div>
              <strong>2</strong>
              <span className="dk-cifra-que">canales gestionados</span>
              <span className="dk-cifra-nota">Instagram y TikTok</span>
            </div>
            <div className="dk-cifra-destacada">
              <strong>{MAEN.sesionesMes}</strong>
              <span className="dk-cifra-que">rodaje de foto y vídeo al mes</span>
              <span className="dk-cifra-nota">
                {MAEN.horasRodaje} horas en Madrid, rodado y editado por nosotros
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "trabajo",
      titulo: "Esto es lo que producimos",
      render: () => (
        <div className="dk-trabajo">
          <div className="dk-trabajo-txt">
            <h2>Esto es lo que producimos</h2>
            <p className="dk-pie">
              Producto, moda y complementos. El oficio es el mismo con una
              mochila: producto de cerca, en uso y con algo que contar.
            </p>
          </div>
          <div className="dk-reels dk-reels--seis">
            {muestra.map((c) => (
              <figure className="dk-reel-item" key={c.slug}>
                <div className="dk-reel">
                  <LazyVideo src={c.previewVideo!} poster={c.poster} />
                </div>
                <figcaption>{c.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "maen-metodo",
      titulo: "Planning Maen: el método",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{MAEN.nombre}</p>
          <h2>Cómo trabajamos, cada mes</h2>
          <p className="dk-sub">
            Cinco fases, siempre las mismas. Vosotros solo entráis en el
            briefing y en el rodaje.
          </p>
          <Fases fases={METODO_MAEN} />
        </div>
      ),
    },
    {
      id: "maen-precio",
      titulo: "Planning Maen: el precio",
      render: () => (
        <Precio
          kicker={MAEN.nombre}
          precio={MAEN.precioMes}
          horas={MAEN.horasNuestras}
          permanencia={MAEN.permanencia}
          desglose={DESGLOSE_MAEN}
        />
      ),
    },
    {
      id: "estrategico-reparto",
      titulo: "Planning Estratégico: quién hace qué",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{ESTRATEGICO.nombre}</p>
          <h2>Quién hace qué</h2>
          <div className="dk-dos dk-dos--iguales">
            <div>
              <p className="dk-si">Nosotros</p>
              <ul className="dk-lista dk-lista--compacta">
                {NOSOTROS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="dk-si">Vosotros</p>
              <ul className="dk-lista dk-lista--compacta">
                {VOSOTROS.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "estrategico-metodo",
      titulo: "Planning Estratégico: el método",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{ESTRATEGICO.nombre}</p>
          <h2>Cómo trabajamos, cada mes</h2>
          <p className="dk-sub">
            Vosotros ponéis las manos; nosotros, el criterio de qué grabar y por
            qué.
          </p>
          <Fases fases={METODO_ESTRATEGICO} />
        </div>
      ),
    },
    {
      id: "estrategico-precio",
      titulo: "Planning Estratégico: el precio",
      render: () => (
        <Precio
          kicker={ESTRATEGICO.nombre}
          precio={ESTRATEGICO.precioMes}
          horas={ESTRATEGICO.horasNuestras}
          permanencia={ESTRATEGICO.permanencia}
          desglose={DESGLOSE_ESTRATEGICO}
        />
      ),
    },
    {
      id: "fuera",
      titulo: "Lo que no incluye",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <h2>Lo que no incluye, dicho claro</h2>
          <div className="dk-dudas">
            {FUERA.map((f) => (
              <div key={f.que}>
                <h3>{f.que}</h3>
                <p>{f.porque}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "cierre",
      titulo: "El siguiente paso",
      render: () => (
        <div className="dk-cierre">
          <h2>
            {esMaen ? "Cerramos el briefing" : "Cerramos fecha"}
            <span className="dk-tenue">
              {esMaen ? " y fijamos el primer rodaje" : " y arrancamos con la auditoría"}
            </span>
          </h2>
          <p className="dk-parrafo">
            {esMaen
              ? "El primer mes revisamos vuestras cuentas, cerramos los pilares de contenido y rodamos. A partir de ahí, cada mes igual."
              : "El primer mes revisamos vuestras cuentas, cerramos los pilares de contenido y os entregamos el primer plan, listo para grabar."}
          </p>
          <p className="dk-firma">
            Maen Studios · Barcelona y Madrid · jandro@maenstudios.com
          </p>
        </div>
      ),
    },
  ];

  const SOLO_MAEN = ["maen-cifras", "maen-metodo", "maen-precio"];
  const SOLO_ESTR = ["estrategico-reparto", "estrategico-metodo", "estrategico-precio"];
  const visibles = diapos.filter((d) =>
    esMaen ? !SOLO_ESTR.includes(d.id) : !SOLO_MAEN.includes(d.id),
  );

  return (
    <Visor
      marca="Maen × Pilatus"
      diapos={visibles}
      precargar={muestra.map((c) => c.previewVideo!)}
    />
  );
}
