import type { Metadata } from "next";
import { CALENDARIO, GUIONES } from "./guiones";
import "../intranet.css";

/**
 * Intranet del proyecto Level Up Workout (Lucía): ficha, cronología, datos,
 * estrategia, guiones, calendario, identidad, enlaces, accesos y pendientes.
 *
 * Oculta a propósito: noindex aquí, /intranet/ bloqueado en robots.ts y fuera
 * del sitemap. Solo llega quien tenga el enlace. Es de uso interno: no se
 * comparte con la clienta (lleva notas que no son para ella).
 *
 * Los guiones y el calendario se generan con scripts/build-intranet-level-up.py.
 * El resto se edita aquí.
 */
export const metadata: Metadata = {
  title: "Intranet · Level Up Workout",
  robots: { index: false, follow: false },
};

const ACTUALIZADO = "2 de diciembre de 2026";

const SECCIONES = [
  ["ficha", "Ficha"],
  ["pendientes", "Pendientes"],
  ["cronologia", "Cronología"],
  ["negocio", "Negocio y datos"],
  ["estrategia", "Estrategia"],
  ["guiones", "Guiones"],
  ["calendario", "Calendario"],
  ["identidad", "Identidad"],
  ["enlaces", "Enlaces"],
  ["accesos", "Accesos"],
  ["referentes", "Referentes"],
] as const;

type Estado = "ok" | "pend" | "no";
const ETIQUETA: Record<Estado, string> = { ok: "Hecho", pend: "Pendiente", no: "No existe" };

const PENDIENTES: { quien: string; items: [string, string?][] }[] = [
  {
    quien: "Lucía",
    items: [
      ["Programar los reels de la semana de Laponia", "Antes de irse el 3 de diciembre"],
      ["Grabar en Laponia", "Un entreno para reel con stories y el «Expectativa vs. realidad» del gimnasio del hotel"],
      ["Aplicar la bio nueva y la foto de perfil", "Cara y hombros, sonriendo y con fondo claro"],
      ["Reorganizar los destacados", "Con las portadas e instrucciones de la carpeta de Drive"],
      ["Validar las propuestas técnicas en gris de los guiones"],
      ["Pedir 3 testimonios a clientas presenciales"],
    ],
  },
  {
    quien: "Jandro",
    items: [
      ["Pedirle a Lucía el vídeo de la nevera"],
      ["Crear las carpetas de Drive, una por guion", "Pendiente desde la reunión del 25 nov"],
      ["Confirmar los accesos a Meta Business Suite y WordPress", "Seguían pendientes en el último repaso"],
      ["Pedir el contacto de su cuñado y los contactos del Google Forms", "Para la analítica y un primer envío de email"],
      ["Revisión de métricas del primer mes", "Mediados de diciembre"],
      ["Plan de enero", "El resto de guiones van en enero"],
    ],
  },
  {
    quien: "Web (Lucía y su cuñado)",
    items: [
      ["Emails: bienvenida, aviso antes del cobro y pregunta al darse de baja"],
      ["Landing: testimonios y un vídeo de Lucía"],
      ["Instalar Google Analytics, Search Console y el píxel de Meta"],
    ],
  },
];

const CRONOLOGIA: [string, string, string][] = [
  ["28 oct", "Briefing de Lucía", "Correo tras la llamada: busca solo asesoría estratégica de Instagram, más visitas a la web y más suscripciones. Presupuesto de unos 400 €."],
  ["2 nov", "Propuesta aceptada", "Primer mes por 400 € + IVA: auditoría, estrategia de contenidos y de conversión y calendario. Paga por bizum y manda los Excel de Instagram y WooCommerce."],
  ["6 nov", "Onboarding y auditoría", "Presentación de auditoría (26 diapos). La asesoría pasa a ser bastante 360, no solo Instagram."],
  ["12 nov", "Briefing interno", "Todo lo que sabemos del negocio, datos, accesos e incógnitas. Solo para Jandro."],
  ["18 nov", "Sesión de contenido", "Más alcance y más conversión. Decisión: triplicar las publicaciones. Plan de acción por semanas."],
  ["25 nov", "Reunión de guiones", "Se ajustan los guiones con ella y se cierran bio, destacados, calendario y Laponia."],
  ["Finales nov", "Material entregado", "Portadas de reels en Canva y carpeta de Drive con las portadas de los destacados."],
  ["3–7 dic", "Laponia", "Lucía de viaje: los reels de esa semana van programados."],
  ["Mediados dic", "Revisión", "Métricas del primer mes, qué formatos se quedan y plan de enero."],
];

const KPIS: [string, string][] = [
  ["26,4K", "seguidoras en Instagram"],
  ["4", "suscriptoras de pago activas (estimado)"],
  ["≈ 72 €", "al mes con IVA que ingresa hoy Level Up"],
  ["200", "suscriptoras: su objetivo en 6 meses"],
  ["5", "pruebas reales en 4 meses (3 de IG, 2 de Google)"],
  ["60 %", "de las pruebas pasan a pago"],
];

const ACCESOS: [string, Estado, string][] = [
  ["Instagram, webs, TikTok y referentes", "ok", "Públicos."],
  ["Excel de Instagram (mayo–oct) y WooCommerce (jul–oct)", "ok", "Analizados en la auditoría."],
  ["Meta Business Suite y Administrador de anuncios", "pend", "Aceptar la invitación al portfolio comercial de Lucía."],
  ["WordPress / WooCommerce (usuario jandro_maen)", "pend", "Crear la contraseña con el enlace del correo «[Level Up] Datos de acceso»."],
  ["Google Analytics y Search Console", "no", "Los instala su cuñado."],
  ["Herramienta de email", "no", "Elegir una (p. ej. MailerLite)."],
];

const ENLACES: [string, string, string][] = [
  ["Calendario de diciembre", "/pitch/level-up-calendario/diciembre", "Los reels del mes, día a día, con su copy, gancho y cierre."],
  ["Guiones e identidad", "/pitch/level-up-propuestas", "Presentación actual: los guiones, Laponia, bio, foto, colores y portadas."],
  ["Sesión de contenido (18 nov)", "/pitch/level-up-contenido", "Diagnóstico, series, sistema de conversión, referentes y plan de acción."],
  ["Auditoría (6 nov)", "/pitch/level-up-workout", "Cifras de Instagram y WooCommerce, embudo y acciones rápidas."],
  ["Briefing interno (12 nov)", "/pitch/level-up-workout-briefing", "Solo para ti: negocio, datos, accesos e incógnitas."],
  ["Portadas de reels · Canva", "https://www.canva.com/folder/FAHb6ZtK7aY", "Las portadas, todas con la misma plantilla."],
  ["Destacados · Google Drive", "https://drive.google.com/drive/folders/1pDWqDt4Kq1U5GOnlb-EDWEqr7gsDSLWn", "Portadas e instrucciones, dentro de «Lucía Entrenadora Personal»."],
  ["Instagram de Lucía", "https://www.instagram.com/lucia_entrenadorapersonal/", "@lucia_entrenadorapersonal"],
  ["Web de Level Up", "https://levelup.luciaentrenadorapersonal.com", "La plataforma y la prueba de 5 días."],
  ["Web de entrenadora personal", "https://luciaentrenadorapersonal.com", "Su servicio a domicilio, con testimonios."],
];

const REFERENTES: { gusta: [string, string][]; no: [string, string][] } = {
  gusta: [
    ["@marthafit_healthymom", "Su referente número uno."],
    ["@holacuore", "Autenticidad y forma de comunicar."],
    ["@pau_inspirafit", "Le transmite confianza."],
    ["@deliciousmartha", "Cómo hace las cosas y cómo comunica."],
    ["@cescescola", "Su manera de comunicar."],
    ["@drablancal · @isabelvina", "Sin motivo indicado."],
  ],
  no: [
    ["@soficalzetti", "La ve muy guionizada."],
    ["@cristinatamborero", "No conecta. Ojo: le hizo el vestido de novia y va a publicar sus fotos. No mencionarlo nunca."],
    ["@elenarorun", "Sentimientos encontrados."],
  ],
};

const COLORES: [string, string][] = [
  ["#151F30", "Azul noche"],
  ["#FFCB9A", "Melocotón"],
  ["#F7F3EE", "Blanco roto"],
];

function Seccion({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <section id={id} className="intra-sec">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}

function Enlace({ href, children }: { href: string; children: React.ReactNode }) {
  const externo = href.startsWith("http");
  return (
    <a href={href} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function IntranetLevelUp() {
  return (
    <div className="intra">
      <aside className="intra-nav">
        <p className="intra-marca">Maen Studios · Intranet</p>
        <p className="intra-proyecto">Level Up Workout</p>
        <nav>
          {SECCIONES.map(([id, t]) => (
            <a key={id} href={`#${id}`}>
              {t}
            </a>
          ))}
        </nav>
        <p className="intra-act">Actualizado el {ACTUALIZADO}</p>
      </aside>

      <main className="intra-main">
        <header className="intra-cab">
          <p className="intra-eyebrow">Proyecto activo · Asesoría estratégica</p>
          <h1>Level Up Workout</h1>
          <p className="intra-lead">
            Plataforma online de entrenamiento para mujeres de 35 a 55 años de Lucía (@lucia_entrenadorapersonal).
            Jandro la asesora en contenido y conversión; la ejecución es de ella.
          </p>
        </header>

        <Seccion id="ficha" titulo="Ficha">
          <dl className="intra-ficha">
            <dt>Clienta</dt>
            <dd>Lucía · hola@luciaentrenadorapersonal.com</dd>
            <dt>Producto</dt>
            <dd>Programa grabado y autoguiado de 28 semanas en 7 etapas. 17,99 €/mes o 179,88 €/año, con 5 días de prueba gratis.</dd>
            <dt>Servicio</dt>
            <dd>Asesoría estratégica. Primer mes: 400 € + IVA (pagado por bizum).</dd>
            <dt>Responsable</dt>
            <dd>Jandro Martín</dd>
            <dt>Objetivo</dt>
            <dd>200 suscriptoras en 6 meses. Realista a 12, con hitos mensuales.</dd>
            <dt>Capacidad</dt>
            <dd>2–3 horas a la semana para contenido. Graba sobre todo en su casa de Cardedeu y edita con InShot y Edits.</dd>
          </dl>
          <div className="intra-reglas">
            <p className="intra-label">Reglas del proyecto</p>
            <ul>
              <li>Jandro solo asesora: no guioniza la parte técnica ni ejecuta. Las tareas son de Lucía y se llaman «Próximos pasos».</li>
              <li>Lo técnico (ejercicios, explicaciones) es de Lucía y no se toca. Jandro aporta gancho, estructura y CTA.</li>
              <li>No posicionarla como entrenadora de fuerza en bio ni textos.</li>
              <li>Mensajes con ella, cercanos: hay muy buena relación.</li>
              <li>Publicar martes, jueves y domingo. Nunca en sábado.</li>
            </ul>
          </div>
        </Seccion>

        <Seccion id="pendientes" titulo="Pendientes">
          <div className="intra-cols">
            {PENDIENTES.map((g) => (
              <div key={g.quien} className="intra-card">
                <p className="intra-label">{g.quien}</p>
                <ul className="intra-check">
                  {g.items.map(([t, nota]) => (
                    <li key={t}>
                      <span>{t}</span>
                      {nota && <small>{nota}</small>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion id="cronologia" titulo="Cronología">
          <ol className="intra-crono">
            {CRONOLOGIA.map(([f, t, txt]) => (
              <li key={f + t}>
                <span className="intra-fecha">{f}</span>
                <div>
                  <b>{t}</b>
                  <p>{txt}</p>
                </div>
              </li>
            ))}
          </ol>
        </Seccion>

        <Seccion id="negocio" titulo="Negocio y datos">
          <div className="intra-kpis">
            {KPIS.map(([v, t]) => (
              <div key={t}>
                <b>{v}</b>
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div className="intra-cols intra-cols-2">
            <div className="intra-card">
              <p className="intra-label">Instagram · mayo a octubre</p>
              <ul>
                <li>27 publicaciones, 377.030 visualizaciones y 1.637 seguidoras nuevas.</li>
                <li>El entreno práctico se lleva el 83 % de los guardados y la mitad de las seguidoras nuevas. El kite atrae menos de lo que ella creía.</li>
                <li>El reel de 41,9K visualizaciones fue con promoción pagada, no orgánico.</li>
                <li>En octubre, un 92 % menos de visualizaciones que en agosto. Casi no publica desde finales de agosto.</li>
                <li>Solo 1 de 27 copies menciona la prueba gratis.</li>
              </ul>
            </div>
            <div className="intra-card">
              <p className="intra-label">Ventas y embudo</p>
              <ul>
                <li>38 pedidos de julio a octubre (251,69 € con IVA), pero solo 13 cobros reales de 17,99 €. Los de 0,99 € son conocidas (cupón testing99).</li>
                <li>Ninguna prueba real desde el 30 de septiembre. La web está muerta desde el lanzamiento en verano.</li>
                <li>Sin analítica, sin emails, sin testimonios de Level Up y sin preguntar por qué se dan de baja.</li>
                <li>La prueba pasa a cobro sin avisar.</li>
                <li>Las 4 activas son una estimación por fechas. Se confirma con el acceso a WooCommerce.</li>
              </ul>
            </div>
          </div>
        </Seccion>

        <Seccion id="estrategia" titulo="Estrategia">
          <div className="intra-cols intra-cols-2">
            <div className="intra-card">
              <p className="intra-label">Decisiones</p>
              <ul>
                <li>Triplicar las publicaciones: tres reels a la semana.</li>
                <li>Grabación por lotes, con guiones cortos y formatos repetibles.</li>
                <li>Palabra clave NIVEL0 con respuesta automática para llevar a la prueba gratis.</li>
                <li>Bio nueva con un solo enlace a la prueba gratis. Destacados reducidos a 5, con «Empieza aquí» el primero.</li>
                <li>Arreglar el embudo antes de buscar más tráfico.</li>
              </ul>
            </div>
            <div className="intra-card">
              <p className="intra-label">Pilares y series</p>
              <ul>
                <li><b>Atraer</b>, <b>Enseñar</b>, <b>Conectar</b> y <b>Convertir</b>: cada pieza tiene uno.</li>
                <li>Series fijas: Nivel 0, ¿Te ha pasado?, Si notas…, Mitos 35+, Expectativa vs. realidad y Dentro de Level Up.</li>
                <li>Humor y vida personal (kite, maternidad) como puente hacia Level Up, siempre que suene a ella y no a guion.</li>
              </ul>
            </div>
          </div>
        </Seccion>

        <Seccion id="guiones" titulo={`Guiones (${GUIONES.length})`}>
          <p className="intra-nota">
            Versión tras la reunión del 25 nov. El detalle plano a plano está en la{" "}
            <Enlace href="/pitch/level-up-propuestas">presentación de guiones</Enlace>.
          </p>
          <div className="intra-guiones">
            {GUIONES.map((g) => (
              <details key={g.n}>
                <summary>
                  <span className="intra-num">{String(g.n).padStart(2, "0")}</span>
                  <span className="intra-gtit">{g.titulo}</span>
                  <span className="intra-serie">{g.serie}</span>
                  <span className={`intra-pilar intra-pilar-${g.pilar.toLowerCase()}`}>{g.pilar}</span>
                </summary>
                <dl>
                  <dt>Gancho</dt>
                  <dd>{g.gancho}</dd>
                  <dt>Cierre</dt>
                  <dd>{g.cierre}</dd>
                  <dt>Objetivo</dt>
                  <dd>{g.objetivo}</dd>
                  {g.lugar && (
                    <>
                      <dt>Dónde</dt>
                      <dd>{g.lugar}</dd>
                    </>
                  )}
                  <dt>Descripción</dt>
                  <dd>{g.descripcion}</dd>
                </dl>
              </details>
            ))}
          </div>
        </Seccion>

        <Seccion id="calendario" titulo="Calendario">
          <p className="intra-nota">Martes, jueves y domingo hasta Navidad. La serie «Si notas…» va seguida.</p>
          <div className="intra-cols intra-cols-4">
            {CALENDARIO.map((s) => (
              <div key={s.semana} className="intra-card">
                <p className="intra-label">{s.semana}</p>
                <p className="intra-fechas">{s.fechas}</p>
                <ul className="intra-cal">
                  {s.items.map((i) => (
                    <li key={i.dia}>
                      <small>{i.dia}</small>
                      <span>{i.pieza}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="intra-card intra-laponia">
            <p className="intra-label">Laponia · 3 al 7 de diciembre</p>
            <ul>
              <li>Antes de irse, dejar programados los reels de esa semana.</li>
              <li>Un entreno grabado allí para un reel. En stories: no hay excusas para no entrenar, aunque estés de viaje.</li>
              <li>«Expectativa vs. realidad» del gimnasio del hotel. Lo graba ella y luego se decide si va para stories o para reel.</li>
            </ul>
          </div>
        </Seccion>

        <Seccion id="identidad" titulo="Identidad">
          <div className="intra-cols intra-cols-2">
            <div className="intra-card">
              <p className="intra-label">Bio propuesta</p>
              <p className="intra-bio">
                <b>Lucía | Entrenadora personal para mujeres</b>
                <br />
                🎓 Graduada en Ciencias del Deporte
                <br />
                Entrenamiento para mujeres online, en casa y desde cero
                <br />
                ✨ Founder de Level Up Workout
                <br />
                👇 Prueba 5 días gratis
              </p>
              <p className="intra-nota">Un solo enlace: levelup.luciaentrenadorapersonal.com</p>
              <p className="intra-label">Foto de perfil</p>
              <p>Cara y hombros, sonriendo, mirando a cámara y con fondo claro. La misma en Instagram, web y WhatsApp.</p>
            </div>
            <div className="intra-card">
              <p className="intra-label">Colores</p>
              <div className="intra-colores">
                {COLORES.map(([hex, nombre]) => (
                  <div key={hex}>
                    <span style={{ background: hex }} />
                    <b>{nombre}</b>
                    <small>{hex}</small>
                  </div>
                ))}
              </div>
              <p className="intra-label">Tipografía y plantillas</p>
              <ul>
                <li>Poppins, la de su web. Playfair en cursiva solo para una palabra de acento.</li>
                <li>Portadas: 1080×1920, foto a sangre con un velo azul noche suave, serie en pequeño y título en Poppins Bold blanca, centrado.</li>
                <li>Siempre fotos de Lucía, en color. Nada de stock ni blanco y negro.</li>
                <li>Un único estilo de subtítulos.</li>
              </ul>
            </div>
          </div>
        </Seccion>

        <Seccion id="enlaces" titulo="Enlaces">
          <div className="intra-enlaces">
            {ENLACES.map(([t, href, txt]) => (
              <Enlace key={href} href={href}>
                <b>{t}</b>
                <span>{txt}</span>
              </Enlace>
            ))}
          </div>
        </Seccion>

        <Seccion id="accesos" titulo="Accesos y datos">
          <table className="intra-tabla">
            <tbody>
              {ACCESOS.map(([t, e, nota]) => (
                <tr key={t}>
                  <td>{t}</td>
                  <td>
                    <span className={`intra-estado intra-estado-${e}`}>{ETIQUETA[e]}</span>
                  </td>
                  <td>{nota}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Seccion>

        <Seccion id="referentes" titulo="Referentes">
          <div className="intra-cols intra-cols-2">
            <div className="intra-card">
              <p className="intra-label">Le gustan</p>
              <ul>
                {REFERENTES.gusta.map(([c, t]) => (
                  <li key={c}>
                    <b>{c}</b> · {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="intra-card">
              <p className="intra-label">No conecta</p>
              <ul>
                {REFERENTES.no.map(([c, t]) => (
                  <li key={c}>
                    <b>{c}</b> · {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="intra-nota">Valora la autenticidad por encima de la producción: lo que huele a guion le aleja.</p>
        </Seccion>
      </main>
    </div>
  );
}
