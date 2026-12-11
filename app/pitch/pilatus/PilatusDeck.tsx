"use client";

import LazyVideo from "../../components/LazyVideo";
import Visor, { useArrastreDeReels, type Diapo } from "../Visor";
import type { Client } from "../../clients";
import {
  CAMBIO,
  ENTREGABLES_ESTRATEGICO,
  EQUIPO_MAEN,
  FORMATOS,
  FORTALEZAS,
  HOY,
  INSIGHT,
  OBJETIVOS,
  PILARES,
  RETOS,
  SEMANA,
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
                ? "Hola equipo de Pilatus. Esta es nuestra propuesta para cambiar cómo se cuenta Pilatus en redes: diagnóstico, estrategia nueva y un equipo que lo produce y publica todo in house."
                : "Hola equipo de Pilatus. Esta es nuestra propuesta para cambiar cómo se cuenta Pilatus en redes: diagnóstico y estrategia nueva, y vuestro equipo la ejecuta con nuestro plan."}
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
      id: "diagnostico",
      titulo: "Pilatus hoy",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">01 · Diagnóstico</p>
          <h2>Pilatus hoy, en cuatro cifras</h2>
          <div className="dk-cifras dk-cifras--largas">
            {HOY.map((h, i) => (
              <div
                key={h.que}
                className={i === 0 ? "dk-cifra-grande" : i === 3 ? "dk-cifra-destacada" : undefined}
              >
                <strong>{h.cifra}</strong>
                <span className="dk-cifra-que">{h.que}</span>
                <span className="dk-cifra-nota">{h.nota}</span>
              </div>
            ))}
          </div>
          <p className="dk-pie">
            Revisado en @pilatusbrand en diciembre de 2026. Una marca con base,
            imagen y comunidad; lo que falta es que el contenido trabaje igual
            de bien que el producto.
          </p>
        </div>
      ),
    },
    {
      id: "fortalezas",
      titulo: "Lo que ya tenéis",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">01 · Diagnóstico</p>
          <h2>Lo que ya tenéis</h2>
          <div className="dk-dudas">
            {FORTALEZAS.map((f) => (
              <div key={f.titulo}>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "retos",
      titulo: "Lo que os está frenando",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">01 · Diagnóstico</p>
          <h2>Lo que os está frenando</h2>
          <div className="dk-dudas">
            {RETOS.map((f) => (
              <div key={f.titulo}>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "insight",
      titulo: "La idea",
      render: () => (
        <div className="dk-insight">
          <p className="dk-kicker">02 · Estrategia</p>
          <p className="dk-insight-antes">{INSIGHT.antes}</p>
          <p className="dk-insight-despues">{INSIGHT.despues}</p>
          <p className="dk-pie">
            Todo lo que viene después sale de esta frase: qué se graba, dónde,
            con quién y en qué orden.
          </p>
        </div>
      ),
    },
    {
      id: "cambio",
      titulo: "El cambio",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">02 · Estrategia</p>
          <h2>De dónde partimos y a dónde vamos</h2>
          <ul className="dk-cambio">
            {CAMBIO.map((c) => (
              <li key={c.de}>
                <span className="dk-cambio-de">{c.de}</span>
                <span className="dk-cambio-flecha">→</span>
                <span className="dk-cambio-a">{c.a}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "pilares",
      titulo: "Los pilares",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">03 · Contenido</p>
          <h2>Cuatro pilares, una sola mochila</h2>
          <div className="dk-mes">
            {PILARES.map((p) => (
              <div key={p.tag}>
                <span className="dk-tag">{p.tag}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
          <p className="dk-pie">
            Los tres primeros son vuestra frase: designed for work, built for
            more. El cuarto le da al regalo corporativo un sitio propio.
          </p>
        </div>
      ),
    },
    {
      id: "formatos",
      titulo: "Los formatos",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">03 · Contenido</p>
          <h2>Series que la gente espera</h2>
          <p className="dk-sub">
            Formatos fijos que se repiten. Así se gana alcance sin sorteos: el
            que ve uno quiere ver el siguiente.
          </p>
          <div className="dk-mes dk-mes--cinco">
            {FORMATOS.map((f, i) => (
              <div key={f.nombre}>
                <span className="dk-sem">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.nombre}</h3>
                <p>{f.texto}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "semana",
      titulo: "La semana tipo",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">03 · Contenido</p>
          <h2>Así se ve una semana</h2>
          <div className="dk-mes">
            {SEMANA.map((d) => (
              <div key={d.dia}>
                <span className="dk-tag">{d.tipo}</span>
                <h3>{d.dia}</h3>
                <p>{d.texto}</p>
              </div>
            ))}
          </div>
          <p className="dk-pie">
            Dos reels y dos carruseles por semana, más stories, en Instagram y
            TikTok. {esMaen ? "Lo producimos y publicamos nosotros." : "Os lo dejamos guionizado; lo producís y publicáis vosotros."}
          </p>
        </div>
      ),
    },
    {
      id: "objetivos",
      titulo: "Qué medimos",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">03 · Contenido</p>
          <h2>Qué medimos cada mes</h2>
          <div className="dk-dudas">
            {OBJETIVOS.map((o) => (
              <div key={o.que}>
                <h3>{o.que}</h3>
                <p>{o.texto}</p>
              </div>
            ))}
          </div>
          <p className="dk-pie">
            Los seguidores llegan solos cuando estas cuatro suben. Por eso no
            los ponemos como objetivo.
          </p>
        </div>
      ),
    },
    {
      id: "ruta",
      titulo: "Los primeros 90 días",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">04 · El plan</p>
          <h2>Los primeros 90 días</h2>
          <div className="dk-mes dk-mes--tres">
            {(esMaen
              ? [
                  { m: "Mes 1", t: "Auditoría y primer rodaje", p: "Revisamos las cuentas, cerramos pilares y tono, y rodamos las primeras series en Madrid." },
                  { m: "Mes 2", t: "Las series en marcha", p: "De 8 a 22, Qué llevo en la mochila y Built for more salen cada semana. Primer informe con datos." },
                  { m: "Mes 3", t: "Doblamos lo que funciona", p: "Más de lo que se guarda y se comparte, fuera lo que no. Arranca el pilar Business." },
                ]
              : [
                  { m: "Mes 1", t: "Auditoría y primer plan", p: "Revisamos las cuentas, cerramos pilares y tono y os entregamos los primeros 8 guiones." },
                  { m: "Mes 2", t: "Vuestro equipo graba las series", p: "Con revisión semanal de cada pieza antes de publicarla. Primer informe con datos." },
                  { m: "Mes 3", t: "Ajustamos con datos", p: "Más de lo que se guarda y se comparte, fuera lo que no. Arranca el pilar Business." },
                ]
            ).map((r) => (
              <div key={r.m}>
                <span className="dk-sem">{r.m}</span>
                <h3>{r.t}</h3>
                <p>{r.p}</p>
              </div>
            ))}
          </div>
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
      id: "maen-equipo",
      titulo: "Vuestro equipo",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{MAEN.nombre}</p>
          <h2>Cuatro personas, todo in house</h2>
          <p className="dk-sub">
            Cuatro oficios distintos y un solo equipo, de la idea a la
            publicación.
          </p>
          <div className="dk-equipo">
            {EQUIPO_MAEN.map((m) => (
              <div key={m.rol}>
                <h3>{m.rol}</h3>
                <p>{m.hace}</p>
              </div>
            ))}
          </div>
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
      id: "estrategico-entregables",
      titulo: "Lo que recibís cada mes",
      render: () => (
        <div className="dk-centro dk-centro--ancho">
          <p className="dk-kicker">{ESTRATEGICO.nombre}</p>
          <h2>Lo que tenéis en la mano cada mes</h2>
          <div className="dk-dudas">
            {ENTREGABLES_ESTRATEGICO.map((e) => (
              <div key={e.titulo}>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
            ))}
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

  const SOLO_MAEN = ["maen-cifras", "maen-metodo", "maen-equipo", "maen-precio"];
  const SOLO_ESTR = [
    "estrategico-reparto",
    "estrategico-entregables",
    "estrategico-metodo",
    "estrategico-precio",
  ];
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
