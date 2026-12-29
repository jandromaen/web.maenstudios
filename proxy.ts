import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import { identificar, esAutomatico } from "./app/lib/agentes";

/**
 * Renueva la sesion de Supabase antes de que se pinte la pagina.
 *
 * Hace falta porque el token de acceso caduca en una hora: sin esto, alguien
 * que deje la pestana abierta vuelve y se encuentra con que ya no esta dentro.
 * Aqui si se pueden escribir cookies, que es justo lo que no puede hacer un
 * componente de servidor.
 *
 * El matcher cubre ahora todas las paginas, pero el trabajo pesado NO. Para
 * una visita normal esto es una expresion regular sobre el user-agent y nada
 * mas: el cliente de Supabase solo se crea en las rutas de la intranet, que es
 * donde hace falta renovar la sesion. La web sigue siendo casi toda estatica y
 * no paga servidor por pintarse.
 *
 * Por que se ensancho: el contador de visitas vive en el navegador, asi que
 * solo ve a quien ejecuta JavaScript. Los rastreadores de IA no lo ejecutan,
 * de modo que ChatGPT o Claude no podian aparecer en las estadisticas aunque
 * entraran cien veces al dia. El servidor es el unico sitio donde se les ve.
 *
 * En Next 16 este fichero se llama proxy.ts: la convencion middleware.ts esta
 * deprecada.
 */
/*
  Cuando se vio por ultima vez a cada agente, para no avisar en cada pagina.

  Vive en memoria del modulo a proposito: Vercel reutiliza las instancias, asi
  que un rastreador que recorre cincuenta paginas seguidas cae casi siempre en
  la misma y genera UNA llamada en vez de cincuenta.

  No es un contador exacto de visitas y no debe leerse como tal: cuenta HORAS
  CON ACTIVIDAD, con un tope de 24 al dia por agente. Esa es justamente la
  diferencia con la primera version, que intentaba contar cada pagina y acabo
  lanzando ~1.250 llamadas a la hora contra el CRM.

  Si Vercel levanta varias instancias, la misma hora puede contarse un par de
  veces. Es un sesgo pequeño y conocido, y preferible a volver a inundar.
*/
const vistoEn = new Map<string, number>();
const VENTANA_MS = 60 * 60 * 1000;

/** ¿Toca avisar de este agente, o ya se aviso hace menos de una hora? */
function tocaAvisar(agente: string, ahora: number): boolean {
  const ultimo = vistoEn.get(agente);
  if (ultimo !== undefined && ahora - ultimo < VENTANA_MS) return false;
  vistoEn.set(agente, ahora);

  /* La memoria de una instancia no se limpia sola. Son una docena larga de
     agentes conocidos, pero un rastreador raro por aqui y otro por alla
     acabarian acumulandose. */
  if (vistoEn.size > 200) {
    for (const [k, t] of vistoEn) {
      if (ahora - t > VENTANA_MS) vistoEn.delete(k);
    }
  }
  return true;
}

/** Rutas de la intranet: las unicas que necesitan sesion de Supabase. */
function esIntranet(ruta: string) {
  return (
    ruta.startsWith("/talents/panel") ||
    ruta.startsWith("/talents/marca") ||
    ruta.startsWith("/talents/anuncios") ||
    ruta.startsWith("/talents/solicitudes") ||
    ruta.startsWith("/talents/valoraciones") ||
    ruta.startsWith("/talents/equipo") ||
    ruta === "/talents/cuenta" ||
    ruta === "/talents/acceso"
  );
}

/**
 * Apunta quien ha entrado, cuando no es una persona.
 *
 * Va con waitUntil: la respuesta sale sin esperar a que el CRM conteste, asi
 * que no le anade un milisegundo a la pagina. Si el CRM no responde se pierde
 * ese dato y ya esta: contar nunca puede estropear la visita.
 */
function apuntarAgente(
  request: NextRequest,
  event: NextFetchEvent,
  ruta: string,
) {
  /*
    INTERRUPTOR, apagado por defecto.

    Se encendio esto el 11 de diciembre dando por hecho que serian unas 60
    peticiones al dia, que es lo que decia el contador de visitas. Eran ~1.250
    a la HORA: el contador solo veia a quien ejecuta JavaScript, asi que medi
    el volumen con la misma herramienta ciega que queria arreglar. Un rastreador
    recorre las 30 fichas de cliente, los 20 articulos y las landings de una
    sentada, y cada pagina era una llamada al CRM.

    Ademas la tabla visitas_agente todavia no existe, asi que cada una de esas
    llamadas terminaba en un RPC inexistente contra una base de datos que
    acabo sin responder.

    Para volver a encenderlo: aplicar la migracion y poner VISITAS_AGENTES=on,
    pero antes hay que limitar el ritmo. Medido, no supuesto.
  */
  if (process.env.VISITAS_AGENTES !== "on") return;

  const url = process.env.CRM_VISITAS_URL;
  const secreto = process.env.CRM_VISITAS_SECRET;
  if (!url || !secreto) return;

  const agente = identificar(request.headers.get("user-agent"));
  /* Las personas ya las cuenta ContarVisita desde el navegador, con su ciudad.
     Contarlas tambien aqui las duplicaria. */
  if (!esAutomatico(agente)) return;

  if (!tocaAvisar(agente.nombre, Date.now())) return;

  const h = request.headers;
  event.waitUntil(
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-maen-visitas": secreto },
      body: JSON.stringify({
        ciudad: h.get("x-vercel-ip-city") ?? "",
        region: h.get("x-vercel-ip-country-region") ?? "",
        pais: h.get("x-vercel-ip-country") ?? "",
        agente: agente.nombre,
        clase: agente.clase,
        aPeticion: agente.aPeticion,
        ruta,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(4_000),
    }).catch(() => {}),
  );
}

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const ruta = request.nextUrl.pathname;

  apuntarAgente(request, event, ruta);

  /* Fuera de la intranet no hay nada mas que hacer: ni cliente de Supabase ni
     llamada a getUser(). Esto es lo que mantiene la web rapida. */
  if (!esIntranet(ruta)) return NextResponse.next({ request });

  let respuesta = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          respuesta = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            respuesta.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  /* getUser() y no getSession(): valida el token contra Supabase en vez de
     creerse la cookie. Ademas es la llamada que dispara la renovacion. */
  const {
    data: { user },
  } = await supabase.auth.getUser();

  /* El panel es privado. Se comprueba aqui ademas de en la pagina: si algun
     dia alguien anade una ruta nueva bajo /talents/panel y olvida el control,
     sigue estando cubierta. */
  if (!user && (ruta.startsWith("/talents/panel") || ruta.startsWith("/talents/marca"))) {
    const destino = request.nextUrl.clone();
    destino.pathname = "/talents/acceso";
    /* De donde venia, para devolverle ahi despues de entrar en vez de soltarle
       en una pagina generica. */
    destino.searchParams.set("volver", ruta);
    return NextResponse.redirect(destino);
  }

  return respuesta;
}

export const config = {
  /* Todas las paginas, y nada que no lo sea. Se dejan fuera los estaticos de
     Next, las imagenes, los videos y las rutas de API: contar la descarga de
     un .mp4 como una visita multiplicaria la cifra por las piezas que tiene la
     pagina, que es justo el error que se intenta corregir. */
  matcher: [
    "/((?!_next/static|_next/image|api/|favicon|.*\\.(?:png|jpe?g|gif|svg|webp|avif|ico|mp4|webm|txt|xml|json|css|js|woff2?|otf|ttf)$).*)",
  ],
};
