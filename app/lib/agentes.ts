/**
 * Quién está pidiendo una página: una persona, un asistente de IA o un robot.
 *
 * Por qué hace falta. El contador de visitas vive en el navegador
 * (ContarVisita), así que solo cuenta a quien ejecuta JavaScript. Los
 * rastreadores de IA NO lo ejecutan: piden el HTML y se van. Es decir, que
 * hasta ahora era imposible que ChatGPT o Claude salieran en las estadísticas
 * aunque entraran cien veces al día. Esto se mide en el servidor, que es el
 * único sitio donde se les ve.
 *
 * La distinción que de verdad importa no es «bot o persona», sino si la
 * visita la ha provocado ALGUIEN. No es lo mismo:
 *
 *   - `GPTBot` → OpenAI rastreando para entrenar. Interesa, pero no hay nadie
 *     al otro lado ahora mismo.
 *   - `ChatGPT-User` → una persona le ha preguntado algo a ChatGPT y ChatGPT
 *     ha entrado en la web a mirarlo. Ahí sí hay un cliente potencial.
 *
 * Esa diferencia es `aPeticion`, y es la cifra que hay que mirar.
 *
 * Las cadenas salen de la documentación pública de cada fabricante. Si alguna
 * cambia, el agente cae en «otro» y se ve en el panel: mejor eso que
 * clasificarlo mal en silencio.
 */

export type ClaseAgente = "ia" | "buscador" | "red-social" | "infra" | "otro-bot" | "persona";

export type Agente = {
  /** Nombre para enseñar: «ChatGPT», «Claude», «Gemini»… */
  nombre: string;
  clase: ClaseAgente;
  /**
   * true cuando la visita la provoca una persona preguntándole al asistente,
   * no un rastreo programado. Es la señal con valor comercial.
   */
  aPeticion: boolean;
};

type Regla = { patron: RegExp } & Agente;

/* El orden manda: lo más específico primero. «ChatGPT-User» tiene que ganar a
   cualquier regla general de OpenAI, y «Google-Extended» a «Googlebot». */
const REGLAS: Regla[] = [
  // ─── Asistentes de IA, a petición de una persona ───────────────────────
  { patron: /ChatGPT-User/i, nombre: "ChatGPT", clase: "ia", aPeticion: true },
  { patron: /Claude-User/i, nombre: "Claude", clase: "ia", aPeticion: true },
  { patron: /Perplexity-User/i, nombre: "Perplexity", clase: "ia", aPeticion: true },
  { patron: /MistralAI-User/i, nombre: "Mistral", clase: "ia", aPeticion: true },
  { patron: /DuckAssistBot/i, nombre: "DuckAssist", clase: "ia", aPeticion: true },

  // ─── Asistentes de IA, construyendo su índice o entrenando ─────────────
  { patron: /OAI-SearchBot/i, nombre: "ChatGPT (índice)", clase: "ia", aPeticion: false },
  { patron: /GPTBot/i, nombre: "ChatGPT (rastreo)", clase: "ia", aPeticion: false },
  { patron: /Claude-SearchBot/i, nombre: "Claude (índice)", clase: "ia", aPeticion: false },
  { patron: /ClaudeBot|anthropic-ai/i, nombre: "Claude (rastreo)", clase: "ia", aPeticion: false },
  { patron: /Google-Extended/i, nombre: "Gemini (rastreo)", clase: "ia", aPeticion: false },
  { patron: /PerplexityBot/i, nombre: "Perplexity (rastreo)", clase: "ia", aPeticion: false },
  { patron: /Bytespider/i, nombre: "TikTok / Doubao", clase: "ia", aPeticion: false },
  { patron: /Amazonbot/i, nombre: "Amazon", clase: "ia", aPeticion: false },
  { patron: /Applebot-Extended/i, nombre: "Apple Intelligence", clase: "ia", aPeticion: false },
  { patron: /CCBot/i, nombre: "Common Crawl", clase: "ia", aPeticion: false },
  { patron: /YouBot/i, nombre: "You.com", clase: "ia", aPeticion: false },
  { patron: /cohere-ai|Diffbot|Omgili/i, nombre: "Otros de IA", clase: "ia", aPeticion: false },

  // ─── Buscadores de toda la vida ────────────────────────────────────────
  { patron: /Googlebot|GoogleOther|Google-InspectionTool/i, nombre: "Google", clase: "buscador", aPeticion: false },
  { patron: /bingbot|BingPreview|adidxbot/i, nombre: "Bing", clase: "buscador", aPeticion: false },
  { patron: /Applebot/i, nombre: "Apple", clase: "buscador", aPeticion: false },
  { patron: /DuckDuckBot/i, nombre: "DuckDuckGo", clase: "buscador", aPeticion: false },
  { patron: /YandexBot|Baiduspider|Seznam/i, nombre: "Otros buscadores", clase: "buscador", aPeticion: false },

  // ─── Redes sociales: generan la vista previa al compartir un enlace ────
  { patron: /facebookexternalhit|meta-externalagent|FacebookBot/i, nombre: "Meta", clase: "red-social", aPeticion: false },
  { patron: /Twitterbot/i, nombre: "X", clase: "red-social", aPeticion: false },
  { patron: /LinkedInBot/i, nombre: "LinkedIn", clase: "red-social", aPeticion: false },
  { patron: /WhatsApp|TelegramBot|Discordbot|Slackbot/i, nombre: "Mensajería", clase: "red-social", aPeticion: false },
  { patron: /Pinterest|redditbot/i, nombre: "Otras redes", clase: "red-social", aPeticion: false },

  /* ─── Nuestra propia infraestructura ───────────────────────────────────
     Esto es el 92% de las visitas de San Jose: Vercel carga la página con un
     navegador real tras cada despliegue para generar la miniatura del panel.
     Como es un navegador de verdad, ejecuta el JS y disparaba el contador
     igual que una persona. De ahí que el panel dijera 4.476 visitas cuando
     las de personas eran una fracción. */
  { patron: /vercel|Vercelbot/i, nombre: "Vercel", clase: "infra", aPeticion: false },
  { patron: /HeadlessChrome|Playwright|Puppeteer|Lighthouse|Chrome-Lighthouse/i, nombre: "Navegador automatizado", clase: "infra", aPeticion: false },
  { patron: /UptimeRobot|Pingdom|StatusCake|betteruptime/i, nombre: "Monitorización", clase: "infra", aPeticion: false },

  // ─── Resto de robots ───────────────────────────────────────────────────
  { patron: /AhrefsBot|SemrushBot|MJ12bot|DotBot|DataForSeo|BLEXBot|Screaming Frog/i, nombre: "Herramientas SEO", clase: "otro-bot", aPeticion: false },
  { patron: /bot\b|crawler|spider|crawl|scrape|HTTP_Request|python-requests|curl\/|wget|Go-http-client|axios|node-fetch|okhttp|Java\//i, nombre: "Robot sin identificar", clase: "otro-bot", aPeticion: false },
];

const PERSONA: Agente = { nombre: "Persona", clase: "persona", aPeticion: true };

/** Quién es. Nunca devuelve null: lo que no casa con nada se trata como persona. */
export function identificar(userAgent: string | null | undefined): Agente {
  const ua = (userAgent ?? "").trim();

  /* Sin user-agent no es un navegador: ninguno lo omite. */
  if (!ua) return { nombre: "Sin identificar", clase: "otro-bot", aPeticion: false };

  for (const r of REGLAS) {
    if (r.patron.test(ua)) {
      return { nombre: r.nombre, clase: r.clase, aPeticion: r.aPeticion };
    }
  }

  return PERSONA;
}

/** ¿Merece la pena contarlo aparte? Todo lo que no es una persona normal. */
export function esAutomatico(agente: Agente): boolean {
  return agente.clase !== "persona";
}
