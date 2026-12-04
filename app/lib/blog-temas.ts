import { posts } from "../blog-data";
import { clients } from "../clients";
import { faqs } from "../site-data";
import { serviceLandings } from "../service-landings";
import { localLandings } from "../local-data";
import { SITE_NAME } from "../seo-config";

/**
 * De qué escribir esta semana.
 *
 * No hay una lista de temas escrita a mano, igual que no la hay en el informe
 * de los viernes: los candidatos se deducen de lo que la web ya es —los
 * sectores donde de verdad hay portfolio, las palabras por las que compiten
 * las landings, y las preguntas que ya se contestan en la propia web— y se
 * descartan los que ya tienen artículo. Una lista manual envejece: se escribe
 * dos veces sobre lo mismo y se dejan huecos que nadie revisa.
 *
 * La mejor fuente son las consultas donde la web aparece entre la posición 8 y
 * la 20 en Search Console: ahí un artículo mueve la aguja de verdad, porque ya
 * se está cerca. Esa fuente manda sobre el resto y vive en temaDeLaSemanaAsync.
 * Las listas deducidas de abajo son el respaldo para cuando no hay credenciales
 * -en local, o si la API no responde-, no la fuente principal.
 */

export type Tema = {
  /** Titular provisional; el modelo puede afinarlo */
  titulo: string;
  /** Búsqueda a la que responde */
  keyword: string;
  /** Por qué este y no otro. Va en el correo, para poder decir que no */
  motivo: string;
  categoria: string;
};

/** Palabras vacías que no distinguen un tema de otro al comparar */
const VACIAS = new Set([
  "de", "la", "el", "en", "y", "para", "un", "una", "con", "los", "las",
  "que", "por", "del", "al", "es", "se", "cuanto", "cuánto", "como", "cómo",
  "qué", "que", "mi", "tu", "su", "más", "mas",
]);

export function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((p) => p.length > 2 && !VACIAS.has(p));
}

/**
 * ¿Ya está escrito? No basta con comparar el título: «cuánto cuesta un reel» y
 * «precio de un reel» son el mismo artículo con otro nombre, y publicar los dos
 * los enfrenta entre sí en los resultados en vez de sumar.
 *
 * Se comparan las palabras con peso: si dos tercios de las del tema candidato
 * ya están en un artículo existente, se considera cubierto.
 */
function solapan(candidata: string, otra: string) {
  const palabras = normalizar(candidata);
  if (!palabras.length) return true;
  const suyas = new Set(normalizar(otra));
  const coinciden = palabras.filter((p) => suyas.has(p)).length;
  return coinciden / palabras.length >= 0.66;
}

function yaCubierto(keyword: string) {
  const palabras = normalizar(keyword);
  if (!palabras.length) return true;

  return posts.some((post) => {
    const suyas = new Set([
      ...normalizar(post.title),
      ...normalizar(post.description),
      ...post.keywords.flatMap(normalizar),
    ]);
    const coinciden = palabras.filter((p) => suyas.has(p)).length;
    return coinciden / palabras.length >= 0.66;
  });
}

/** Sectores con portfolio suficiente para escribir con autoridad. */
function sectoresConPeso() {
  const cuenta = new Map<string, number>();
  for (const c of clients) {
    cuenta.set(c.sector, (cuenta.get(c.sector) ?? 0) + 1);
  }
  return [...cuenta.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([sector, n]) => ({ sector, n }));
}

/**
 * Todos los candidatos, en orden de prioridad. El primero que no esté ya
 * cubierto es el tema de la semana.
 */
export function candidatos(): Tema[] {
  const lista: Tema[] = [];

  /* 1. Sectores donde hay trabajo que enseñar. Es lo que más rinde: se escribe
        desde la experiencia y hay casos reales con los que ilustrarlo. */
  for (const { sector, n } of sectoresConPeso()) {
    lista.push({
      titulo: `Contenido en redes para ${sector.toLowerCase()}: qué funciona`,
      keyword: `contenido redes sociales ${sector.toLowerCase()}`,
      motivo: `${n} clientes del portfolio son de ${sector.toLowerCase()}: hay casos reales con los que sostener el artículo.`,
      categoria: "Sectores",
    });
  }

  /* 2. Palabras por las que ya compiten las landings. Un artículo que las
        acompaña refuerza a la landing en vez de competir con ella.

        Se usan TODAS las keywords de cada landing, no las dos primeras. El
        recorte original dejaba 36 de 48 sin tocar y era lo que agotaba el
        catálogo: en noviembre se quedó en cero temas y el blog estuvo cinco
        martes sin publicar. Lo que el recorte evitaba de verdad —sacar tres
        artículos casi iguales de «fotografía gastronómica», la misma más
        «Barcelona» y la misma más «Madrid»— lo resuelve ahora el filtro de
        duplicados del final, que es donde corresponde. */
  for (const landing of serviceLandings) {
    for (const kw of landing.keywords) {
      lista.push({
        titulo: `${kw.charAt(0).toUpperCase()}${kw.slice(1)}: lo que hay que saber antes de contratar`,
        keyword: kw,
        motivo: `La landing /${landing.slug} ya compite por esta búsqueda; un artículo la apoya en vez de estorbarla.`,
        categoria: "Guías",
      });
    }
  }

  /* 3. Preguntas de las FAQ. Son las que hace la gente de verdad antes de
        contratar: la respuesta corta está en la web, la larga es un artículo. */
  for (const faq of faqs) {
    lista.push({
      titulo: faq.q.replace(/^¿|\?$/g, ""),
      keyword: faq.q.replace(/^¿|\?$/g, "").toLowerCase(),
      motivo: "Es una pregunta que ya se contesta en la web en dos líneas; da para un artículo entero.",
      categoria: "Negocio",
    });
  }

  /* 4. Ciudades. Lo último: sirve al SEO local pero se agota rápido. */
  for (const local of localLandings) {
    lista.push({
      titulo: `Marcas que están haciendo bien las redes en ${local.city}`,
      keyword: `agencia contenido ${local.city.toLowerCase()} ejemplos`,
      motivo: `Refuerza la landing local de ${local.city} con contenido, que es lo que le falta.`,
      categoria: "Sectores",
    });
  }

  /* Quita los candidatos que son el mismo artículo con otro nombre. `yaCubierto`
     solo mira lo ya publicado, así que sin esto dos keywords hermanas de la
     misma landing pasarían las dos y acabarían compitiendo entre ellas en
     Google. Gana la primera, que es la que la landing pone por delante. */
  const unicos: Tema[] = [];
  for (const tema of lista) {
    if (unicos.some((u) => solapan(tema.keyword, u.keyword))) continue;
    unicos.push(tema);
  }
  return unicos;
}

/** El tema de esta semana, o null si ya está todo escrito. */
export function temaDeLaSemana(): Tema | null {
  return candidatos().find((t) => !yaCubierto(t.keyword)) ?? null;
}

/** Cuántos temas quedan sin cubrir. Va en el correo como aviso de fondo. */
export function temasPendientes(): number {
  return candidatos().filter((t) => !yaCubierto(t.keyword)).length;
}

/* ─────────────────────────────────────────────────────────────────────────
   Search Console: lo que de verdad mueve la aguja
   ───────────────────────────────────────────────────────────────────────── */

export type ConsultaATiro = {
  termino: string;
  impresiones: number;
  posicion: number;
  clics: number;
};

/**
 * Las busquedas donde ya estamos cerca, de mejor a peor oportunidad.
 *
 * Posiciones 8 a 20 es la franja util: por encima ya se esta en la primera
 * pagina y el articulo aporta poco; por debajo, un solo texto no sube veinte
 * puestos. En medio, un articulo que responda bien a esa consulta puede ser la
 * diferencia entre recibir cero clics y recibir los de la primera pagina.
 *
 * Se ordena por impresiones y no por posicion: estar a un puesto de entrar en
 * una busqueda que nadie hace no vale nada. Lo que vale es mucha gente
 * buscandolo y nosotros justo fuera.
 */
/** Las consultas donde ya estamos entre la 8 y la 20, de mas a menos trafico. */
export async function consultasATiro(): Promise<ConsultaATiro[]> {
  const secreto = process.env.CRM_METRICS_SECRET;
  if (!secreto) return [];

  try {
    const res = await fetch("https://www.maenstudios.com/api/metricas", {
      headers: { Authorization: `Bearer ${secreto}` },
      signal: AbortSignal.timeout(45_000),
    });
    if (!res.ok) return [];
    const datos = (await res.json()) as { busquedas?: { aTiro?: ConsultaATiro[] } };
    return [...(datos.busquedas?.aTiro ?? [])].sort((a, b) => b.impresiones - a.impresiones);
  } catch {
    /* Si Search Console no contesta, se sigue con las fuentes deducidas en vez
       de dejar la semana sin articulo. */
    return [];
  }
}

/**
 * ¿Es una busqueda de marca? Quien escribe «canallita» o «maen studios» no
 * quiere un articulo: quiere llegar a esa cuenta, y para eso ya aparecemos.
 * Escribir un texto titulado con el nombre de un cliente no ayuda a nadie y
 * queda raro en el blog, asi que esas consultas no generan tema por mucho que
 * esten en la franja 8-20.
 */
function esDeMarca(termino: string) {
  const palabras = normalizar(termino);
  if (!palabras.length) return true;
  const propias = new Set([
    ...normalizar(SITE_NAME),
    ...clients.flatMap((c) => normalizar(c.name)),
  ]);
  const coinciden = palabras.filter((p) => propias.has(p)).length;
  return coinciden / palabras.length >= 0.5;
}

export async function temasDeSearchConsole(): Promise<Tema[]> {
  const aTiro = await consultasATiro();
  return [...aTiro]
      .filter((c) => !esDeMarca(c.termino))
      .sort((a, b) => b.impresiones - a.impresiones)
      .map((c) => ({
        titulo: c.termino.charAt(0).toUpperCase() + c.termino.slice(1),
        keyword: c.termino,
        motivo:
          `Google ya nos enseña en la posición ${Math.round(c.posicion)} para esta búsqueda, ` +
          `con ${c.impresiones} impresiones y pocos clics. Estamos a un puñado de puestos ` +
          `de la primera página: un artículo que la responda bien es lo que más puede mover.`,
        categoria: "Guías",
      }));
}

/**
 * El tema de la semana, mirando primero lo que dice Search Console.
 *
 * La version sincrona de arriba sigue existiendo para quien no tenga
 * credenciales a mano; esta es la que usa la rutina de los martes.
 */
export async function temaDeLaSemanaAsync(): Promise<Tema | null> {
  const deGoogle = await temasDeSearchConsole();
  const primero = deGoogle.find((t) => !yaCubierto(t.keyword));
  if (primero) return primero;
  return temaDeLaSemana();
}

/** Cuantos temas quedan, contando los de Search Console. */
export async function temasPendientesAsync(): Promise<number> {
  const deGoogle = await temasDeSearchConsole();
  const sinCubrir = deGoogle.filter((t) => !yaCubierto(t.keyword)).length;
  return sinCubrir + temasPendientes();
}
