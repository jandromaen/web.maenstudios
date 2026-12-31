export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  /**
   * Imagen dentro del artículo. `src` tiene que salir del catálogo de
   * app/lib/blog-imagenes.ts: son piezas nuestras, de rodajes propios. Nunca
   * una ruta escrita a mano, porque media carpeta de /pitch son moodboards y
   * referencias de terceros que no podemos publicar.
   */
  | { type: "img"; src: string; alt: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string; // ISO (YYYY-MM-DD)
  /** Fecha de última revisión (ISO). Google la usa como señal de frescura. */
  updated?: string;
  readingMinutes: number;
  /**
   * Imagen que acompaña al artículo en los listados. Es distinta de la imagen
   * social de /blog/[slug]/opengraph-image: aquella lleva el título porque se
   * ve fuera del sitio, al compartir. Aquí el título ya está al lado, así que
   * repetirlo no aporta nada.
   */
  image?: string;
  keywords: string[];
  excerpt: string;
  content: Block[];
  /**
   * Landing de servicio a la que apunta el cierre del artículo, cuando existe
   * una del mismo nicho. El post responde a una búsqueda informativa ("cómo se
   * hace") y la landing a una comercial ("quién me lo hace"): enlazarlos evita
   * que compitan y manda al lector al sitio donde puede contratar.
   */
  relatedLanding?: { href: string; label: string };
  /** Preguntas frecuentes del artículo, si procede. Alimentan el FAQPage schema. */
  faq?: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "cuanto-cuesta-un-reel",
    image: "/blog/fotos/cuanto-cuesta-un-reel.jpg",
    title: "¿Cuánto cuesta un Reel para redes sociales en 2026?",
    description:
      "Guía de precios para producir Reels y TikToks: qué influye en el coste, modelos de tarifa y qué esperar al contratar una agencia de contenido.",
    category: "Precios",
    date: "2026-06-10",
    updated: "2026-10-29",
    readingMinutes: 6,
    keywords: [
      "cuánto cuesta un reel",
      "precio reel instagram",
      "tarifas agencia contenido",
      "presupuesto contenido redes sociales",
    ],
    excerpt:
      "El precio de un Reel puede ir de unos pocos euros a varios cientos. Te explicamos qué influye de verdad en el coste y cómo elegir sin tirar el dinero.",
    relatedLanding: {
      href: "/agencia-de-reels-barcelona",
      label: "Ver agencia de Reels y TikTok",
    },
    content: [
      {
        type: "p",
        text: "Es la primera pregunta que nos hace casi todo el mundo: ¿cuánto cuesta un Reel? La respuesta corta: va de unos pocos euros, si solo pagas la edición sobre material que grabas tú, a varios cientos por pieza si encargas la producción completa (guion, rodaje y edición) a una agencia. Y si lo contratas dentro de un pack mensual en vez de por pieza suelta, el coste por vídeo baja bastante. La respuesta larga depende de varios factores, así que vamos a desglosarlos para que puedas comparar presupuestos con criterio.",
      },
      { type: "h2", text: "Qué influye en el precio de un Reel" },
      {
        type: "p",
        text: "No todos los Reels cuestan lo mismo porque no todos requieren el mismo trabajo. Estos son los factores que más mueven el presupuesto:",
      },
      {
        type: "ul",
        items: [
          "Preproducción: idea, guion y planificación. Un Reel con un buen gancho pensado vale mucho más que uno improvisado.",
          "Rodaje: ¿grabas tú y nosotros editamos, o nos desplazamos con equipo, iluminación y dirección?",
          "Edición y motion: ritmo de montaje, subtítulos, grafismos y efectos suman horas de postproducción.",
          "Volumen: producir 12 piezas al mes sale mucho más rentable por unidad que encargar una suelta.",
          "Estrategia: un Reel dentro de un plan de contenido rinde más que uno aislado.",
        ],
      },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "Modelos de tarifa habituales" },
      {
        type: "p",
        text: "En el mercado conviven tres formas de cobrar contenido: por pieza suelta, por pack mensual y por retainer estratégico. La pieza suelta es cara por unidad y poco eficiente. El pack mensual (por ejemplo, 8-12 Reels al mes) es lo más común porque da consistencia, que es lo que de verdad mueve el algoritmo. El retainer añade estrategia, medición y talento, y es para marcas que quieren tratar las redes como un canal de negocio serio.",
      },
      { type: "h2", text: "¿Freelance o agencia?" },
      {
        type: "p",
        text: "Un freelance suele ser más barato por pieza, pero tú asumes la coordinación, la estrategia y los imprevistos. Una agencia cuesta más, pero tienes un equipo completo (guion, rodaje, edición, talento) y entregas constantes sin que tengas que estar encima. Si publicas poco y esporádico, un freelance puede bastar; si quieres crecer de verdad, la consistencia de una agencia sale a cuenta.",
      },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Lo que de verdad importa" },
      {
        type: "p",
        text: "El Reel más barato es carísimo si nadie lo ve. Antes de mirar solo el precio, pregunta qué incluye: ¿hay estrategia detrás? ¿te aseguran una cadencia? ¿optimizan según resultados? En Maen Studios trabajamos con planes mensuales adaptados a cada marca. Si quieres un presupuesto a medida, escríbenos y lo preparamos sin compromiso.",
      },
    ],
    faq: [
      {
        q: "¿Es más barato un Reel suelto o dentro de un pack mensual?",
        a: "Por pieza, el pack mensual sale más barato: al agrupar varios Reels en el mismo rodaje y la misma edición, el coste por vídeo baja frente a encargar uno suelto. Por eso la mayoría de agencias trabajan con packs de varias piezas al mes en vez de cobrar por unidad.",
      },
      {
        q: "¿Qué factores influyen más en el precio de un Reel?",
        a: "Sobre todo cuatro: la preproducción (idea y guion), el rodaje (si grabas tú o se desplaza un equipo con cámara e iluminación), la edición (ritmo, subtítulos y motion) y si el Reel forma parte de una estrategia de contenido o va suelto.",
      },
      {
        q: "¿Me conviene más un freelance o una agencia?",
        a: "Si publicas poco y de forma puntual, un freelance suele ser más barato por pieza y puede bastarte. Si quieres publicar con regularidad, una agencia te da el equipo completo (guion, rodaje, edición y talento) con entregas constantes sin que tengas que coordinar cada encargo.",
      },
    ],
  },
  {
    slug: "reels-que-funcionan-estructura",
    image: "/blog/fotos/reels-que-funcionan-estructura.jpg",
    title: "Cómo hacer Reels que funcionan: la estructura que retiene",
    description:
      "La anatomía de un Reel que la gente termina de ver: gancho, desarrollo y cierre. Errores frecuentes y cómo mejorar la retención en Instagram y TikTok.",
    category: "Estrategia",
    date: "2026-06-18",
    updated: "2026-11-05",
    readingMinutes: 7,
    keywords: [
      "cómo hacer reels que funcionan",
      "gancho reel",
      "retención instagram",
      "estructura reel viral",
    ],
    excerpt:
      "El 80% del rendimiento de un Reel se decide en los 3 primeros segundos. Esta es la estructura que usamos para que la gente no haga scroll.",
    relatedLanding: {
      href: "/agencia-de-reels-barcelona",
      label: "Ver agencia de Reels y TikTok",
    },
    content: [
      {
        type: "p",
        text: "Un buen Reel no es cuestión de suerte ni de que la cámara sea cara. Es estructura. Cuando entiendes cómo funciona la retención, dejas de publicar a ciegas y empiezas a diseñar piezas pensadas para que la gente se quede.",
      },
      {
        type: "p",
        text: "La respuesta corta es siempre la misma: un Reel que funciona tiene gancho (los primeros 3 segundos, para que nadie haga scroll), desarrollo (ritmo sin caídas, para que nadie se vaya a mitad) y cierre (una llamada a la acción, para que el algoritmo premie la pieza). Vamos parte por parte.",
      },
      { type: "h2", text: "El gancho: los primeros 3 segundos" },
      {
        type: "p",
        text: "En los primeros segundos el espectador decide si sigue o hace scroll. El gancho tiene que prometer valor, generar curiosidad o provocar una emoción inmediata. Puede ser visual (un plano potente), verbal (una frase que interpela) o de texto en pantalla. Si el gancho falla, da igual lo bueno que sea el resto.",
      },
      {
        type: "ul",
        items: [
          "Empieza por el momento más impactante, no por la introducción.",
          "Usa texto en pantalla que resuma la promesa del vídeo.",
          "Evita presentaciones largas: nadie espera a que «vayas al grano».",
        ],
      },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "El desarrollo: mantener el ritmo" },
      {
        type: "p",
        text: "Una vez tienes la atención, hay que sostenerla. Aquí manda el ritmo de montaje: cortes ágiles, cambios de plano, subtítulos y una progresión clara. Cada segundo tiene que dar una razón para seguir viendo. Si notas que hay un tramo donde el vídeo «se cae», ahí es donde pierdes gente.",
      },
      { type: "h2", text: "El cierre: llamada a la acción" },
      {
        type: "p",
        text: "El final decide qué pasa después: un like, un guardado, un comentario o una visita a tu perfil. Un cierre que invita a interactuar (una pregunta, un «guárdalo para luego», un bucle que reinicia el vídeo) multiplica el alcance porque el algoritmo premia la interacción y el tiempo de visionado.",
      },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Errores que matan la retención" },
      {
        type: "ul",
        items: [
          "Introducciones largas antes de aportar valor.",
          "Vídeos sin subtítulos (la mayoría ve sin sonido).",
          "Formato horizontal o mal encuadrado para móvil.",
          "Publicar sin un objetivo claro para cada pieza.",
        ],
      },
      {
        type: "p",
        text: "En Maen Studios diseñamos cada Reel con esta estructura desde el guion. ¿Quieres contenido pensado para retener y no solo para rellenar el feed? Cuéntanos tu proyecto.",
      },
    ],
    faq: [
      {
        q: "¿Cuál es la estructura de un Reel que funciona?",
        a: "Gancho, desarrollo y cierre. El gancho ocupa los primeros 3 segundos y decide si la persona sigue o hace scroll; el desarrollo mantiene el ritmo con cortes ágiles, cambios de plano y subtítulos para que nadie se caiga a mitad del vídeo; el cierre invita a interactuar (una pregunta, un «guárdalo para luego», un bucle) para que el algoritmo premie la pieza.",
      },
      {
        q: "¿Cuánto debe durar el gancho de un Reel?",
        a: "Los primeros 3 segundos son los que deciden si la persona sigue viendo o hace scroll, así que el gancho tiene que entrar ahí: con un plano potente, una frase que interpele o texto en pantalla que resuma la promesa del vídeo.",
      },
      {
        q: "¿Por qué la gente deja de ver un Reel a mitad?",
        a: "Normalmente porque el ritmo de montaje se cae: faltan cortes, cambios de plano o subtítulos, y cada segundo sin una razón para seguir viendo es un punto de fuga. Ahí es donde se pierde la mayoría de la audiencia, no en el gancho.",
      },
      {
        q: "¿Qué tiene que tener el cierre de un Reel para que funcione?",
        a: "Una llamada a la acción que invite a interactuar: una pregunta, un «guárdalo para luego» o un bucle que reinicia el vídeo. El algoritmo premia la interacción y el tiempo de visionado, así que el cierre importa tanto como el gancho.",
      },
    ],
  },
  {
    slug: "estrategia-contenido-restaurantes",
    relatedLanding: {
      href: "/creacion-de-contenido-gastronomico",
      label: "Ver creación de contenido gastronómico",
    },
    image: "/blog/fotos/estrategia-contenido-restaurantes.jpg",
    title: "Estrategia de contenido para restaurantes: cómo llenar tu local con Reels",
    description:
      "Cómo usar Reels y TikTok para atraer clientes a tu restaurante: tipos de contenido, frecuencia y errores que hacen que tus vídeos no lleguen a nadie.",
    category: "Sectores",
    date: "2026-06-25",
    updated: "2026-11-12",
    readingMinutes: 6,
    keywords: [
      "contenido para restaurantes",
      "reels restaurantes",
      "marketing gastronómico redes sociales",
      "cómo promocionar un restaurante en instagram",
    ],
    excerpt:
      "La gente elige dónde comer con el móvil en la mano. Si tu restaurante no aparece en Reels, estás perdiendo mesas. Así se hace bien.",
    content: [
      {
        type: "p",
        text: "Hoy la carta más importante de tu restaurante no está en la mesa: está en Instagram y TikTok. Antes de reservar, la gente busca, mira Reels y decide con los ojos. Trabajamos con varios locales de Barcelona y esto es lo que de verdad funciona.",
      },
      { type: "h2", text: "Qué contenido grabar" },
      {
        type: "ul",
        items: [
          "Plato estrella en primer plano: el clásico que nunca falla. Vapor, textura, el corte perfecto.",
          "Detrás de la barra o la cocina: el proceso genera confianza y deseo.",
          "El ambiente del local: la gente no solo elige comida, elige una experiencia.",
          "Las personas: el equipo, los clientes, las caras. La cercanía vende.",
          "Novedades y temporada: platos nuevos, eventos, cartas de temporada.",
        ],
      },
      { type: "img", src: "/clients/tram-tram/poster.jpg", alt: "Fotograma del reel que produjimos para Tram-Tram: restaurante familiar · sarrià, barcelona", caption: "Tram-Tram — Restaurante familiar · Sarrià, Barcelona" },
      { type: "h2", text: "Con qué frecuencia publicar" },
      {
        type: "p",
        text: "La consistencia importa más que la cantidad. Es mejor publicar 3 Reels buenos a la semana de forma sostenida que 10 una semana y nada el mes siguiente. El algoritmo premia a las cuentas activas y constantes, y tu comunidad necesita verte con regularidad para acordarse de ti a la hora de reservar.",
      },
      { type: "h2", text: "Errores habituales" },
      {
        type: "ul",
        items: [
          "Grabar en horizontal o con mala luz: el móvil come de noche.",
          "Vídeos largos sin gancho: en gastronomía el deseo entra por los ojos, rápido.",
          "No usar la ubicación ni los hashtags locales: pierdes el tráfico de gente cercana.",
          "No responder ni aprovechar los comentarios: cada interacción es alcance.",
        ],
      },
      { type: "img", src: "/clients/tinto/poster.jpg", alt: "Fotograma del reel que produjimos para Tinto: restaurante · barcelona", caption: "Tinto — Restaurante · Barcelona" },
      { type: "h2", text: "De los Reels a las mesas" },
      {
        type: "p",
        text: "El objetivo no es acumular visualizaciones, es llenar el local. Por eso cada pieza debe tener intención: dar hambre, mostrar el ambiente y facilitar la reserva. En Maen Studios producimos el contenido de restaurantes y bares de Barcelona de principio a fin. Si quieres que tu local no pare de sonar, hablemos.",
      },
    ],
    faq: [
      {
        q: "¿Con qué frecuencia hay que publicar Reels para que funcione?",
        a: "Más que la cantidad, importa la constancia: es mejor publicar 3 Reels buenos a la semana de forma sostenida que 10 una semana y nada al mes siguiente. El algoritmo premia a las cuentas activas y la comunidad necesita verte con regularidad para acordarse de ti a la hora de reservar.",
      },
      {
        q: "¿Qué tipo de contenido funciona mejor para un restaurante en redes?",
        a: "El plato estrella en primer plano, el proceso en cocina o detrás de la barra, el ambiente del local, las personas del equipo y las novedades de temporada. Son los cinco tipos de pieza que mejor convierten visualizaciones en reservas.",
      },
      {
        q: "¿Qué errores hacen que los Reels de un restaurante no funcionen?",
        a: "Los más habituales son grabar en horizontal o con mala luz, hacer vídeos largos sin un gancho inicial, no usar la ubicación ni los hashtags locales y no responder a los comentarios, que es donde está buena parte del alcance.",
      },
    ],
  },
  {
    slug: "que-es-ugc-como-usarlo",
    image: "/blog/fotos/que-es-ugc-como-usarlo.jpg",
    title: "Qué es el UGC y cómo usarlo para vender más",
    description:
      "UGC (contenido generado por creadores): qué es, por qué funciona mejor que la publicidad tradicional y cómo integrarlo en la estrategia de tu marca.",
    category: "UGC",
    date: "2026-07-01",
    updated: "2026-11-19",
    readingMinutes: 5,
    keywords: [
      "qué es el ugc",
      "ugc marketing",
      "contenido generado por usuarios",
      "creadores de contenido para marcas",
    ],
    excerpt:
      "El UGC parece contenido de un amigo, no un anuncio. Por eso convierte tanto. Te explicamos qué es y cómo aprovecharlo.",
    relatedLanding: {
      href: "/talents",
      label: "Ver red de creadores UGC",
    },
    content: [
      {
        type: "p",
        text: "UGC son las siglas de User Generated Content: contenido generado por usuarios o creadores, con un estilo natural y cercano, como si lo hubiera grabado un amigo con el móvil. Es una de las herramientas más potentes del marketing en redes actual, y no por casualidad.",
      },
      { type: "h2", text: "Por qué funciona tan bien" },
      {
        type: "p",
        text: "La gente confía más en personas que en marcas. Un vídeo donde alguien real prueba un producto y cuenta su experiencia genera mucha más confianza que un anuncio pulido. Además, el UGC encaja de forma natural en el feed: no interrumpe, se integra. Eso reduce el rechazo a la publicidad y aumenta la conversión.",
      },
      { type: "img", src: "/clients/pigili-originals/poster.jpg", alt: "Fotograma del reel que produjimos para Pigili Originals: marca con carácter propio", caption: "Pigili Originals — Marca con carácter propio" },
      { type: "h2", text: "Tipos de UGC" },
      {
        type: "ul",
        items: [
          "Testimonios: alguien cuenta su experiencia con el producto.",
          "Unboxing y reviews: primera impresión y demostración de uso.",
          "Tutoriales: cómo se usa el producto en el día a día.",
          "Contenido de estilo de vida: el producto integrado en una escena real.",
        ],
      },
      { type: "h2", text: "UGC no es lo mismo que influencers" },
      {
        type: "p",
        text: "Un error común: confundir UGC con marketing de influencers. Un influencer publica en su perfil y te aporta su audiencia. El UGC lo publicas tú (en tu perfil o en tus anuncios) y lo que aportan los creadores es el formato auténtico. Son estrategias complementarias, no lo mismo.",
      },
      { type: "img", src: "/clients/mimosas/poster.jpg", alt: "Fotograma del reel que produjimos para Mimosas: marca lifestyle", caption: "Mimosas — Marca lifestyle" },
      { type: "h2", text: "Cómo empezar" },
      {
        type: "p",
        text: "Lo ideal es trabajar con creadores que encajen con la voz de tu marca y producir piezas pensadas para tus objetivos. En Maen Studios conectamos marcas con talento y producimos campañas de UGC de principio a fin. Si quieres contenido que genere confianza y venda, escríbenos.",
      },
    ],
    faq: [
      {
        q: "¿Quién es el dueño del vídeo, la marca o el creador?",
        a: "Se acuerda como parte de la colaboración con el creador: lo habitual es cerrar los derechos de uso para que la marca pueda publicar el contenido en su perfil y en campañas de Ads, que es como gestionamos cada campaña de UGC en Maen Studios.",
      },
      {
        q: "¿Dónde se usa el contenido UGC?",
        a: "En dos sitios sobre todo: el perfil de la marca y los anuncios (Ads). Ahí es donde más se nota la diferencia con un anuncio tradicional, porque se integra en el feed en vez de interrumpirlo.",
      },
      {
        q: "¿Cuánto cuesta un vídeo de UGC?",
        a: "Depende del creador, la duración de la pieza y los derechos de uso que necesites. Explicamos qué mueve el precio de un vídeo de este tipo en nuestra guía de cuánto cuesta un Reel.",
      },
    ],
  },
  {
    slug: "agencia-vs-freelance-contenido",
    image: "/blog/fotos/agencia-vs-freelance-contenido.jpg",
    title: "Agencia de contenido vs freelance: ¿qué le conviene a tu marca?",
    description:
      "Diferencias reales entre contratar una agencia de contenido y un freelance: coste, consistencia, capacidad y estrategia. Cómo elegir según tu marca.",
    category: "Negocio",
    date: "2026-07-04",
    updated: "2026-12-03",
    readingMinutes: 5,
    keywords: [
      "agencia vs freelance",
      "contratar agencia de contenido",
      "agencia social media",
      "gestión redes sociales marca",
    ],
    excerpt:
      "¿Freelance o agencia? No hay una respuesta universal, pero sí una que encaja mejor con tu momento. Te ayudamos a decidir.",
    relatedLanding: {
      href: "/community-manager-madrid",
      label: "Ver community manager en Madrid",
    },
    content: [
      {
        type: "p",
        text: "Cuando una marca decide tomarse en serio sus redes, aparece la duda: ¿contrato a un freelance o a una agencia? Ambas opciones son válidas, pero resuelven problemas distintos. Vamos a ver las diferencias reales sin humo.",
      },
      {
        type: "p",
        text: "La respuesta corta: si publicas poco y de forma puntual, un freelance suele bastar; si necesitas constancia, varias disciplinas a la vez (estrategia, rodaje, edición, talento) y no quieres gestionarlo tú día a día, conviene una agencia. Con eso ya tienes el titular; vamos a verlo con detalle para que decidas con criterio.",
      },
      { type: "h2", text: "El freelance: agilidad y precio" },
      {
        type: "p",
        text: "Un freelance suele ser más económico y ágil para tareas concretas: editar unos vídeos, grabar un día, sacar adelante una pieza puntual. El inconveniente es la dependencia de una sola persona: su disponibilidad, sus vacaciones y su rango de habilidades marcan tu límite. La estrategia y la coordinación, además, suelen recaer en ti.",
      },
      { type: "img", src: "/clients/pigili-originals/poster.jpg", alt: "Fotograma del reel que produjimos para Pigili Originals: marca con carácter propio", caption: "Pigili Originals — Marca con carácter propio" },
      { type: "h2", text: "La agencia: equipo y consistencia" },
      {
        type: "p",
        text: "Una agencia te da un equipo completo: estrategia, guion, rodaje, edición, motion y talento, coordinados desde un único punto de contacto. Eso se traduce en entregas constantes, más capacidad de producción y una visión de marca a largo plazo. Cuesta más, pero eliminas la gestión y ganas fiabilidad.",
      },
      { type: "h2", text: "Cómo decidir" },
      {
        type: "ul",
        items: [
          "Publicas poco y esporádico → un freelance puede bastar.",
          "Quieres crecer con constancia y sin gestionar tú el día a día → agencia.",
          "Necesitas varias disciplinas (estrategia + rodaje + edición + talento) → agencia.",
          "Tienes un pico puntual de trabajo → freelance.",
        ],
      },
      { type: "img", src: "/clients/mimosas/poster.jpg", alt: "Fotograma del reel que produjimos para Mimosas: marca lifestyle", caption: "Mimosas — Marca lifestyle" },
      { type: "h2", text: "Nuestra recomendación" },
      {
        type: "p",
        text: "Si las redes son un canal importante para tu negocio, la consistencia lo es todo, y ahí una agencia marca la diferencia. En Maen Studios funcionamos como tu departamento de contenido externo: un equipo que piensa, produce y publica por ti. Si quieres ver cómo encajaría en tu marca, cuéntanos tu proyecto.",
      },
    ],
    faq: [
      {
        q: "¿Puedo empezar con un freelance y pasar después a una agencia?",
        a: "Sí, es un camino habitual: muchas marcas arrancan con un freelance para validar que las redes funcionan y, cuando necesitan más constancia y volumen, dan el salto a una agencia. No hace falta decidir para siempre en el primer contrato.",
      },
      {
        q: "¿Qué pasa si el freelance no puede asumir más trabajo o deja de estar disponible?",
        a: "Es el riesgo principal de depender de una sola persona: sus vacaciones, una baja o simplemente no tener hueco paran tu calendario de publicación. Una agencia reparte ese riesgo entre varias personas del equipo.",
      },
      {
        q: "¿Se pueden combinar agencia y freelance?",
        a: "Sí: es frecuente usar una agencia para la estrategia y la producción constante, y recurrir a un freelance puntual para una pieza concreta o un pico de trabajo que no justifica ampliar el contrato principal.",
      },
      {
        q: "¿Cuánto cuesta cada opción?",
        a: "Depende del volumen y de si necesitas solo gestión o también producción de vídeo y foto: el freelance suele tener un coste de entrada menor, y la agencia mete más disciplinas dentro del mismo precio mensual.",
      },
    ],
  },
  {
    slug: "agencia-de-contenido-madrid-como-elegir",
    image: "/blog/fotos/agencia-de-contenido-madrid-como-elegir.jpg",
    title: "Cómo elegir una agencia de contenido en Madrid (guía 2026)",
    description:
      "Qué mirar antes de contratar una agencia de contenido en Madrid: qué debe incluir la propuesta, qué precios son realistas, qué preguntas hacer y las señales de alarma.",
    category: "Guías",
    date: "2026-07-02",
    updated: "2026-12-24",
    readingMinutes: 7,
    keywords: [
      "agencia de contenido Madrid",
      "elegir agencia redes sociales Madrid",
      "agencia social media Madrid precios",
      "productora audiovisual Madrid",
    ],
    excerpt:
      "En Madrid hay cientos de agencias que prometen lo mismo. Estas son las preguntas que separan a las que producen de las que solo venden powerpoints.",
    relatedLanding: {
      href: "/agencia-de-contenido-madrid",
      label: "Ver agencia de contenido en Madrid",
    },
    content: [
      {
        type: "p",
        text: "Buscar «agencia de contenido en Madrid» devuelve cientos de resultados que dicen casi lo mismo: creatividad, estrategia, resultados. El problema es que la propuesta solo se distingue cuando ya has firmado. La respuesta corta: la que conviene es la que produce con equipo propio (no solo subcontrata), te enseña piezas que gestiona ahora mismo y pone por escrito cuántas piezas entrega al mes, cuántas jornadas de rodaje incluye y quién aprueba antes de publicar. Esta guía es lo que nosotros miraríamos si estuviéramos al otro lado de la mesa.",
      },
      { type: "h2", text: "1. Que produzcan de verdad, no solo que planifiquen" },
      {
        type: "p",
        text: "Hay dos tipos de agencia: la que diseña una estrategia y subcontrata el rodaje, y la que graba y edita con equipo propio. La primera te cobra un intermediario y multiplica los plazos; la segunda responde de la pieza final. Pregunta siempre quién sostiene la cámara y quién monta: si la respuesta es «un colaborador», sabrás qué esperar cuando haya que repetir un plano.",
      },
      { type: "img", src: "/clients/burmet/poster.jpg", alt: "Fotograma del reel que produjimos para Burmet: hamburguesas a la brasa · madrid", caption: "Burmet — Hamburguesas a la brasa · Madrid" },
      { type: "h2", text: "2. Pide ver piezas, no un dosier de logos" },
      {
        type: "p",
        text: "Un portfolio con veinte marcas conocidas no dice nada si el trabajo fue una campaña puntual de hace tres años. Pide tres cuentas que lleven gestionando ahora mismo y míralas en Instagram o TikTok: ¿publican con constancia?, ¿las piezas mantienen una línea reconocible?, ¿los primeros segundos enganchan? Eso es lo que vas a recibir tú.",
      },
      { type: "h2", text: "3. Que la propuesta diga qué recibes cada mes" },
      {
        type: "p",
        text: "Una buena propuesta se lee en un minuto y responde a cuatro cosas: cuántas piezas al mes, de qué tipo, cuántas jornadas de rodaje incluye y quién publica. Si alguna de esas cuatro está en modo «según necesidades», acabarás discutiéndolo cada mes.",
      },
      {
        type: "ul",
        items: [
          "Número de piezas mensuales cerrado y por escrito.",
          "Jornadas de rodaje incluidas y coste de las adicionales.",
          "Quién escribe los guiones y quién aprueba antes de publicar.",
          "Plazo de entrega desde el rodaje y número de revisiones incluidas.",
          "Qué pasa con los brutos: si son tuyos y si te los entregan.",
        ],
      },
      { type: "img", src: "/clients/don-lay/poster.jpg", alt: "Fotograma del reel que produjimos para Don Lay: alta cocina cantonesa · madrid", caption: "Don Lay — Alta cocina cantonesa · Madrid" },
      { type: "h2", text: "4. Precios realistas en el mercado de Madrid" },
      {
        type: "p",
        text: "Madrid tiene precios algo por encima de la media española por coste de estructura y competencia por el talento. Un plan mensual serio con dirección creativa, jornada de rodaje y de 8 a 12 piezas editadas rara vez baja de la franja media de mercado. Si alguien te ofrece 20 vídeos al mes por un precio de saldo, o graba todo en una tarde sin guion, o está usando plantillas. Ninguna de las dos cosas construye marca.",
      },
      { type: "h2", text: "5. Cercanía: no es un detalle menor" },
      {
        type: "p",
        text: "Si tu negocio necesita rodajes recurrentes —restauración, retail, servicios con local—, que la agencia esté en la ciudad importa. Se traduce en poder grabar el mismo día que surge una oportunidad, en visitas para entender el sitio antes de rodar y en no pagar desplazamientos en cada factura. Nuestra oficina de Madrid está en Calle de Génova 3, a minutos de Chamberí, Salamanca y Chueca.",
      },
      { type: "h2", text: "Señales de alarma" },
      {
        type: "ul",
        items: [
          "Prometen viralidad o un número concreto de seguidores.",
          "No enseñan trabajo actual, solo casos antiguos.",
          "El presupuesto no detalla piezas ni rodajes.",
          "Permanencias largas sin salida antes del primer ciclo de resultados.",
          "Nadie del equipo que te atiende va a tocar tu cuenta después.",
        ],
      },
      {
        type: "p",
        text: "Si quieres contrastar una propuesta que ya tienes sobre la mesa, escríbenos: te decimos con franqueza si el precio y el alcance tienen sentido, aunque acabes contratando a otros.",
      },
    ],
    faq: [
      {
        q: "¿Qué diferencia hay entre una agencia que produce y una que subcontrata?",
        a: "La que produce tiene equipo propio de rodaje y edición y responde por la pieza final. La que subcontrata añade un intermediario, lo que suele multiplicar los plazos y diluir quién es responsable si hay que repetir algo. Pregúntalo directamente antes de firmar: quién sostiene la cámara y quién monta.",
      },
      {
        q: "¿Qué debería enseñarme la agencia antes de contratar?",
        a: "Pide ver tres cuentas que esté gestionando ahora mismo, no un dosier de logos de campañas antiguas. Míralas en Instagram o TikTok: si publican con constancia, si mantienen una línea visual reconocible y si los primeros segundos enganchan, eso es lo que vas a recibir tú.",
      },
      {
        q: "¿Cuánto cuesta una agencia de contenido en Madrid?",
        a: "Madrid tiene precios algo por encima de la media española por coste de estructura y competencia por el talento. Un plan mensual serio con dirección creativa, jornada de rodaje y de 8 a 12 piezas editadas rara vez baja de la franja media del mercado; mucho volumen a precio de saldo suele significar plantillas o rodajes sin guion.",
      },
      {
        q: "¿Tiene que estar la agencia en Madrid?",
        a: "Si tu negocio necesita rodajes recurrentes —restauración, retail, servicios con local—, ayuda que esté en la ciudad: permite grabar el mismo día que surge una oportunidad y evita pagar desplazamientos en cada factura. Para una marca sin local físico, ese punto pesa menos.",
      },
    ],
  },
  {
    slug: "cuanto-cuesta-community-manager",
    image: "/blog/fotos/cuanto-cuesta-community-manager.jpg",
    title: "¿Cuánto cuesta un community manager en 2026?",
    description:
      "Precios reales de un community manager en España: freelance, agencia o interno. Qué incluye cada opción y cómo saber cuál le conviene a tu negocio.",
    category: "Precios",
    date: "2026-07-09",
    updated: "2026-12-31",
    readingMinutes: 6,
    keywords: [
      "cuánto cuesta un community manager",
      "precio community manager",
      "community manager precios",
      "community manager presupuesto",
      "tarifas community manager España",
      "community manager freelance o agencia",
    ],
    excerpt:
      "Freelance, agencia o interno: las tres opciones cuestan cosas distintas y resuelven problemas distintos. Te contamos qué esperar de cada una.",
    /* El post que responde a «community manager precios» y «presupuesto» no
       enlazaba a ninguna landing comercial. Va a la de Barcelona y no a la de
       Madrid porque la de Madrid ya recibe el enlace del artículo de agencia
       vs freelance, y una página recién creada es la que más necesita que algo
       apunte hacia ella. */
    relatedLanding: {
      href: "/community-manager-barcelona",
      label: "Ver community manager en Barcelona",
    },
    /* Sin FAQ hasta hoy, y es lo que mas rinde en una busqueda de precio:
       Google la usa para el fragmento destacado y para «otras preguntas».
       Las cuatro salen de lo que la gente escribe de verdad segun Search
       Console: «precios», «presupuesto» y «freelance». Ninguna respuesta lleva
       una cifra inventada: lo que se explica es de que depende. */
    faq: [
      {
        q: "¿Cuánto cuesta un community manager al mes?",
        a: "No hay una tarifa única porque no se vende lo mismo en todos los casos. Lo que mueve el precio es cuántos canales llevas, con qué frecuencia se publica y, sobre todo, si el contenido se produce o solo se programa. Publicar material que ya existe cuesta una fracción de lo que cuesta grabarlo, editarlo y publicarlo. Pide siempre un presupuesto cerrado que diga qué incluye.",
      },
      {
        q: "¿Qué debería incluir el presupuesto de un community manager?",
        a: "Como mínimo: calendario editorial aprobado antes de publicar, publicación en los canales acordados, respuesta a comentarios y mensajes, y un reporte mensual. Si además entra producción de contenido, el presupuesto debe decir cuántas piezas y cuántas jornadas de rodaje. Un presupuesto que solo pone «gestión de redes» no se puede comparar con otro.",
      },
      {
        q: "¿Sale más barato un freelance que una agencia?",
        a: "Por hora, casi siempre sí. La diferencia aparece con el volumen y con la continuidad: con un freelance dependes de una persona, de sus vacaciones y de su carga de trabajo, y si no produce contenido tendrás que contratarlo aparte. Una agencia cuesta más por mes y cubre equipo, producción y sustituciones. Cuál conviene depende del volumen que necesites sostener.",
      },
      {
        q: "¿Por qué varía tanto el precio entre una propuesta y otra?",
        a: "Casi siempre porque no están ofreciendo lo mismo. Las diferencias grandes suelen estar en si se incluye producción de contenido, en el número de piezas al mes y en si alguien responde a la comunidad o solo se programan publicaciones. Comparar precios sin comparar el alcance del servicio lleva a elegir mal.",
      },
    ],
    content: [
      {
        type: "p",
        text: "No hay un precio único para un community manager: vas a encontrar propuestas desde cien euros al mes hasta varios miles, y esa horquilla tan amplia es real. La razón es que «community manager» significa cosas muy distintas según quién lo diga: desde alguien que programa publicaciones hasta un equipo que produce el contenido, lo publica y responde a la comunidad. Vamos a ordenarlo para que sepas qué estás pagando en cada caso.",
      },
      { type: "h2", text: "Qué incluye realmente el servicio" },
      {
        type: "ul",
        items: [
          "Calendario editorial: qué se publica, cuándo y con qué objetivo.",
          "Publicación y programación en cada plataforma.",
          "Interacción: responder comentarios y mensajes directos.",
          "Escucha y moderación: gestionar críticas y menciones.",
          "Informe mensual con métricas y decisiones para el mes siguiente.",
        ],
      },
      {
        type: "p",
        text: "Ojo con un matiz que cambia el precio por completo: ¿el community manager crea el contenido o solo lo publica? Publicar material que ya existe es una parte del trabajo. Producir los vídeos y las fotos es otra muy distinta, y es donde está el grueso del coste.",
      },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "Freelance" },
      {
        type: "p",
        text: "Es la opción más económica y la más habitual para negocios que empiezan. Funciona bien si ya tienes material que publicar y necesitas orden y constancia. El límite aparece cuando hay que producir vídeo: pocos freelances cubren guion, rodaje y edición con el nivel que exigen hoy Reels y TikTok, y las vacaciones o una baja dejan la cuenta parada.",
      },
      { type: "h2", text: "Agencia" },
      {
        type: "p",
        text: "Cuesta más al mes, pero incluye el equipo entero: dirección creativa, producción, edición y gestión. Tiene sentido cuando el contenido es un canal de venta y no un adorno, cuando necesitas volumen constante o cuando no quieres depender de una sola persona. En Maen Studios trabajamos así: un punto de contacto y un equipo detrás.",
      },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Interno (en plantilla)" },
      {
        type: "p",
        text: "Un perfil junior en plantilla parece barato hasta que sumas salario, seguridad social, equipo, licencias de software y el tiempo de alguien que lo dirija. Sale a cuenta cuando el volumen es alto y continuo, y sobre todo cuando el contenido es el núcleo del negocio. Para la mayoría de pymes, un interno solo cubre la parte de gestión y sigue necesitando producción externa.",
      },
      { type: "h2", text: "Cómo decidir sin equivocarte" },
      {
        type: "p",
        text: "Haz una pregunta sencilla: ¿el problema es que no publico, o que lo que publico no es lo bastante bueno? Si es lo primero, con gestión basta. Si es lo segundo, necesitas producción. Contratar gestión cuando el problema es el contenido es la forma más rápida de gastar doce meses sin mover una sola métrica.",
      },
      {
        type: "p",
        text: "¿Quieres saber qué necesita tu caso? Cuéntanos qué publicas ahora y te decimos qué encaja, sin compromiso.",
      },
    ],
  },
  {
    slug: "precio-video-corporativo-empresa",
    image: "/blog/fotos/precio-video-corporativo-empresa.jpg",
    title: "Cuánto cuesta un vídeo corporativo para una empresa",
    description:
      "Qué influye en el precio de un vídeo corporativo o de marca: preproducción, equipo, jornada de rodaje, postproducción y derechos. Con rangos orientativos.",
    category: "Precios",
    date: "2026-07-16",
    updated: "2026-08-13",
    readingMinutes: 6,
    keywords: [
      "precio vídeo corporativo",
      "cuánto cuesta un vídeo de empresa",
      "presupuesto vídeo marca",
      "productora vídeo corporativo",
    ],
    excerpt:
      "Un vídeo de marca no se cotiza por minutos, se cotiza por jornadas y por equipo. Desglosamos las partidas para que sepas leer cualquier presupuesto.",
    content: [
      {
        type: "p",
        text: "Cuando pides presupuesto para un vídeo corporativo, la primera pregunta que recibes suele ser «¿de cuánto tiempo?». Es la pregunta equivocada: un vídeo de un minuto puede costar más que uno de cinco. Lo que se cotiza es el trabajo que hay detrás, no la duración del archivo final.",
      },
      { type: "h2", text: "Las partidas de cualquier presupuesto" },
      {
        type: "ul",
        items: [
          "Preproducción: reunión, concepto, guion, guion técnico y plan de rodaje.",
          "Equipo humano: dirección, cámara, sonido, iluminación y producción.",
          "Equipo técnico: cámaras, ópticas, luces, audio y, si hace falta, dron.",
          "Jornada de rodaje: la unidad real de coste; media jornada o jornada completa.",
          "Postproducción: montaje, etalonaje, grafismo, mezcla de sonido y música.",
          "Derechos: música licenciada, actores, locutor y usos publicitarios.",
        ],
      },
      { type: "img", src: "/clients/gozice/poster.jpg", alt: "Fotograma del reel que produjimos para Gozice: marca de producto", caption: "Gozice — Marca de producto" },
      { type: "h2", text: "Qué dispara el precio" },
      {
        type: "p",
        text: "Cuatro cosas: rodar en varias localizaciones (cada cambio cuesta horas), necesitar actores o talento, exigir motion graphics elaborados y pedir versiones en varios idiomas o formatos. Nada de eso es caprichoso, pero conviene saber cuál de las cuatro estás activando cuando pides «algo cinematográfico».",
      },
      { type: "h2", text: "El error más común: un solo vídeo" },
      {
        type: "p",
        text: "Muchas empresas invierten todo el presupuesto anual en una pieza institucional de tres minutos que ve poca gente y envejece en un año. Con esa misma jornada de rodaje se pueden sacar la pieza principal y una decena de cortes verticales para redes, anuncios y web. Planificar el rodaje pensando en todos los formatos desde el guion es lo que multiplica el retorno.",
      },
      { type: "img", src: "/clients/te-pone/poster.jpg", alt: "Fotograma del reel que produjimos para Té Pone: marca de producto", caption: "Té Pone — Marca de producto" },
      { type: "h2", text: "Cómo pedir presupuesto y comparar bien" },
      {
        type: "p",
        text: "Dile a la productora qué quieres conseguir y dónde se va a ver la pieza, no cómo quieres que se haga. Y compara siempre lo mismo: jornadas incluidas, número de entregables y versiones, rondas de revisión y qué pasa con el material bruto. Dos presupuestos con precios muy distintos suelen estar cotizando trabajos muy distintos.",
      },
      {
        type: "p",
        text: "En Maen Studios producimos tanto la pieza de marca como todo el contenido derivado para redes. Cuéntanos qué necesitas y te preparamos un presupuesto desglosado por partidas.",
      },
    ],
  },
  {
    slug: "cada-cuanto-publicar-redes-sociales",
    image: "/blog/fotos/cada-cuanto-publicar-redes-sociales.jpg",
    title: "¿Cada cuánto hay que publicar en redes sociales?",
    description:
      "Frecuencia recomendada de publicación en Instagram, TikTok y YouTube según el tamaño de tu marca, y por qué la constancia importa más que el volumen.",
    category: "Estrategia",
    date: "2026-07-23",
    updated: "2026-08-13",
    readingMinutes: 5,
    keywords: [
      "cada cuánto publicar en instagram",
      "frecuencia publicación redes sociales",
      "cuántos reels al mes",
      "calendario de publicación marca",
    ],
    excerpt:
      "Publicar más no siempre es mejor. Publicar irregular siempre es peor. Esta es la frecuencia que recomendamos según el momento de cada marca.",
    content: [
      {
        type: "p",
        text: "Es la pregunta que más nos hacen después del precio. La respuesta corta: la frecuencia que puedas sostener seis meses seguidos sin bajar la calidad. La larga necesita algún matiz más.",
      },
      { type: "h2", text: "Por qué la constancia gana al volumen" },
      {
        type: "p",
        text: "Los algoritmos de Instagram y TikTok necesitan datos para entender a quién enseñar tu contenido. Una cuenta que publica dos veces por semana durante seis meses acumula mucha más información útil que una que publica quince piezas un mes y desaparece dos. Además, tu audiencia aprende cuándo esperarte. Un parón de tres semanas cuesta más de lo que suma una semana de publicar cada día.",
      },
      { type: "img", src: "/clients/pigili-originals/poster.jpg", alt: "Fotograma del reel que produjimos para Pigili Originals: marca con carácter propio", caption: "Pigili Originals — Marca con carácter propio" },
      { type: "h2", text: "Frecuencia recomendada por plataforma" },
      {
        type: "ul",
        items: [
          "Instagram: de 3 a 5 piezas por semana entre Reels y carruseles, más stories casi a diario.",
          "TikTok: de 3 a 7 vídeos por semana; es la plataforma que más premia el volumen.",
          "YouTube Shorts: de 2 a 4 por semana, normalmente reaprovechando lo vertical.",
          "LinkedIn: de 2 a 3 publicaciones por semana si vendes a empresas.",
        ],
      },
      { type: "h2", text: "Según el momento de tu marca" },
      {
        type: "p",
        text: "Si estás empezando, prioriza encontrar qué formatos funcionan: 8 piezas al mes bien pensadas te dan señales claras. Si ya tienes una comunidad activa, sube a 12 o 16 para aprovechar el alcance. Y si estás en campaña —una apertura, un lanzamiento, una temporada fuerte—, concentra el esfuerzo esas semanas en lugar de repartirlo de forma plana todo el año.",
      },
      { type: "img", src: "/clients/mimosas/poster.jpg", alt: "Fotograma del reel que produjimos para Mimosas: marca lifestyle", caption: "Mimosas — Marca lifestyle" },
      { type: "h2", text: "Cómo sostener el ritmo sin morir en el intento" },
      {
        type: "p",
        text: "Casi nadie puede grabar cada día. Lo que sí funciona es concentrar la producción: una jornada de rodaje bien planificada da material para tres o cuatro semanas de publicaciones. Ese es exactamente el modelo con el que trabajamos con nuestros clientes: rodamos por bloques, editamos por lotes y entregamos con calendario.",
      },
      {
        type: "p",
        text: "Si te cuesta mantener la cadencia, probablemente el problema no sea la disciplina sino el sistema de producción. Escríbenos y lo montamos.",
      },
    ],
  },
  {
    slug: "tiktok-para-marcas-guia",
    image: "/blog/fotos/tiktok-para-marcas-guia.jpg",
    title: "TikTok para marcas: guía práctica para empezar bien",
    description:
      "Cómo debe entrar una marca en TikTok en 2026: qué contenido funciona, qué tono usar, cómo reaprovechar los Reels y los errores que hunden una cuenta nueva.",
    category: "Estrategia",
    date: "2026-07-30",
    updated: "2026-08-13",
    readingMinutes: 7,
    keywords: [
      "tiktok para marcas",
      "estrategia tiktok empresa",
      "cómo empezar en tiktok marca",
      "contenido tiktok negocio",
    ],
    excerpt:
      "TikTok no es Instagram con otro logo. Estas son las diferencias que de verdad cambian cómo tienes que producir.",
    content: [
      {
        type: "p",
        text: "Muchas marcas abren TikTok subiendo los mismos Reels que ya publican en Instagram y concluyen a los dos meses que «TikTok no funciona para nosotros». El problema no es la plataforma: es que se comporta de otra manera y exige otra forma de producir.",
      },
      { type: "h2", text: "La diferencia clave: descubrimiento, no seguidores" },
      {
        type: "p",
        text: "En Instagram tu contenido llega sobre todo a quien ya te sigue. En TikTok, el «Para ti» reparte casi todo entre gente que no te conoce. Eso tiene dos consecuencias: una cuenta nueva puede tener alcance desde el primer día, y cada vídeo tiene que entenderse sin contexto previo. Nada de «como os contaba la semana pasada».",
      },
      { type: "img", src: "/clients/pigili-originals/poster.jpg", alt: "Fotograma del reel que produjimos para Pigili Originals: marca con carácter propio", caption: "Pigili Originals — Marca con carácter propio" },
      { type: "h2", text: "Qué contenido funciona" },
      {
        type: "ul",
        items: [
          "Proceso: cómo se hace tu producto, con detalle real y sin pulir de más.",
          "Personas: caras del equipo hablando a cámara; la marca sin cara rinde peor.",
          "Utilidad concreta: algo que el espectador pueda aplicar hoy mismo.",
          "Formatos de la plataforma: audios del momento, cortes rápidos, texto en pantalla.",
          "Respuesta a comentarios en vídeo: alimenta la conversación y el alcance.",
        ],
      },
      { type: "h2", text: "El tono: menos anuncio, más conversación" },
      {
        type: "p",
        text: "TikTok castiga lo que parece publicidad. Un plano de producto perfectamente iluminado con música épica se salta en medio segundo. Lo que retiene es alguien contando algo con naturalidad, aunque el encuadre sea imperfecto. Esto no significa bajar la calidad: significa que la producción tiene que trabajar para que no se note.",
      },
      { type: "img", src: "/clients/mimosas/poster.jpg", alt: "Fotograma del reel que produjimos para Mimosas: marca lifestyle", caption: "Mimosas — Marca lifestyle" },
      { type: "h2", text: "Reaprovechar sí, copiar y pegar no" },
      {
        type: "p",
        text: "Puedes usar el mismo rodaje para Instagram y TikTok, pero el montaje debe cambiar: en TikTok el gancho es más directo, el ritmo más rápido y el texto en pantalla más presente. Y quita siempre la marca de agua de otra plataforma: la propia app reduce el alcance de lo que reconoce como importado.",
      },
      { type: "h2", text: "Errores que hunden una cuenta nueva" },
      {
        type: "ul",
        items: [
          "Publicar solo promociones y ofertas.",
          "Abandonar a las tres semanas porque «no despega».",
          "No responder comentarios, que es donde se construye la comunidad.",
          "Cambiar de línea visual cada mes y no ser reconocible.",
        ],
      },
      {
        type: "p",
        text: "Producimos TikTok y Reels para marcas de restauración, moda y producto desde Barcelona y Madrid. Si quieres entrar bien, cuéntanos tu proyecto.",
      },
    ],
  },
  {
    slug: "preparar-local-dia-de-rodaje",
    image: "/blog/fotos/preparar-local-dia-de-rodaje.jpg",
    title: "Cómo preparar tu negocio para un día de rodaje de contenido",
    description:
      "Checklist para que una jornada de grabación en tu local salga bien: qué preparar, cuándo grabar, qué necesita el equipo y cómo sacar contenido para semanas.",
    category: "Producción",
    date: "2026-08-06",
    updated: "2026-12-10",
    readingMinutes: 5,
    keywords: [
      "día de rodaje contenido",
      "preparar grabación local negocio",
      "cómo grabar reels en mi negocio",
      "jornada de rodaje redes sociales",
    ],
    excerpt:
      "Una jornada bien preparada da material para un mes. Una improvisada da tres vídeos y un mal recuerdo. Esta es nuestra checklist.",
    relatedLanding: {
      href: "/productora-audiovisual-barcelona",
      label: "Ver productora audiovisual en Barcelona",
    },
    content: [
      {
        type: "p",
        text: "Un día de rodaje de contenido es la jornada en la que se graba, por bloques, el material de fotos y vídeo que después alimenta varias semanas de publicaciones en redes: no se improvisa sobre la marcha, se planifica antes para aprovechar cada hora. El día de rodaje es donde se decide casi todo: si llega bien preparado, salen de él tres o cuatro semanas de contenido; si se improvisa, se va la mañana en resolver cosas que se podían haber previsto por WhatsApp. Esto es lo que pedimos a nuestros clientes antes de cada jornada.",
      },
      { type: "h2", text: "Antes del rodaje" },
      {
        type: "ul",
        items: [
          "Elige la franja horaria con menos afluencia: normalmente media mañana o antes de abrir.",
          "Avisa al equipo: quién sale a cámara y quién puede ayudar si hace falta.",
          "Ten el producto listo y en buen estado; si es comida, calcula raciones extra.",
          "Revisa el espacio: orden, luz natural disponible y enchufes accesibles.",
          "Confirma qué se puede mostrar y qué no (zonas privadas, proveedores, precios).",
        ],
      },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "Qué necesita el equipo al llegar" },
      {
        type: "p",
        text: "Poca cosa, pero importa: un sitio donde dejar el material, acceso a corriente y alguien del negocio disponible para decisiones rápidas. Los rodajes se atascan cuando hay que esperar a que alguien apruebe si se puede mover una mesa o abrir una persiana.",
      },
      { type: "h2", text: "Sacar el máximo a la jornada" },
      {
        type: "p",
        text: "Grabamos por bloques pensando ya en el calendario del mes: piezas de producto, piezas de proceso, planos de ambiente, alguna a cámara y recursos sueltos para montar más adelante. Ese banco de recursos es lo que permite que las semanas flojas no queden vacías y que se pueda reaccionar a una novedad sin volver a montar un rodaje.",
      },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Después: el material no se queda parado" },
      {
        type: "p",
        text: "Cuando termina el rodaje empieza el montaje por lotes. Entregamos las piezas con la cadencia acordada, no todas de golpe, para que la publicación siga un calendario y podamos ajustar según lo que funcione. Si un formato rinde, se le da más recorrido en la siguiente tanda.",
      },
      {
        type: "p",
        text: "Rodamos en Barcelona y Madrid cada semana. Si quieres ver cómo sería una jornada en tu local, escríbenos.",
      },
    ],
    faq: [
      {
        q: "¿Qué es un día de rodaje de contenido?",
        a: "Es la jornada en la que se graba, por bloques, el material de fotos y vídeo que luego se monta y se publica durante varias semanas. No es grabar una pieza suelta: es aprovechar una sola visita para dejar producto, proceso, ambiente y recursos sueltos listos para todo el calendario.",
      },
      {
        q: "¿Qué tengo que tener listo en mi negocio antes del rodaje?",
        a: "Sobre todo: elegir la franja con menos afluencia, avisar al equipo de quién sale a cámara, tener el producto en buen estado, revisar el espacio (orden, luz natural, enchufes) y tener claro qué se puede mostrar y qué no.",
      },
      {
        q: "¿Qué necesita el equipo de grabación al llegar a mi local?",
        a: "Poca cosa, pero importa: un sitio donde dejar el material, acceso a corriente y alguien del negocio disponible para decisiones rápidas, como mover una mesa o abrir una persiana sin tener que esperar.",
      },
      {
        q: "¿Qué pasa con el material después del día de rodaje?",
        a: "No se queda parado: empieza el montaje por lotes y las piezas se entregan con una cadencia acordada, no todas de golpe, para que la publicación siga un calendario y se pueda dar más recorrido a lo que mejor funcione.",
      },
    ],
  },
  {
    slug: "contenido-redes-sociales-tiendas-moda",
    relatedLanding: {
      href: "/contenido-moda",
      label: "Ver creación de contenido de moda",
    },
    image: "/blog/fotos/contenido-redes-sociales-tiendas-moda.jpg",
    title: "Contenido en redes para marcas de moda y tiendas de ropa",
    description:
      "Cómo debe comunicar una marca de moda en Instagram y TikTok: tipos de pieza que venden, calendario por temporada y errores frecuentes en retail.",
    category: "Sectores",
    date: "2026-08-11",
    updated: "2026-12-17",
    readingMinutes: 6,
    keywords: [
      "contenido para marcas de moda",
      "instagram tienda de ropa",
      "marketing redes moda",
      "reels marca de ropa",
    ],
    excerpt:
      "En moda el producto entra por los ojos, pero lo que vende es el contexto: quién lo lleva, cómo y para qué momento.",
    content: [
      {
        type: "p",
        text: "La moda parte con ventaja en redes: el producto es visual y la gente ya busca inspiración. El problema es que casi todas las marcas publican lo mismo —producto sobre fondo neutro y algún flatlay— y el feed acaba siendo intercambiable.",
      },
      { type: "h2", text: "Las piezas que de verdad funcionan" },
      {
        type: "ul",
        items: [
          "Prenda en movimiento: cómo cae, cómo se ajusta, cómo se ve al andar.",
          "Estilismo: la misma prenda en tres looks distintos.",
          "Detalle y calidad: costuras, tejido, acabados; justifica el precio sin decirlo.",
          "Detrás del proceso: taller, materiales, quién lo fabrica.",
          "Comunidad: clientes reales llevando la marca (UGC).",
        ],
      },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "El contexto vende más que el producto" },
      {
        type: "p",
        text: "Una camisa sobre una percha es un catálogo. La misma camisa en alguien que sale a cenar un jueves es una decisión de compra. Cuando el espectador se imagina usándola, el producto deja de competir solo por precio. Por eso rodamos con personas y en situaciones reconocibles siempre que podemos.",
      },
      { type: "h2", text: "Calendario por temporada" },
      {
        type: "p",
        text: "El retail de moda vive de picos: cambio de temporada, rebajas, campaña navideña, vuelta al cole. El error habitual es empezar a producir cuando el pico ya ha llegado. El contenido de una campaña se graba con semanas de antelación, se publica en la ventana buena y deja recursos para sostener las semanas valle que vienen después.",
      },
      { type: "img", src: "/clients/canallita/poster.jpg", alt: "Fotograma del reel que produjimos para Canallita: moda para machos", caption: "Canallita — Moda para machos" },
      { type: "h2", text: "UGC: la palanca más rentable del sector" },
      {
        type: "p",
        text: "En moda, el contenido de creadores y de clientes rinde especialmente bien porque aporta la prueba social que la marca no puede darse a sí misma. Funciona mejor con varios perfiles medianos y bien elegidos que con un solo nombre grande: más formatos, más públicos y un coste más razonable.",
      },
      { type: "h2", text: "Errores frecuentes" },
      {
        type: "ul",
        items: [
          "Publicar solo cuando hay descuento.",
          "Cambiar la línea visual en cada campaña y no ser reconocible.",
          "Fotos preciosas y vídeo inexistente: hoy el alcance está en vertical.",
          "No responder los mensajes donde preguntan talla, stock o envío.",
        ],
      },
      {
        type: "p",
        text: "Trabajamos con marcas de moda y streetwear como Macala, Canallita o Aluxe. Si quieres contenido que se sostenga toda la temporada, cuéntanos tu proyecto.",
      },
    ],
    faq: [
      {
        q: "¿Qué tipo de contenido funciona mejor para una marca de moda en redes?",
        a: "El que muestra la prenda en movimiento, el mismo producto en varios estilismos, el detalle de tejido y acabados, el proceso de fabricación y clientes reales llevando la marca (UGC). El producto solo sobre fondo neutro es justo lo que menos diferencia a una marca del resto del feed.",
      },
      {
        q: "¿Cuándo hay que empezar a grabar el contenido de una temporada?",
        a: "Con semanas de antelación al pico de venta —cambio de temporada, rebajas, campaña de Navidad, vuelta al cole—, para publicarlo en la ventana buena y dejar recursos para las semanas valle que vienen después. Empezar a producir cuando el pico ya ha llegado es el error más habitual del sector.",
      },
      {
        q: "¿Conviene trabajar con influencers o con contenido de clientes (UGC)?",
        a: "En moda el UGC y el contenido de creadores rinden especialmente bien porque aportan la prueba social que la marca no puede darse a sí misma. Suele funcionar mejor repartido entre varios perfiles medianos bien elegidos que concentrado en un único nombre grande.",
      },
      {
        q: "¿Qué errores hacen que el contenido de una tienda de ropa no funcione?",
        a: "Publicar solo cuando hay descuento, cambiar la línea visual en cada campaña y dejar de ser reconocible, cuidar la foto pero no el vídeo vertical —que es donde está hoy el alcance— y no responder los mensajes donde preguntan talla, stock o envío.",
      },
    ],
  },
  {
    slug: "contenido-redes-sociales-bares-coctelerias",
    image: "/blog/fotos/contenido-redes-sociales-bares-coctelerias.jpg",
    title: "Contenido en redes para bares y coctelerías: qué funciona de noche",
    description:
      "Cómo grabar y publicar contenido para bares, coctelerías y locales de noche: qué falla con poca luz, qué formatos llenan mesa y cuándo publicar cada cosa.",
    category: "Sectores",
    date: "2026-09-08",
    readingMinutes: 6,
    keywords: [
      "contenido redes sociales bares",
      "instagram para coctelerías",
      "reels bar de noche",
      "marketing para bares y locales de copas",
      "contenido ocio nocturno",
    ],
    excerpt:
      "De noche la cámara lo tiene todo en contra: poca luz, mucho ruido y el local lleno. Así grabamos los bares y coctelerías con los que trabajamos.",
    content: [
      {
        type: "p",
        text: "Un bar de noche es el sitio más difícil que hay para grabar y, a la vez, el negocio que más depende de que alguien vea algo en el móvil y decida venir. Nadie reserva una copa con dos semanas de antelación: se decide a las nueve, mirando historias. Eso cambia por completo cómo hay que trabajar la cuenta.",
      },
      {
        type: "p",
        text: "Llevamos varios locales de noche en Barcelona —un piano bar, una coctelería y un sitio de hot dogs y cócteles— y todo lo que viene aquí sale de rodar en ellos, no de un manual.",
      },
      { type: "h2", text: "La luz es el problema, y no se arregla con mejor cámara" },
      {
        type: "p",
        text: "Con poca luz cualquier cámara sube la sensibilidad, y al subirla aparece ruido y los colores se van. Por eso tantos vídeos de bares se ven sucios y verdosos: no es el móvil, es la física. La solución no es comprar otro equipo, es grabar donde sí hay luz y aprovechar la que el local ya tiene.",
      },
      {
        type: "ul",
        items: [
          "Rodamos el producto antes de abrir, con luz propia, y guardamos ese material para todo el mes.",
          "El ambiente sí se graba de noche, pero apoyándonos en lo que ya ilumina: la barra, los neones, la vela de la mesa.",
          "Un plano corto siempre aguanta mejor que uno general: menos superficie oscura y el foco donde interesa.",
          "El grano se nota más cuanto más se mueve la cámara. De noche, planos quietos.",
        ],
      },
      { type: "img", src: "/clients/gran-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Gran Tonino: piano bar · barcelona", caption: "Gran Tonino — Piano bar · Barcelona" },
      { type: "h2", text: "Qué se graba en un bar" },
      {
        type: "p",
        text: "La copa es lo obvio y es lo que menos rinde sola. Un cóctel quieto sobre la barra es una foto bonita que no cuenta nada. Lo que para el scroll es el gesto: el hielo cayendo, el cítrico exprimiéndose, el líquido subiendo por el vaso. La coctelería tiene la suerte de que su producto se prepara delante del cliente, y eso ya es una escena.",
      },
      {
        type: "ul",
        items: [
          "La preparación de la copa, en plano cerrado y con sonido real.",
          "La carta nueva, presentada por quien la ha creado.",
          "El local llenándose: no el local lleno, sino el momento en que se llena.",
          "La gente que ya está dentro, siempre con permiso y sin convertirlo en un anuncio.",
        ],
      },
      { type: "h2", text: "El calendario de un bar no se parece al de un restaurante" },
      {
        type: "p",
        text: "Un restaurante puede programar el contenido de la semana el lunes. Un bar no: la decisión de salir se toma el mismo día, muchas veces con un par de horas de margen. Por eso separamos las dos capas y las tratamos distinto.",
      },
      {
        type: "ul",
        items: [
          "Los reels van programados y buscan que te descubra gente que no te sigue. Trabajan a semanas vista.",
          "Las historias van del día: quién toca esta noche, si queda sitio, la copa nueva. Trabajan a horas vista.",
        ],
      },
      {
        type: "p",
        text: "Confundirlas es el error más común. Un local que solo publica historias no crece nunca, porque solo las ve quien ya le sigue. Y uno que solo publica reels queda muy bien y tiene la barra vacía un jueves.",
      },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "La música es la mitad del vídeo, y es la que da problemas" },
      {
        type: "p",
        text: "En un bar el sonido ambiente es parte de lo que quieres vender, pero si en la grabación suena un tema comercial, la plataforma puede silenciar el vídeo o limitar su alcance sin avisar. Lo resolvemos grabando el ambiente por separado —conversación, hielo, cristal— y montándolo con música de la biblioteca de la propia red social, que además es la que el algoritmo mueve mejor.",
      },
      { type: "h2", text: "Lo que no funciona, por mucho que se repita" },
      {
        type: "ul",
        items: [
          "El cartel del evento como publicación. Es un PDF en una red de vídeo: no lo ve nadie que no te siga ya.",
          "Publicar solo cuando hay fiesta. Las semanas normales son las que sostienen la cuenta.",
          "Grabar a las dos de la mañana con el local a tope y esperar que se vea bien.",
          "Copiar el tono de una discoteca cuando lo tuyo es una coctelería de barrio. El público no es el mismo y se nota.",
        ],
      },
      { type: "h2", text: "Cómo medimos si está funcionando" },
      {
        type: "p",
        text: "En hostelería nocturna los «me gusta» dicen poco. Miramos los guardados y los compartidos, que es lo que hace alguien cuando está decidiendo dónde ir con otra persona, y los mensajes preguntando por reservas o por la carta. Si un formato trae conversaciones, se repite; si solo trae likes, se cambia.",
      },
      {
        type: "p",
        text: "Rodamos en Barcelona y Madrid cada semana. Si llevas un bar o una coctelería y quieres ver cómo sería una jornada en tu local, escríbenos.",
      },
    ],
  },
  {
    slug: "que-incluye-el-servicio-de-produccion-audiovisual",
    image: "/blog/fotos/que-incluye-el-servicio-de-produccion-audiovisual.jpg",
    title: "Qué incluye el servicio de producción audiovisual",
    description: "Qué cubre exactamente un servicio de producción audiovisual: preproducción, rodaje, montaje y entrega. Qué preguntar antes de contratar.",
    category: "Negocio",
    date: "2026-09-25",
    readingMinutes: 5,
    keywords: ["qué incluye el servicio de producción audiovisual", "servicio de producción audiovisual", "contratar producción audiovisual", "qué es la producción audiovisual", "presupuesto producción audiovisual"],
    excerpt: "«Producción audiovisual» significa cosas distintas según quién la venda. Esto es lo que suele incluir de verdad, y lo que conviene preguntar antes de firmar.",
    content: [
      { type: "p", text: "«Producción audiovisual» es una de esas frases que aparece en todas las propuestas y no dice gran cosa por sí sola. Puede cubrir una sesión de una hora con el móvil en trípode o un rodaje de dos días con equipo de iluminación, y el precio cambia en consecuencia. Si estás mirando presupuestos y quieres saber qué deberías estar recibiendo por lo que pagas, esto es lo que suele incluir el servicio, por fases, y qué preguntar antes de firmar." },
      { type: "h2", text: "Preproducción: lo que pasa antes de que llegue nadie con una cámara" },
      { type: "p", text: "La parte que menos se ve es la que más decide el resultado. Antes del rodaje hay que cerrar qué se va a grabar, en qué orden y con qué recursos, y eso no se improvisa el mismo día." },
      { type: "ul", items: [
        "Guion o escaleta: qué planos hacen falta y en qué orden, no una idea general de «algo de producto y algo de ambiente».",
        "Plan de rodaje con horarios: cuánto dura cada bloque, para no ocupar tu local más de lo necesario.",
        "Localización: si se rueda en tu espacio, en plató o hace falta permiso, se resuelve antes, no en la puerta.",
        "Referencias visuales: para que el criterio de cámara y de montaje esté acordado antes de grabar, no se discuta después.",
      ] },
      { type: "p", text: "Una propuesta que salta directa de «qué quieres grabar» a una fecha de rodaje se está saltando esta fase. Se nota después, cuando faltan planos o el rodaje se alarga porque nadie tenía claro qué tocaba hacer en cada momento." },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "El día de rodaje: quién viene y qué trae" },
      { type: "p", text: "Lo que necesitas del equipo que llega es poco, pero concreto: quién sostiene la cámara, quién dirige y quién decide si un plano vale o hay que repetirlo. En un rodaje pequeño puede ser la misma persona; en uno más grande, roles separados." },
      { type: "p", text: "El tiempo también es parte del servicio. Una jornada mal calculada acaba en dos horas de más o en planos que se sacrifican porque no queda tiempo. Antes de contratar, pregunta cuántas horas incluye el presupuesto y qué pasa si el rodaje se alarga: si es una franja abierta o si las horas extra se facturan aparte." },
      { type: "p", text: "Si el rodaje es en un negocio que sigue abierto —un restaurante, una tienda—, esto importa todavía más. Un equipo que entra con un plan claro y equipo ligero graba lo pactado y se va sin interrumpir el servicio; uno que llega a improvisar sobre la marcha ocupa el doble de tiempo y de espacio." },
      { type: "h2", text: "Postproducción: del material en bruto a la pieza que se publica" },
      { type: "p", text: "Rodar es la mitad del trabajo. Lo grabado en bruto no se puede publicar tal cual: hace falta seleccionar tomas, montar, corregir el color para que la luz sea consistente entre planos, meter subtítulos y, si el proyecto lo pide, motion graphics o grafismo. Esta fase suele llevar más horas que el propio rodaje, aunque sea la que menos se pregunta al pedir presupuesto." },
      { type: "p", text: "Aquí es donde más varía la calidad entre proveedores con el mismo precio de rodaje. Dos productoras pueden cobrar lo mismo por un día de grabación y entregar resultados muy distintos según cuántas horas de montaje incluya realmente el paquete." },
      { type: "p", text: "También es la fase donde se decide si el archivo final es tuyo de verdad. Pregunta en qué formato lo recibes, si incluye los proyectos de edición abiertos o solo el vídeo exportado, y cuánto tiempo se queda el material disponible después de la entrega." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Los formatos de entrega" },
      { type: "p", text: "El mismo rodaje casi nunca sirve para un único sitio. Un vídeo pensado para Instagram necesita formato vertical y un ritmo de corte más rápido; uno para la web o YouTube funciona mejor en horizontal y con planos más largos; una campaña de pago suele pedir versiones cortas de pocos segundos. Un servicio de producción completo entrega ya adaptado a cada uso, no un único archivo que luego hay que recortar por tu cuenta." },
      { type: "p", text: "Los subtítulos entran en el mismo paquete y no son un detalle menor: la mayoría de la gente ve vídeo en redes sin sonido, así que un vídeo sin subtítulos pierde a buena parte de quien lo empieza a ver en los primeros segundos." },
      { type: "h2", text: "Lo que no suele estar incluido (y conviene preguntar)" },
      { type: "p", text: "Hay partidas que quedan fuera del presupuesto base con más frecuencia de la que parece, y es mejor saberlo antes de firmar que descubrirlo en la factura final." },
      { type: "ul", items: [
        "Talento: si aparecen actores o modelos que no son parte del equipo del cliente, suele facturarse aparte.",
        "Alquiler de localización: un plató o un espacio externo tiene coste propio, distinto del servicio de producción.",
        "Jornadas o planos adicionales fuera de lo pactado en el plan de rodaje.",
        "Número de revisiones incluidas en el montaje: sin límite pactado, cada ronda extra puede sumar.",
        "El material en bruto: si el archivo original es tuyo al terminar o se queda solo con la pieza montada.",
      ] },
      { type: "p", text: "Ninguna de estas partidas es mala señal por sí sola. Lo que sí lo es que no aparezcan mencionadas hasta que ya has aceptado el presupuesto." },
      { type: "h2", text: "Pieza suelta o servicio recurrente" },
      { type: "p", text: "La producción audiovisual se contrata de dos formas distintas y conviene no confundirlas. Como pieza suelta: un rodaje puntual para un vídeo corporativo, un evento o un lanzamiento, con entrega cerrada y fin del proyecto. Y como servicio recurrente: rodajes periódicos que alimentan un calendario de publicación continuo, donde cada jornada se planifica pensando en varias semanas de contenido y no en una única pieza." },
      { type: "p", text: "La diferencia no es solo de volumen. Un servicio recurrente permite repartir el coste de preproducción entre más piezas y mantener una línea visual constante entre rodajes, algo que una pieza suelta no puede ofrecer por definición." },
      { type: "p", text: "Si vas a comparar presupuestos, pide que cada uno detalle estas mismas fases: qué incluye la preproducción, cuántas horas de rodaje, cuántas de montaje y en qué formatos se entrega. Es la forma más rápida de saber si estás comparando dos servicios equivalentes o uno completo contra otro a medias." },
    ],
  },
  {
    slug: "trabajais-en-toda-espana-o-solo-en-barcelona",
    image: "/clients/macala/poster.jpg",
    title: "¿Trabajáis en toda España o solo en Barcelona y Madrid?",
    description: "Qué parte del trabajo de una agencia de contenido exige estar in situ y cuál se hace en remoto, y qué preguntar si tu negocio no está en Barcelona ni Madrid.",
    category: "Negocio",
    date: "2026-09-29",
    readingMinutes: 5,
    keywords: ["dónde estáis y trabajáis en toda España", "agencia de contenido a distancia", "trabajar con una agencia de contenido de otra ciudad", "rodaje remoto redes sociales", "community management en remoto"],
    excerpt: "Tener oficina en dos ciudades no significa trabajar solo con dos ciudades. Esto es lo que cambia de verdad según dónde esté tu negocio.",
    content: [
      { type: "p", text: "Cada semana llega alguna variante de la misma pregunta: «¿trabajáis solo en Barcelona?», «¿podéis grabar en Bilbao?», «¿hace falta que vengáis en persona?». La respuesta corta ya está en la web: tenemos oficina en Barcelona y en Madrid, y producimos contenido para marcas de toda España. La respuesta larga es más útil, porque explica qué cambia según dónde esté tu negocio y qué no cambia nada." },
      { type: "h2", text: "Las dos oficinas y lo que significan de verdad" },
      { type: "p", text: "Tenemos sede en el Carrer del Bruc 61, en el Eixample de Barcelona, y en la Calle de Génova 3, en el centro de Madrid. Eso no quiere decir que solo trabajemos con marcas de esas dos ciudades. Significa que, cuando hace falta grabar en persona, el equipo sale desde la oficina más cercana al lugar del rodaje." },
      { type: "p", text: "Para un negocio de Barcelona o Madrid capital eso es casi inmediato: se llega, se rueda y se vuelve el mismo día sin coste añadido. Para un negocio de otra ciudad, el desplazamiento entra en la planificación como una partida más, igual que el resto de la jornada. No es un impedimento, pero sí una variable que hay que tener en cuenta al calcular cuántas veces al año merece la pena que alguien se mueva a grabar." },
      { type: "img", src: "/clients/parfumerie/poster.jpg", alt: "Fotograma del reel que produjimos para Parfumerie: el club donde el cóctel se vuelve perfume · barcelona", caption: "Parfumerie — El club donde el cóctel se vuelve perfume · Barcelona" },
      { type: "h2", text: "Lo que sí necesita que alguien se desplace" },
      { type: "p", text: "Si tu contenido depende del sitio —un restaurante, una tienda, un local, un evento—, alguien tiene que estar delante con una cámara. No hay forma de grabar el ambiente de una coctelería, el corte de un plato o cómo se prueba una prenda en remoto. Aquí el modelo es siempre el mismo, esté el negocio a la vuelta de la esquina o a seiscientos kilómetros:" },
      { type: "ul", items: [
        "Se planifica una jornada de rodaje con guion y plan de horarios cerrados antes de llegar, no sobre la marcha.",
        "El equipo se desplaza desde la oficina más cercana al lugar del rodaje.",
        "Una sola jornada bien planificada produce material para varias semanas de publicaciones, no solo para el día en cuestión.",
        "Cuantas más piezas salgan de la misma jornada, más se reparte el coste del desplazamiento entre ellas.",
      ] },
      { type: "p", text: "Por eso, cuando el negocio está lejos de las dos oficinas, tiene más sentido concentrar varias jornadas de rodaje al año en vez de pedir visitas sueltas cada pocas semanas: el desplazamiento se amortiza mejor y el resultado por pieza sale más rentable." },
      { type: "h2", text: "Lo que se hace en remoto sin perder nada" },
      { type: "p", text: "Hay tres partes del servicio que no dependen de estar en el mismo sitio que tú: la dirección creativa (decidir qué se grava y por qué), la edición (montar lo grabado, sea quien sea quien lo grabó) y el community management (llevar el calendario, publicar y responder comentarios y mensajes). Esas tres partes se hacen en remoto sin que cambie nada del resultado, estés en Sevilla, en Bilbao o en un pueblo pequeño." },
      { type: "p", text: "La coordinación se resuelve por videollamada y por un calendario compartido, igual que si el equipo estuviera en la sala de al lado. Lo que importa aquí no es la distancia, sino tener claro desde el principio quién aprueba cada pieza y en qué plazo, porque eso decide si el calendario de publicación se cumple o se retrasa." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "El UGC: cuando ni el rodaje exige desplazarse" },
      { type: "p", text: "Hay un tipo de contenido que se salta incluso la parte del rodaje presencial: el UGC, el contenido grabado por un creador con su propio móvil. Si el formato es un creador probando un producto en su casa o en su día a día, no hace falta que nadie se desplace a ningún sitio. El producto se envía por correo, el creador grava con libertad dentro del guion acordado y la dirección creativa y la edición se hacen desde donde esté el equipo." },
      { type: "p", text: "Es la vía más práctica para una marca de producto físico que no tiene un local que enseñar: una tienda online, una marca de cosmética, un ecommerce. La distancia deja de importar porque no hay ningún rodaje que coordinar en un sitio concreto." },
      { type: "h2", text: "Qué sector pide qué modelo" },
      { type: "p", text: "La decisión no es una preferencia nuestra, la marca el propio negocio. Si lo que vende una marca es una experiencia física —un local, un ambiente, un servicio que pasa por un espacio—, el rodaje presencial no se puede sustituir por nada: es lo único que enseña de verdad ese espacio. Si lo que vende es un producto que viaja igual de bien que una caja de correos, el UGC cubre buena parte de las necesidades sin depender de ninguna oficina." },
      { type: "ul", items: [
        "Restauración, retail con local físico, servicios presenciales: piden rodaje in situ con cierta frecuencia.",
        "Producto y ecommerce: encajan bien con UGC y necesitan mucho menos desplazamiento.",
        "Marcas con las dos cosas —un local y también producto que se envía— suelen combinar ambos modelos según la pieza.",
      ] },
      { type: "h2", text: "Qué preguntar antes de contratar a distancia" },
      { type: "p", text: "Si estás valorando trabajar con una agencia que no tiene oficina en tu ciudad, hay preguntas que conviene hacer antes de firmar, no después del primer rodaje fallido:" },
      { type: "ul", items: [
        "¿Cuántas jornadas de rodaje presencial incluye el plan al año y quién cubre el desplazamiento?",
        "¿Qué pasa si un rodaje se alarga o hay que repetir una toma: se factura aparte o entra en lo pactado?",
        "¿Quién aprueba el contenido grabado en remoto y con qué plazo de revisión?",
        "¿El material en bruto es tuyo al terminar, o solo recibes la pieza ya montada?",
      ] },
      { type: "p", text: "Si tu negocio no está en Barcelona ni en Madrid, esto es lo que cambia de verdad: no el resultado final, sino cómo se organiza la parte presencial y con qué frecuencia. El resto del trabajo —la idea, el montaje, la gestión diaria— es exactamente el mismo, esté el equipo a la vuelta de la esquina o a seiscientos kilómetros." },
    ],
  },
  {
    slug: "podeis-grabar-en-madrid",
    image: "/clients/burmet/poster.jpg",
    title: "¿Podéis grabar en Madrid?",
    description: "Qué cubrimos desde la oficina de Madrid, hasta dónde llegamos y cómo se organiza una jornada de rodaje en la ciudad.",
    category: "Negocio",
    date: "2026-10-06",
    readingMinutes: 5,
    keywords: ["podéis grabar en Madrid", "rodaje de contenido en Madrid", "grabar reels en Madrid", "cobertura de rodaje en la Comunidad de Madrid", "productora de contenido en Madrid"],
    excerpt: "Sí, grabamos en Madrid. Esto es lo que cubre la oficina de Génova 3 y cómo se monta una jornada de rodaje en la ciudad.",
    content: [
      { type: "p", text: "Esta es de las preguntas que más llegan por el formulario de contacto: ¿podéis grabar en Madrid? La respuesta corta ya está en la web, en las preguntas frecuentes: sí, desde nuestra oficina de Calle de Génova 3 cubrimos rodajes en la ciudad y en toda la Comunidad de Madrid, con el mismo equipo y el mismo estándar de producción que en Barcelona. La respuesta larga explica qué significa eso en la práctica." },
      { type: "h2", text: "Qué tipo de rodaje cubrimos" },
      { type: "p", text: "No hay un único formato. Cada semana salimos a grabar cosas distintas, y el equipo que sostiene la cámara es el mismo sea cual sea el encargo:" },
      { type: "ul", items: [
        "Local: restaurantes, tiendas, clínicas, gimnasios, cualquier negocio con un espacio que enseñar.",
        "Producto: packshots, mesa de producto, el momento en que algo se sirve, se prueba o se empaqueta.",
        "Eventos: inauguraciones, showrooms, jornadas puntuales que no se repiten.",
        "Contenido con creadores: coordinamos a la persona que grava en el local cuando el formato pide una cara delante de cámara.",
      ] },
      { type: "p", text: "No cambiamos de equipo según el tipo de encargo ni según la ciudad. Quien dirige la jornada en Madrid es el mismo equipo que dirige en Barcelona, con el mismo guion previo y la misma forma de montar después." },
      { type: "img", src: "/clients/don-lay/poster.jpg", alt: "Fotograma del reel que produjimos para Don Lay: alta cocina cantonesa · madrid", caption: "Don Lay — Alta cocina cantonesa · Madrid" },
      { type: "h2", text: "Quién llega el día del rodaje" },
      { type: "p", text: "Normalmente se desplazan dos personas: quien dirige y sostiene la cámara, y quien lleva el sonido y la segunda angulación cuando la pieza lo pide. No hace falta despejar el local ni montar un plató: la cámara, el trípode, la luz y el micro de corbata caben en un par de bolsas y se instalan en quince o veinte minutos, normalmente en una esquina que no estorbe al servicio." },
      { type: "p", text: "Si hay que repetir una toma porque ha entrado un cliente en el fondo o el plato ha salido torcido, se repite ahí mismo. Lo que no se resuelve el mismo día son los imprevistos grandes —un local cerrado por una avería, un proveedor que no llega—, y para esos casos avisamos con tiempo suficiente para mover la fecha en vez de perder la jornada." },
      { type: "h2", text: "Hasta dónde llegamos desde la oficina" },
      { type: "p", text: "La oficina está en el centro, a minutos de Chamberí, Salamanca y Chueca, y desde ahí cubrimos tanto la capital como el resto de la Comunidad de Madrid: Alcalá de Henares, Getafe, Móstoles, Las Rozas, Pozuelo, cualquier municipio de la región entra en el radio habitual sin que cambie el precio por desplazamiento." },
      { type: "p", text: "Si el negocio está fuera de la Comunidad de Madrid, seguimos pudiendo grabar, pero el desplazamiento entra en la planificación como una partida más de la jornada. En ese caso conviene concentrar varias piezas en una sola visita en vez de pedir rodajes sueltos cada pocas semanas: el viaje se amortiza mejor y sale más rentable por pieza. No es una norma rígida, es sentido común: cuanto más lejos esté el local, más sentido tiene aprovechar cada desplazamiento al máximo." },
      { type: "img", src: "/clients/flamenco-de-leones/poster.jpg", alt: "Fotograma del reel que produjimos para Flamenco de Leones: tablao y cena junto a la puerta de alcalá · madrid", caption: "Flamenco de Leones — Tablao y cena junto a la Puerta de Alcalá · Madrid" },
      { type: "h2", text: "Cómo se organiza una jornada en Madrid" },
      { type: "p", text: "El proceso no cambia por estar en Madrid y no en Barcelona. Antes de llegar hay un guion y una franja horaria acordados, normalmente media mañana o antes de abrir, para no cruzarnos con el servicio. El día del rodaje necesitamos poco del negocio: un sitio donde dejar el material, acceso a corriente y alguien que pueda decidir rápido si hace falta mover una mesa o abrir una persiana." },
      { type: "p", text: "Grabamos pensando en varias semanas de contenido y no solo en el día en cuestión: piezas de producto, planos de ambiente, algo a cámara y recursos sueltos para montar más adelante si hace falta reaccionar a una novedad. Una jornada bien planificada da para tres o cuatro semanas de publicaciones; una improvisada da tres vídeos y poco más." },
      { type: "h2", text: "Lo que no necesita que nadie se desplace a Madrid" },
      { type: "p", text: "El rodaje es la parte que exige estar físicamente en el sitio, pero no es la única parte del servicio. La dirección creativa, el montaje y el community management se llevan igual estando el equipo en Madrid, en Barcelona o coordinando en remoto: el calendario de publicación y la gestión diaria de comentarios y mensajes no dependen de la distancia." },
      { type: "p", text: "Eso también cambia los plazos de entrega. El rodaje ocupa una mañana, pero el montaje se reparte por lotes en las semanas siguientes: no entregamos todo de golpe el mismo día, sino con la cadencia que marca el calendario de publicación, para poder ajustar según cómo vaya rindiendo cada pieza." },
      { type: "h2", text: "Después del rodaje: qué recibe el negocio" },
      { type: "p", text: "Del material grabado en Madrid sale más de lo que parece a simple vista. De una sola mañana suelen salir piezas de distinta duración y formato: algún vídeo más largo para la cuenta principal, varios cortes pensados para Reels o TikTok, y planos de recurso que sirven para montar algo nuevo semanas después sin volver a pedir cámara. Esa reserva de recursos es la que evita que una semana floja se quede sin publicar." },
      { type: "h2", text: "Con qué frecuencia conviene grabar" },
      { type: "p", text: "Depende del negocio, no hay una cifra única que valga para todos. Un restaurante o una tienda con rotación de producto suele necesitar una jornada al mes para no quedarse sin material nuevo. Un negocio con catálogo más estable puede espaciarlo más y apoyarse en lo que ya tiene grabado para las semanas intermedias. Lo que no funciona es decidirlo sobre la marcha: una jornada planificada con tiempo rinde más que dos improvisadas." },
      { type: "p", text: "Si tu negocio está en Madrid o en cualquier municipio de la Comunidad y quieres ver cómo sería una jornada de rodaje en tu local, escríbenos." },
    ],
  },
  {
    slug: "en-cuanto-tiempo-se-ven-resultados-en-redes",
    image: "/clients/fortuna-tonino/poster.jpg",
    title: "¿En cuánto tiempo se ven resultados en redes sociales?",
    description: "Qué cambia primero, qué tarda más y qué depende del sector cuando una marca empieza a publicar contenido en redes sociales.",
    category: "Negocio",
    date: "2026-10-13",
    readingMinutes: 5,
    keywords: ["en cuánto tiempo se ven resultados en redes sociales", "cuánto tarda en funcionar una estrategia de contenido", "cuándo se notan resultados en redes sociales", "tiempo para ver resultados community management", "cuánto tiempo tarda el contenido en funcionar"],
    excerpt: "La pregunta tiene trampa: no hay una fecha igual para todas las marcas. Esto es lo que suele moverse antes y lo que tarda más, y por qué.",
    content: [
      { type: "p", text: "Es la pregunta que más se repite en la primera llamada con una marca nueva: «¿en cuánto tiempo vamos a ver resultados?». Y es una pregunta razonable, porque se va a pagar cada mes por algo que todavía no existe. El problema es que la respuesta honesta no es una fecha, sino depende de qué estás midiendo. No es lo mismo notar que el perfil ya no da vergüenza que notar que entran reservas desde Instagram." },
      { type: "h2", text: "Por qué no hay una fecha igual para todos" },
      { type: "p", text: "Una cuenta que llevaba un año sin publicar no arranca desde el mismo sitio que una que ya tenía una comunidad y solo le faltaba constancia. Y un restaurante con terraza y ambiente que grabar no se mueve al mismo ritmo que una marca de producto que solo puede mostrar la caja cerrada. El punto de partida y lo que hay que enseñar pesan más que cualquier plan de contenido, por bueno que sea." },
      { type: "p", text: "Por eso cualquier plazo que se dé sin conocer esos dos datos es, como mucho, una media. Y una media no sirve para decidir si lo que estás pagando funciona o no." },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "Lo primero que cambia: el aspecto del perfil" },
      { type: "p", text: "Lo que se nota antes no es alcance ni ventas: es que el perfil deja de parecer abandonado. Un feed con una línea visual reconocible, fotos con buena luz en vez de capturas de WhatsApp, un calendario que cumple en vez de publicar cuando alguien se acuerda. Eso se ve en las primeras semanas, porque depende de que el equipo haga su trabajo, no de que el algoritmo decida nada." },
      { type: "p", text: "Es un cambio real, aunque no se traduzca todavía en ningún número. Un perfil cuidado es lo primero que mira alguien que te descubre por una búsqueda o por una recomendación, y ahí sí que decide si sigue mirando o se va." },
      { type: "h2", text: "Lo que tarda más: que el contenido salga de quien ya te seguía" },
      { type: "p", text: "El alcance que llega a gente que no te conocía todavía es otra historia. Ahí entran en juego cosas que no controla ni el mejor equipo de contenido: cuántas veces hay que ver un formato nuevo antes de que empiece a moverse, qué está haciendo el resto de cuentas del sector esa misma semana, qué cambios mete la propia plataforma en cómo reparte el contenido." },
      { type: "p", text: "Esta parte suele necesitar varios meses de publicación constante, no varias semanas. No porque el contenido tarde en ser bueno, sino porque hace falta volumen: una pieza suelta, por bien hecha que esté, casi nunca mueve nada por sí sola. Lo que mueve el alcance es la suma de muchas piezas publicadas con regularidad." },
      { type: "img", src: "/clients/gran-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Gran Tonino: piano bar · barcelona", caption: "Gran Tonino — Piano bar · Barcelona" },
      { type: "h2", text: "Lo que depende del sector" },
      { type: "p", text: "Un negocio con local físico tiene una ventaja que no tiene uno que solo vende online: puede enseñar algo que pasa en un sitio concreto, en el momento en que pasa. Eso conecta más rápido, porque es contenido que no se puede fabricar igual desde cualquier otra cuenta." },
      { type: "ul", items: [
        "Hostelería y locales con ambiente: el contenido tiene algo que mostrar desde el primer rodaje, así que el perfil mejora rápido aunque el negocio en sí no cambie todavía.",
        "Producto físico sin local que enseñar: depende más de encontrar un ángulo o un uso del producto que funcione, y eso a veces sale a la primera y a veces lleva varios intentos.",
        "Servicios sin nada visual propio: son los que más tardan en encontrar un formato, porque hay que construir algo que mostrar en vez de grabar lo que ya existe.",
      ] },
      { type: "p", text: "Ninguna de estas categorías es mejor ni peor. Solo marca qué tipo de contenido va a funcionar antes y cuál necesita más tiempo de prueba." },
      { type: "h2", text: "Señales de que va por buen camino, antes de hablar de negocio" },
      { type: "p", text: "Antes de que el contenido traiga clientes nuevos, hay señales previas que sí se pueden mirar mes a mes. No sustituyen al resultado final, pero dicen si se va en la dirección correcta." },
      { type: "ul", items: [
        "El calendario se cumple: las piezas pactadas salen cuando tienen que salir, sin huecos de semanas.",
        "Hay algún formato que empieza a repetirse mejor que el resto: eso dice qué le interesa a tu audiencia concreta, no a audiencias en general.",
        "Llegan mensajes o comentarios de gente que no formaba parte de tu comunidad habitual.",
        "El perfil empieza a usarse como escaparate: la gente lo consulta antes de decidirse, aunque no comente nada.",
      ] },
      { type: "p", text: "Cuando ninguna de estas señales aparece después de varios meses de publicación constante, ahí sí hay que revisar algo: puede ser el formato, puede ser a quién se está dirigiendo el contenido, o puede ser que el negocio tenga un problema que las redes no van a arreglar por mucho que se publique." },
      { type: "h2", text: "Lo que hay que vigilar: que no cambie de rumbo cada mes" },
      { type: "p", text: "El error más habitual no es esperar demasiado. Es cambiar de estrategia antes de que la anterior haya tenido tiempo de funcionar. Probar un formato tres semanas y pasar al siguiente sin dejarlo asentarse no da margen a que ninguno despegue, y al final del año el perfil tiene seis líneas distintas y ninguna reconocible." },
      { type: "p", text: "La constancia no es solo publicar sin fallar una semana. Es dejar que un formato se repita las veces suficientes como para saber de verdad si funciona o no, antes de decidir si se cambia." },
      { type: "h2", text: "La pregunta que de verdad conviene hacer" },
      { type: "p", text: "En vez de «¿cuándo voy a ver resultados?», la pregunta que da una respuesta más útil es «¿qué voy a poder revisar dentro de tres meses?». Esa sí tiene una respuesta concreta: un calendario que se ha cumplido, unos formatos que ya se pueden comparar entre ellos y una idea más clara de qué conecta con tu público. A partir de ahí, cada marca decide qué hacer con esos datos." },
    ],
  },
  {
    slug: "cuantos-videos-al-mes-produce-maen-studios-para",
    image: "/clients/pigili-originals/poster.jpg",
    title: "¿Cuántos vídeos al mes produce Maen Studios para una marca?",
    description: "Cuántas piezas al mes recibe una marca que trabaja con Maen Studios, de qué depende esa cifra y cómo se produce sin grabar cada semana.",
    category: "Negocio",
    date: "2026-10-20",
    readingMinutes: 5,
    keywords: ["cuántos vídeos al mes produce maen studios para una marca", "cuántas piezas al mes agencia de contenido", "volumen de contenido mensual para una marca", "cuántos reels entrega una agencia de contenido al mes", "plan de contenido mensual producción audiovisual"],
    excerpt: "Es la pregunta que llega justo después del precio. La respuesta corta es un rango; la útil es de qué depende.",
    content: [
      { type: "p", text: "Es la pregunta que llega justo después del precio: «¿cuántos vídeos vais a hacerme al mes?». La respuesta corta es un rango, entre 8 y 12 piezas mensuales. La respuesta útil es de qué depende esa cifra, porque casi nunca es la misma de un cliente a otro, y porque un número más alto no siempre es mejor." },
      { type: "h2", text: "El rango del que partimos" },
      { type: "p", text: "Ocho piezas al mes es el mínimo con el que un calendario de publicación empieza a tener forma: dos piezas por semana, suficientes para que Instagram y TikTok acumulen datos sobre a quién le interesa esa cuenta. Doce es el techo habitual de un plan mensual estándar, el que cubre ambas plataformas sin que cada pieza tenga que cargar sola con todo el peso de la marca." },
      { type: "p", text: "No es una cifra que fijemos por sistema antes de conocer al cliente. Es la que, jornada de rodaje mediante, se sostiene sin que la calidad baje a partir de la sexta o séptima pieza del mes. Subir el número sin subir también el tiempo de montaje solo reparte peor el mismo trabajo." },
      { type: "img", src: "/clients/mimosas/poster.jpg", alt: "Fotograma del reel que produjimos para Mimosas: marca lifestyle", caption: "Mimosas — Marca lifestyle" },
      { type: "h2", text: "Qué hace que el número suba" },
      { type: "p", text: "El sector pesa más que el presupuesto. Un restaurante con carta de temporada o una tienda con rotación de producto necesitan renovar el contenido más a menudo, porque lo que grabaron hace seis semanas ya no representa lo que venden hoy. Una marca con comunidad activa en Instagram también puede subir a 14 o 16 piezas sin diluir el rodaje, porque hay más formatos que alimentar con el mismo material: Reels, carruseles, stories." },
      { type: "ul", items: [
        "Apertura de un local nuevo o lanzamiento de producto: concentra piezas en pocas semanas en vez de repartirlas todo el año.",
        "Temporada alta del negocio: una heladería en verano o una tienda en campaña de Navidad necesitan más presencia justo cuando más vende.",
        "Catálogo que cambia cada mes: cada novedad real es una pieza que no existía antes.",
        "Comunidad ya grande: más alcance que aprovechar significa que merece la pena producir más formatos del mismo rodaje.",
      ] },
      { type: "h2", text: "Qué hace que el número baje" },
      { type: "p", text: "Un negocio con catálogo estable, o que vende un servicio que no cambia cada semana, no necesita renovar el contenido al mismo ritmo. Ahí sostener 12 piezas al mes no suma nada: la octava y la duodécima acaban diciendo lo mismo con un plano distinto. En esos casos bajar a 8, o concentrar el esfuerzo en las semanas que de verdad tienen algo que contar, rinde más que publicar por publicar." },
      { type: "p", text: "Esto no es una norma fija, es una conversación con cada cliente. Lo que no hacemos es vender un número alto como si fuera sinónimo de mejor plan: doce piezas mal pensadas pesan menos que ocho con intención." },
      { type: "img", src: "/clients/gozice/poster.jpg", alt: "Fotograma del reel que produjimos para Gozice: marca de producto", caption: "Gozice — Marca de producto" },
      { type: "h2", text: "Cómo se produce ese volumen sin grabar cada semana" },
      { type: "p", text: "Nadie del equipo graba doce veces al mes para un mismo cliente. Lo que hacemos es concentrar el rodaje en jornadas: una sesión con guion y plan de horarios cerrados antes de llegar da material para tres o cuatro semanas de piezas. Rodamos por bloques y editamos por lotes, así que una sola visita al local de un cliente puede alimentar buena parte del calendario del mes." },
      { type: "p", text: "Cuántas jornadas hacen falta depende del mismo factor que decide el número de piezas: la rotación del negocio. Un restaurante con el plato cambiando cada semana suele necesitar una jornada al mes para no quedarse sin material nuevo. Un negocio con catálogo más estable espacia más las jornadas y cubre las semanas intermedias con lo que ya tiene grabado." },
      { type: "h2", text: "De una jornada a doce piezas: qué sale de la misma grabación" },
      { type: "p", text: "El mismo material se adapta a varios formatos sin repetir el rodaje: vertical para Reels y TikTok, horizontal para la web o YouTube, cortes de pocos segundos si hay campaña de pago detrás. Por eso una jornada rinde para tantas piezas: no se cuentan como grabaciones sueltas, sino como variaciones de lo mismo, pensadas desde el guion antes de encender la cámara." },
      { type: "p", text: "Los subtítulos entran en cada pieza por el mismo motivo que entran en cualquier vídeo para redes: la mayoría de la gente lo ve sin sonido, y una pieza sin subtítulos pierde a quien la empieza a mirar en los primeros segundos." },
      { type: "h2", text: "El número exacto se decide con cada marca" },
      { type: "p", text: "Antes de proponer una cifra miramos tres cosas: cuánto cambia el contenido del negocio mes a mes, qué tan activa está ya la comunidad en redes y si hay campañas o lanzamientos previstos en el calendario de los próximos meses. Esas tres respuestas dan un número más ajustado que partir de una tarifa fija y repartirla a ciegas en piezas." },
      { type: "p", text: "El número tampoco se queda fijo para siempre. Los primeros dos meses sirven para ver qué formato funciona y cuál no, y ahí el plan de piezas se ajusta: si un tipo de vídeo tira mucho más que el resto, tiene sentido mover piezas hacia ese formato en vez de repartirlas a partes iguales por costumbre." },
      { type: "h2", text: "Lo que no cambia aunque cambie el número" },
      { type: "p", text: "Suba o baje la cifra, la forma de trabajar es la misma: se planifica antes de rodar, se graba por bloques y se entrega con calendario. Lo que varía es cuántas jornadas hacen falta al mes y cuántos formatos sale de cada una, no el criterio con el que se decide qué grabar. Un plan de 8 piezas bien pensado y uno de 16 siguen el mismo proceso, solo que el segundo reparte más jornadas o aprovecha mejor cada una." },
      { type: "p", text: "Si todavía no sabes cuántas piezas necesita tu negocio, la forma de averiguarlo no es adivinarlo ni copiar lo que publica otra marca del sector. Es mirar esas tres preguntas antes de fijar un plan, y ajustar el número una vez el calendario lleva un par de meses rodando." },
    ],
  },
  {
    slug: "hay-permanencia-o-puedo-cancelar-cuando-quiera",
    image: "/clients/gran-tonino/poster.jpg",
    title: "¿Hay permanencia o puedo cancelar cuando quiera?",
    description: "Qué permanencia es razonable al contratar una agencia de contenido: plazos, preavisos y qué mirar en el contrato antes de firmar.",
    category: "Negocio",
    date: "2026-10-28",
    readingMinutes: 5,
    keywords: ["hay permanencia o puedo cancelar cuando quiera", "permanencia agencia de contenido", "cancelar contrato agencia redes sociales", "contrato community manager permanencia"],
    excerpt: "«¿Hay permanencia?» es de las preguntas que más se repiten antes de firmar. Esto es lo que suele significar en la práctica y qué conviene leer en el contrato.",
    content: [
      { type: "p", text: "«¿Hay permanencia o puedo cancelar cuando quiera?» es de las preguntas que más se repiten antes de firmar con una agencia de contenido. La respuesta corta es que casi todas piden un mínimo, pero ese mínimo varía mucho de una propuesta a otra. La respuesta larga importa más, porque es la que te dice si el plazo que te ofrecen es razonable o si estás a punto de firmar algo de lo que te vas a arrepentir." },
      { type: "h2", text: "Por qué casi todas las agencias piden un mínimo" },
      { type: "p", text: "Un canal de redes no se mueve en una semana. Antes de publicar nada hay trabajo de arranque: entender la marca, definir una línea visual, planificar el primer rodaje, montar un calendario de contenido. Ese trabajo no se amortiza con un mes de piezas publicadas." },
      { type: "p", text: "Y hay otra razón, más honesta: los primeros datos fiables no llegan en la primera semana ni en la segunda. El alcance de un vídeo depende de cuándo se publica, de cuántos van antes en la cuenta y de si el algoritmo ya ha entendido de qué habla el perfil. Un mes de piezas, muchas veces, es solo el primer ciclo. Decidir si algo funciona con esos datos es decidir a ciegas." },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "h2", text: "Qué plazo es razonable" },
      { type: "p", text: "No hay un número universal, pero sí un criterio: el mínimo tiene que coincidir con el tiempo que hace falta para tener datos con los que decidir, no con el tiempo que a la agencia le conviene para rentabilizar el arranque sin que puedas salir." },
      { type: "ul", items: [
        "Un servicio puntual —un vídeo de lanzamiento, un evento— no necesita permanencia: termina cuando se entrega la pieza.",
        "Un servicio recurrente con rodaje mensual necesita algo más, porque el coste de arrancar solo se reparte si hay varios ciclos detrás.",
        "Un mínimo de varias semanas sin datos todavía es demasiado corto para juzgar nada; un año sin posibilidad de revisión intermedia es demasiado largo para casi cualquier marca que empieza.",
        "Cuanto más grande sea el equipo dedicado a tu cuenta, más sentido tiene pedir algo más de plazo: hay más estructura que poner en marcha.",
      ] },
      { type: "p", text: "Nosotros trabajamos por ciclos mensuales y recomendamos un mínimo de tres meses. No es una cláusula que te ate: es el tiempo en el que empezamos a tener datos fiables sobre los que decidir si seguir, cambiar de enfoque o parar. Antes de eso, cualquier conclusión —buena o mala— se basa en poco material." },
      { type: "h2", text: "Qué mirar en el contrato antes de firmar" },
      { type: "p", text: "La palabra «permanencia» no dice nada por sí sola si no va acompañada de números concretos. Esto es lo que hay que leer, no lo que hay que preguntar de palabra y fiarse de la respuesta:" },
      { type: "ul", items: [
        "Duración exacta del mínimo, en meses, no en frases como «mientras dure la colaboración».",
        "Si hay renovación automática al terminar el plazo, y con cuánto preaviso se puede evitar.",
        "Cuántos días de preaviso hace falta para cancelar una vez pasado el mínimo, y en qué formato (un correo suele bastar; que no te pidan burofax para algo tan simple).",
        "Qué pasa si cancelas antes del mínimo: si hay penalización, de qué importe, y si está escrita como cifra o como «se valorará según el caso».",
        "Si el material grabado hasta la fecha de cancelación queda contigo o se queda con la agencia.",
      ] },
      { type: "p", text: "Ese último punto se pasa por alto casi siempre y es el que más disgustos da. Si pagas por un rodaje y luego cancelas, lo lógico es que lo grabado sea tuyo, montado o no. Si el contrato no lo dice, pregúntalo antes de firmar, no cuando ya quieras irte." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Señales de que la permanencia no está bien puesta" },
      { type: "p", text: "Un mínimo razonable protege a las dos partes: a la agencia, del cliente que cancela en la segunda semana sin haber dado tiempo a nada; a ti, de quedarte atado a algo que no funciona. Cuando el equilibrio se rompe, se nota en detalles concretos." },
      { type: "ul", items: [
        "Permanencia de un año o más sin ningún punto de revisión antes de esa fecha.",
        "Penalización por cancelación anticipada que no está escrita en cifras, solo como «se negociará».",
        "Renovación automática con un plazo de aviso tan corto que es fácil que se te pase sin darte cuenta.",
        "Nadie te explica por qué el mínimo es el que es: si no hay una razón de producción detrás, probablemente es solo para que no te vayas.",
      ] },
      { type: "p", text: "Ninguna de estas cosas aparece sola la primera vez que lees la propuesta. Suelen estar en la letra pequeña, en el apartado de condiciones generales que casi nadie abre antes de firmar. Merece la pena leerlo, aunque sea una vez." },
      { type: "h2", text: "Qué pasa si quien no cumple es la agencia" },
      { type: "p", text: "La permanencia suele estar escrita pensando solo en que el cliente se vaya. Casi nunca dice nada sobre qué pasa si es la agencia la que no entrega: si se retrasa mes tras mes, si publica menos piezas de las pactadas o si cambia de equipo sin avisar. Un contrato equilibrado tiene que poder romperse por las dos razones, no solo por la tuya." },
      { type: "p", text: "Esto se resuelve con una cláusula concreta, no con buena fe: si la agencia incumple lo pactado —número de piezas, plazos de entrega, jornadas de rodaje— durante un periodo determinado, puedes salir sin penalización aunque no haya pasado el mínimo. Si esa cláusula no existe, pregunta por qué antes de firmar; la respuesta dice bastante de cómo se va a gestionar un desacuerdo más adelante." },
      { type: "h2", text: "Lo que de verdad hay que preguntar" },
      { type: "p", text: "Si estás comparando propuestas, hazle a cada agencia la misma pregunta con las mismas palabras: «¿cuál es el mínimo, qué preaviso necesito para cancelar después de ese mínimo, y qué pasa con el material si cancelo?». La respuesta a esas tres preguntas, por escrito, vale más que cualquier promesa verbal sobre flexibilidad." },
      { type: "p", text: "Una permanencia bien puesta no es una señal de alarma en sí misma. Lo es una permanencia que no se explica, que no se puede consultar por escrito o que cuesta más salir de ella que entrar." },
    ],
  },
  {
    slug: "hacer-reels-para-empresas-en-barcelona-lo-que",
    image: "/clients/tram-tram/poster.jpg",
    title: "Hacer reels para empresas en Barcelona: lo que hay que saber antes de contratar",
    description: "Qué significa hacer reels para una empresa en Barcelona, quién debe grabarlos, qué tiene que incluir el servicio y los errores más comunes al empezar.",
    category: "Guías",
    date: "2026-12-04",
    readingMinutes: 5,
    keywords: ["contratar reels Barcelona", "reels para negocios Barcelona", "producción de reels para empresas", "vídeo vertical para empresas Barcelona"],
    excerpt: "Grabar reels para tu negocio en Barcelona no es lo mismo que grabarlos para tu cuenta personal: esto es lo que cambia antes de contratar a nadie.",
    content: [
      { type: "p", text: "Si estás buscando «hacer reels para empresas en Barcelona» es porque ya tienes claro que necesitas vídeo vertical, no que te convenzan de ello. Lo que falta es organizarlo: quién lo grava, con qué cadencia y qué tiene que incluir el servicio para que no se quede en dos vídeos sueltos. Eso es lo que vemos aquí." },
      { type: "p", text: "La respuesta corta: un reel para una empresa no se improvisa como uno personal, hace falta decidir si lo grava alguien del equipo, un freelance o una agencia, y el servicio tiene que fijar por escrito cuántas piezas entrega al mes y en qué formato. Vamos por partes." },
      { type: "h2", text: "Un reel de empresa no es lo mismo que uno personal" },
      { type: "p", text: "En una cuenta personal un reel sale cuando sale: un día grabas, otro no, y si no funciona no pasa nada. Una cuenta de negocio no puede vivir así. Tiene que publicar con constancia, enseñar el producto o el servicio de forma reconocible y mantener un tono que no cambie cada semana según quién haya grabado." },
      { type: "p", text: "Eso cambia la forma de trabajar desde el minuto uno. No se trata de «grabar algo con el móvil cuando haya un rato», sino de planificar una jornada de rodaje que dé piezas para varias semanas, con guion mínimo y un criterio de marca detrás. Sin eso, el perfil se nota irregular y la audiencia lo percibe." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "¿Quién los graba: alguien del equipo, un freelance o una agencia?" },
      { type: "p", text: "Grabarlo con el equipo interno funciona si de verdad hay alguien con tiempo reservado y oficio de edición. El problema aparece cuando esa persona se va de vacaciones, cambia de puesto o simplemente tiene otras prioridades esa semana: el perfil se para." },
      { type: "p", text: "Un freelance resuelve bien un encargo puntual: un vídeo de lanzamiento, una campaña corta. Para sostener 8 o 12 piezas al mes de forma constante necesitas a alguien con la agenda reservada para ti, no a quien pueda hacerte un hueco entre otros clientes." },
      { type: "p", text: "Una agencia con equipo propio cobra por un sistema, no por un vídeo suelto: jornada de rodaje mensual, guion, edición, subtítulos y entrega en el formato correcto. Es la opción que tiene sentido cuando necesitas volumen constante y no quieres que dependa de la disponibilidad de una sola persona." },
      { type: "h2", text: "Qué tiene que incluir el servicio, como mínimo" },
      { type: "p", text: "Antes de firmar nada, el presupuesto tiene que decir cuatro cosas con claridad. Si alguna está en modo «según necesidades», vas a discutirlo cada mes." },
      { type: "ul", items: [
        "Número de piezas al mes, cerrado por escrito.",
        "Jornadas de rodaje incluidas y coste de las adicionales.",
        "Formato vertical 9:16, con subtítulos y audio nivelado.",
        "Quién escribe el guion y quién aprueba antes de publicar.",
        "De quién son los brutos del rodaje una vez entregado el trabajo.",
      ] },
      { type: "p", text: "En Barcelona esto tiene un matiz extra: si tu negocio tiene local —restauración, retail, servicios con tienda física— que quien grabe esté en la ciudad importa. Permite rodar el mismo día que surge algo que merece grabarse y no pagar desplazamiento en cada factura." },
      { type: "img", src: "/clients/gran-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Gran Tonino: piano bar · barcelona", caption: "Gran Tonino — Piano bar · Barcelona" },
      { type: "h2", text: "Con qué cadencia hay que grabar" },
      { type: "p", text: "No hace falta rodar cada semana. Lo habitual es concentrar una jornada de rodaje al mes y sacar de ahí el material para varias piezas: producto, ambiente, equipo trabajando, proceso. Esa variedad es la que permite publicar varias veces por semana sin volver a montar un rodaje cada vez." },
      { type: "p", text: "Lo que sí hay que fijar antes de grabar es cuántas piezas vas a sacar de esa jornada y qué pasa si alguna no sirve al montarla. Si el plan no prevé un margen de piezas de reserva, un mes con mala suerte en el rodaje te deja sin contenido para publicar." },
      { type: "h2", text: "Qué negocios notan más la diferencia" },
      { type: "p", text: "No todos los negocios sacan el mismo partido a los reels, y en Barcelona se ve claro por el tipo de local que hay en la ciudad. La restauración es el caso más directo: un plato saliendo de cocina, una barra llena un viernes o el proceso de un producto concreto se graban en minutos y rinden más que cualquier foto estática." },
      { type: "p", text: "En moda y retail el reel funciona distinto: menos «momento» y más producto en movimiento, probador, detalle de tela o de acabado. Y en servicios con local —peluquerías, estudios, clínicas— lo que mejor funciona suele ser el proceso: enseñar cómo se hace algo engancha más que enseñar el resultado ya terminado." },
      { type: "p", text: "Lo común a los tres casos es que el negocio tiene un sitio físico donde pasan cosas todos los días. Si tu actividad no tiene ese material recurrente —un servicio puramente online, por ejemplo— el reel sigue funcionando, pero hay que currarse más la idea en cada pieza porque no hay local que la sostenga." },
      { type: "h2", text: "Errores habituales al empezar" },
      { type: "p", text: "La mayoría de negocios en Barcelona que empiezan con reels tropiezan en lo mismo, y no es falta de presupuesto." },
      { type: "ul", items: [
        "Grabar sin guion ni idea de gancho, confiando en que «algo saldrá» en el momento.",
        "Entregar el vídeo en horizontal y recortarlo después, en vez de pensarlo en vertical desde el plano.",
        "Publicar sin subtítulos: la mayoría ve sin sonido y lo pierde en el primer segundo.",
        "Cambiar de formato o de tono cada semana, sin dar tiempo a que la audiencia reconozca el perfil.",
        "No mirar qué piezas retienen y cuáles se caen a los dos segundos, y repetir el mismo error mes tras mes.",
      ] },
      { type: "p", text: "Ninguno de estos errores se arregla con más piezas al mes. Se arregla decidiendo antes de grabar quién lo hace, con qué guion y con qué criterio se revisa después. Si quieres reels para tu negocio en Barcelona, cuéntanos tu caso y te decimos qué piezas tienen sentido para tu local antes de grabar nada." },
    ],
  },
  {
    slug: "llevar-las-redes-sociales-de-tu-empresa-en",
    image: "/clients/burmet/poster.jpg",
    title: "Llevar las redes sociales de tu empresa en Madrid: lo que hay que saber antes de contratar",
    description: "Qué significa externalizar las redes sociales de tu empresa en Madrid, qué debe incluir el servicio y los errores más comunes al contratarlo.",
    category: "Guías",
    date: "2026-12-08",
    readingMinutes: 5,
    /* Estas eran EXACTAMENTE las cinco de /community-manager-madrid: el
       artículo salía a competir contra la landing por la búsqueda que más nos
       interesa, en vez de acompañarla. Ahora apunta a la intención
       informativa —quien se plantea externalizar— y deja la comercial para la
       landing. Lo provocó el generador de temas, que saca el tema de las
       keywords de las landings; el artículo se las quedó tal cual. */
    keywords: ["cómo llevar las redes sociales de una empresa", "externalizar la gestión de redes sociales", "qué incluye la gestión de redes sociales", "contratar community manager qué tener en cuenta"],
    excerpt: "Llevar las redes de un negocio en Madrid no es publicar de vez en cuando: esto es lo que tiene que incluir el servicio antes de firmar nada.",
    content: [
      { type: "p", text: "Si buscas «llevar redes sociales empresa Madrid» es porque ya sabes que necesitas presencia en redes, no que te convenzan de ello. Lo que falta es decidir cómo se lleva: quién publica, quién responde cuando llega un mensaje un sábado por la noche y qué tiene que incluir el servicio para que no se quede en publicaciones sueltas sin rumbo. Eso es lo que vemos aquí." },
      { type: "p", text: "La respuesta corta: llevar las redes de una empresa no es solo publicar, es calendario, contenido, conversación con la comunidad y un reporte que explique qué está funcionando. Si el servicio que te ofrecen no cubre las cuatro cosas, vas a acabar haciendo tú la mitad del trabajo. Vamos por partes." },
      { type: "h2", text: "Publicar no es lo mismo que llevar las redes" },
      { type: "p", text: "Mucha gente contrata «gestión de redes» pensando en alguien que sube fotos con cierta regularidad. Eso es una parte pequeña del trabajo. Llevar las redes de una empresa significa decidir qué se cuenta cada semana, producir el material que lo sostiene, publicarlo en el formato correcto y estar detrás cuando alguien comenta o escribe por mensaje directo." },
      { type: "p", text: "La diferencia se nota rápido. Una cuenta que solo publica crece despacio y no genera conversación. Una cuenta que además responde, modera las críticas y cuida el tono en cada mensaje construye algo que la gente sigue por una razón, no solo porque le salió en el feed." },
      { type: "h2", text: "Qué tiene que incluir el servicio, como mínimo" },
      { type: "p", text: "Antes de firmar nada, el presupuesto tiene que dejar claras cinco cosas. Si alguna aparece como «según necesidades», la vas a estar negociando cada mes." },
      { type: "ul", items: [
        "Calendario editorial cerrado por meses, no publicaciones improvisadas.",
        "Quién produce el contenido: fotos y vídeo, no solo quien lo sube.",
        "Respuesta a comentarios y mensajes directos, no solo publicación.",
        "Reporte mensual con métricas y qué se cambia el mes siguiente.",
        "De quién son los brutos y el material una vez entregado el trabajo.",
      ] },
      { type: "p", text: "En Madrid hay un matiz que pesa más de lo que parece: que el equipo esté en la ciudad. Si tu negocio tiene local —restauración, retail, servicios con tienda física— poder pasarse el mismo día que surge algo que merece grabarse marca la diferencia entre una cuenta viva y una que va dos semanas por detrás de lo que pasa en el negocio." },
      { type: "h2", text: "Freelance, agencia o alguien del equipo" },
      { type: "p", text: "Un freelance resuelve bien cuando ya tienes material y solo necesitas que alguien ordene y publique. El problema llega cuando hace falta producir contenido de forma constante: pocos freelances cubren guion, rodaje, edición y gestión de comunidad al mismo nivel, y una baja o unas vacaciones dejan la cuenta parada." },
      { type: "p", text: "Alguien del equipo interno conoce el negocio mejor que nadie, pero rara vez tiene tiempo dedicado de verdad: las redes se convierten en la tarea que se hace «cuando hay un rato», y eso se ve en la irregularidad del perfil." },
      { type: "p", text: "Una agencia con equipo propio cobra por un sistema completo, no por una publicación suelta: calendario, producción, edición, publicación y gestión de comunidad bajo un único interlocutor. Tiene sentido cuando las redes son un canal de venta real y no quieres que dependa de la disponibilidad de una sola persona." },
      { type: "img", src: "/clients/don-lay/poster.jpg", alt: "Fotograma del reel que produjimos para Don Lay: alta cocina cantonesa · madrid", caption: "Don Lay — Alta cocina cantonesa · Madrid" },
      { type: "h2", text: "Con qué cadencia hay que publicar" },
      { type: "p", text: "No hace falta publicar todos los días para que funcione. Lo que sí hace falta es constancia: la misma cadencia semana tras semana, con contenido que varíe —producto, equipo trabajando, proceso, momentos del local— para que el perfil no se note repetitivo." },
      { type: "p", text: "Lo que hay que fijar antes de empezar es cuántas piezas se publican al mes y qué pasa si algún contenido no sale bien al montarlo. Si el plan no tiene margen, un mes complicado de rodaje te deja sin nada que publicar la semana siguiente." },
      { type: "h2", text: "Qué negocios notan más la diferencia en Madrid" },
      { type: "p", text: "No todos los negocios sacan el mismo partido de llevar bien sus redes, y en Madrid se nota por el tipo de negocio que hay en cada barrio. La restauración es el caso más claro: un plato saliendo de cocina o una sala llena un viernes se graban en minutos y rinden más que cualquier foto estática." },
      { type: "p", text: "En ocio y espectáculos —un tablao, una sala con programación— lo que funciona es enseñar el ambiente real de una noche, no solo el cartel del evento. Y en moda o retail el contenido que mejor rinde es el producto en movimiento: el detalle de un material, cómo se usa, cómo queda puesto." },
      { type: "img", src: "/clients/flamenco-de-leones/poster.jpg", alt: "Fotograma del reel que produjimos para Flamenco de Leones: tablao y cena junto a la puerta de alcalá · madrid", caption: "Flamenco de Leones — Tablao y cena junto a la Puerta de Alcalá · Madrid" },
      { type: "p", text: "Lo común a estos negocios es que tienen un sitio físico donde pasan cosas todos los días. Si tu actividad es puramente online, llevar bien las redes sigue funcionando, pero hay que currarse más cada pieza porque no hay local que dé material por sí solo." },
      { type: "h2", text: "Errores habituales al externalizar las redes" },
      { type: "p", text: "La mayoría de negocios en Madrid que externalizan sus redes tropiezan en lo mismo, y no suele ser falta de presupuesto." },
      { type: "ul", items: [
        "Contratar solo publicación y asumir que la producción de contenido va incluida sin estar escrito.",
        "No dejar claro quién responde los mensajes directos y los comentarios fuera de horario.",
        "Aceptar un calendario que cambia de tono cada mes, sin dar tiempo a que la comunidad reconozca el perfil.",
        "No pedir un reporte que explique qué funcionó y qué se cambia, y repetir el mismo contenido mes tras mes.",
        "Dejar los brutos del rodaje sin acordar de quién son, y perder el material si cambias de proveedor.",
      ] },
      { type: "img", src: "/clients/macala/poster.jpg", alt: "Fotograma del reel que produjimos para Macala: alpargatas hechas en españa", caption: "Macala — Alpargatas hechas en España" },
      { type: "p", text: "Ninguno de estos errores se arregla publicando más. Se arregla decidiendo antes de empezar quién produce, quién responde y con qué criterio se revisa el mes siguiente. Si quieres llevar las redes de tu empresa en Madrid, cuéntanos tu caso y te decimos qué necesita tu cuenta antes de publicar nada." },
    ],
  },
  {
    slug: "fotografia-y-video-gastronomico-lo-que-hay-que",
    image: "/clients/gastroconnect/poster.jpg",
    title: "Fotografía y vídeo gastronómico: lo que hay que saber antes de contratar",
    description: "Qué diferencia una sesión de fotografía y vídeo gastronómico que vende de una que solo queda bonita: luz, estilismo y qué preguntar antes de contratar.",
    category: "Guías",
    date: "2026-12-15",
    readingMinutes: 5,
    keywords: ["fotografía gastronómica para restaurantes", "contratar fotógrafo de comida", "vídeo de comida para redes sociales", "producción audiovisual gastronómica"],
    excerpt: "Un plato fotografiado con la luz del techo y uno fotografiado bien no se parecen en nada, aunque sea la misma mesa.",
    content: [
      { type: "p", text: "Casi todos los restaurantes que nos escriben ya han pagado antes una sesión de fotos. El problema no es que les faltara presupuesto, es que el resultado se quedó en una carpeta: fotos correctas que no usaron en ningún sitio porque no vendían nada. Fotografía y vídeo gastronómico es un encargo distinto a una sesión de producto normal, y si no se trata como tal, el dinero se va en imágenes bonitas que no mueven a nadie a reservar mesa." },
      { type: "h2", text: "No es un encargo, son dos" },
      { type: "p", text: "La foto de carta y el vídeo para redes resuelven cosas distintas y casi nunca se hacen bien con el mismo planteamiento. La foto de carta tiene que ser fiel: el cliente pide lo que ve, así que el plato en la imagen tiene que salir en la mesa igual. Se cuida la composición, se repite el fondo en toda la carta y no hay prisa de rodaje: una pieza puede llevar media hora de ajuste." },
      { type: "p", text: "El vídeo para Reels o TikTok busca otra cosa: que alguien pare el dedo en la pantalla. Ahí no importa tanto la fidelidad exacta del plato como el gesto que lo acompaña, el sonido y el ritmo. Pedir las dos cosas en la misma hora de rodaje, con el mismo montaje, suele dejar la foto floja y el vídeo soso." },
      { type: "h2", text: "La luz decide si el plato apetece o no" },
      { type: "p", text: "Un plato con luz de techo sale amarillo y plano, por bueno que sea el plato. La fotografía gastronómica que funciona casi siempre usa luz lateral, natural o de estudio, que marca el volumen de la salsa, el vapor o el brillo del aceite. Eso implica llevar equipo de luz propio o elegir una franja del día en la que el local tenga luz natural aprovechable, nunca fiarlo a los focos que ya hay puestos para comer." },
      { type: "p", text: "El vapor y el movimiento son los que más venden y los que más rápido se pierden. Si el plato lleva diez minutos esperando bajo el foco cuando se dispara la foto, el vapor ya no existe y la salsa se ha asentado. Por eso en una sesión seria el plato sale de cocina casi en el momento de disparar, no se prepara con antelación para «tenerlo listo»." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Qué preguntar antes de contratar" },
      { type: "p", text: "La diferencia entre una sesión que vale la pena y una que no se nota antes de empezar a grabar, en cómo responde quien te la ofrece. Estas son las preguntas que separan un encargo bien planteado de uno improvisado." },
      { type: "ul", items: [
        "¿Quién prepara los platos para cámara: vuestro equipo de cocina o alguien de estilismo que sepa qué aguanta la luz y qué no?",
        "¿Cuántas piezas entregáis y en qué formatos (carta, redes, delivery) salen de una misma jornada?",
        "¿El vídeo lleva sonido real de cocina o se monta solo con música?",
        "¿Los derechos de uso son vuestros para siempre o hay que volver a pagar para usarlo en otra plataforma?",
        "¿Cuánto tarda la entrega y en qué formato llega el archivo final?",
      ] },
      { type: "p", text: "Si la respuesta a la primera pregunta es «lo prepara el camarero que esté libre», ya sabes cómo va a salir la sesión. El estilismo de comida no es decoración: es saber qué plato se deshace con el calor del foco y cuál aguanta veinte minutos sin cambiar de aspecto." },
      { type: "p", text: "El presupuesto también depende de esto, y no al revés. Una sesión sin estilismo, con el plato recién salido de cocina y cámara rápida, cuesta menos y rinde menos piezas. Una sesión con estilismo, varios ángulos y vídeo de proceso lleva más horas y da material para carta, redes y delivery a la vez. Antes de comparar precios entre dos propuestas, conviene mirar qué entra en cada una: no es el mismo servicio aunque se llame igual." },
      { type: "h2", text: "El vídeo de proceso rinde más que el plato quieto" },
      { type: "p", text: "Un plato parado en el centro de la mesa es una foto, aunque se grabe en vídeo. Lo que para el scroll es el gesto: el corte que libera el relleno, la salsa cayendo, el queso fundiéndose, la mano que sirve. La cocina tiene la ventaja de que casi todo lo que pasa en ella ya es una escena, solo hay que decidir dónde poner la cámara." },
      { type: "p", text: "Eso cambia cómo se planifica el rodaje: no se trata de colocar el plato terminado y disparar, se trata de grabar también el minuto antes, cuando algo se corta, se emplata o se riega. Un plano de cinco segundos de ese momento suele funcionar mejor que treinta segundos del plato ya servido." },
      { type: "img", src: "/clients/gran-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Gran Tonino: piano bar · barcelona", caption: "Gran Tonino — Piano bar · Barcelona" },
      { type: "h2", text: "Errores que arruinan una sesión gastronómica" },
      { type: "p", text: "La mayoría no son de cámara, son de planificación. Se repiten de un local a otro y casi siempre se podían haber evitado hablándolo antes del día de rodaje." },
      { type: "ul", items: [
        "Grabar los platos de golpe, todos juntos, para «aprovechar que están listos»: a la tercera foto ya no apetece ninguno.",
        "No avisar a cocina de cuándo se dispara, así que el plato sale con quince minutos de margen y llega frío a cámara.",
        "Meter demasiados platos en una sola jornada y acabar con piezas de relleno que no se usan en ningún sitio.",
        "Grabar siempre el mismo ángulo cenital porque es el que se ve en todas partes, sin pensar si ese plato se entiende mejor de lado.",
        "Dejar el vídeo sin sonido de cocina y montarlo solo con música: se pierde justo lo que hace creíble la escena.",
      ] },
      { type: "p", text: "Trabajamos con marcas de hostelería como Gastroconnect, Fortuna Tonino y Gran Tonino, y lo que va en este artículo sale de rodar en sus cocinas y sus barras, no de un manual. Si tienes un restaurante o un local y quieres ver cómo sería una sesión en el tuyo, escríbenos." },
    ],
  },
  {
    slug: "contenido-para-hosteleria-lo-que-hay-que-saber",
    image: "/clients/tram-tram/poster.jpg",
    title: "Contenido para hostelería: lo que hay que saber antes de contratar",
    description: "Qué incluye realmente un servicio de contenido para hostelería, qué preguntar antes de firmar y los errores que más repiten bares y restaurantes.",
    category: "Guías",
    date: "2026-12-22",
    readingMinutes: 5,
    keywords: ["qué incluye el contenido para hostelería", "contratar contenido para un restaurante", "cuánto cuesta el contenido para un bar", "community management para bares y restaurantes"],
    excerpt: "Un restaurante no necesita lo mismo que una tienda de ropa: esto es lo que cambia cuando el contenido es para hostelería.",
    content: [
      { type: "p", text: "Si buscas «contenido para hostelería» es porque ya sabes que necesitas Reels, fotos de carta y alguien que lleve las redes, pero no tienes claro qué va junto y qué se contrata por separado. La mayoría de bares y restaurantes que nos llaman han pasado antes por un freelance suelto o por una agencia generalista, y lo que cuentan es siempre parecido: piezas correctas que no encajaban con el ritmo del local." },
      { type: "p", text: "Esto es lo que diferencia el contenido de hostelería del de cualquier otro sector, qué tiene que llevar el servicio y qué preguntar antes de firmar nada." },
      { type: "h2", text: "Qué es exactamente «contenido para hostelería»" },
      { type: "p", text: "No es una sesión de fotos ni un vídeo suelto. Es un sistema que junta tres cosas: producción audiovisual (Reels, fotos de carta, vídeo de proceso), dirección creativa (qué se cuenta cada semana y con qué tono) y, casi siempre, llevar las redes del día a día. Un restaurante que solo contrata fotos se queda sin quien publique; uno que solo contrata community management sin material propio acaba subiendo fotos de stock o capturas del móvil del encargado." },
      { type: "p", text: "El encargo tiene sentido cuando las tres piezas van coordinadas: la jornada de rodaje da material para varias semanas, y quien lleva las redes sabe qué pieza publicar cada día sin estar pidiendo contenido nuevo constantemente." },
      { type: "h2", text: "Con qué cadencia hay que grabar" },
      { type: "p", text: "No hace falta rodar cada semana. Lo habitual es concentrar una jornada de rodaje al mes dentro del local y sacar de ahí piezas para varias semanas: plato saliendo de cocina, barra llena un viernes, el proceso de un producto concreto. Esa variedad es la que permite publicar varias veces por semana sin montar un rodaje distinto cada vez." },
      { type: "p", text: "Lo que sí hay que fijar antes de esa jornada es cuántas piezas se esperan sacar y qué pasa si alguna no sirve al montarla. Un plan sin margen de piezas de reserva deja al local sin contenido para publicar el mes que el rodaje tenga mala suerte: un plato que no sale bien, un día de poca afluencia, un cambio de carta a última hora." },
      { type: "h2", text: "Por qué un rodaje en un restaurante no es como cualquier otro" },
      { type: "p", text: "En una tienda de ropa se puede rodar en vacío, sin clientes, cuando se quiera. En un restaurante o un bar no: el rodaje pasa casi siempre durante el servicio, con mesas ocupadas, camareros circulando y un cocinero que tiene que sacar los platos a su ritmo y no al de la cámara. Quien no ha rodado nunca en una cocina monta el equipo donde estorba y acaba robándole tiempo al servicio real." },
      { type: "p", text: "La luz también manda de otra forma. Un plato con la luz de techo del comedor sale plano y amarillo, así que hace falta luz propia o aprovechar una franja del día con luz natural, nunca fiarlo a los focos que ya hay puestos para comer. Y el vapor o el brillo de una salsa duran segundos: si el plato lleva diez minutos esperando bajo el foco, ya no queda nada que grabar." },
      { type: "img", src: "/clients/fortuna-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Fortuna Tonino: good luck, better vibes · barcelona", caption: "Fortuna Tonino — Good luck, better vibes · Barcelona" },
      { type: "h2", text: "Qué tiene que incluir el servicio, como mínimo" },
      { type: "p", text: "Antes de comparar presupuestos entre dos propuestas conviene mirar qué entra en cada una, porque «contenido para hostelería» no significa lo mismo de una agencia a otra. Esto es lo que debería estar escrito, no dado por hecho:" },
      { type: "ul", items: [
        "Número de piezas al mes cerrado por escrito, no «según necesidades».",
        "Jornada de rodaje mensual en el local, en horario que no interfiera con el servicio fuerte.",
        "Fotografía de carta y vídeo vertical para redes como encargos distintos, aunque salgan de la misma jornada.",
        "Quién escribe los pies de foto y las respuestas a comentarios y mensajes si se incluye community management.",
        "De quién son los brutos del rodaje una vez terminado el contrato.",
      ] },
      { type: "h2", text: "Qué preguntar antes de firmar" },
      { type: "p", text: "La diferencia entre un servicio bien planteado y uno improvisado se nota en cómo responden a esto antes de empezar:" },
      { type: "ul", items: [
        "¿Quién prepara los platos para cámara: vuestro equipo de cocina o alguien que sepa qué aguanta la luz y qué no?",
        "¿El equipo que rueda conoce la hostelería o viene de grabar moda y producto?",
        "¿Cuántas piezas salen de una sola jornada y en qué formatos (carta, redes, delivery)?",
        "¿Quién aprueba el contenido antes de publicarlo: vosotros o la agencia decide sola?",
        "¿Qué pasa un mes en el que el local está cerrado por obras o vacaciones: se recupera la jornada o se pierde?",
      ] },
      { type: "img", src: "/clients/gran-tonino/poster.jpg", alt: "Fotograma del reel que produjimos para Gran Tonino: piano bar · barcelona", caption: "Gran Tonino — Piano bar · Barcelona" },
      { type: "h2", text: "Errores que se repiten al contratar" },
      { type: "p", text: "No suelen ser de presupuesto, son de planteamiento. Se repiten de un local a otro:" },
      { type: "ul", items: [
        "Contratar solo fotos y asumir que alguien del equipo se encargará de publicarlas, sin tiempo reservado para eso.",
        "Meter todos los platos en una sola jornada de rodaje y acabar con piezas de relleno que no se usan.",
        "No avisar a cocina de cuándo se dispara, así que el plato llega frío o tarde a cámara.",
        "Dejar que el mismo proveedor que hace la foto de catálogo de un cliente de moda haga también la de un restaurante, con el mismo planteamiento para los dos.",
        "Firmar sin fijar qué pasa con los brutos del rodaje si se cambia de proveedor al año siguiente.",
      ] },
      { type: "p", text: "Ninguno de estos errores se arregla subiendo el presupuesto. Se arregla decidiendo antes de grabar quién prepara los platos, con qué cadencia se publica y quién aprueba cada pieza. Trabajamos con bares y restaurantes como Fortuna Tonino, Gran Tonino y Tram-Tram, y lo que hay en este artículo sale de rodar en sus cocinas y sus barras cada mes, no de un manual general." },
    ],
  },
  {
    slug: "fotografia-de-producto-alimentacion-lo-que-hay-que",
    image: "/clients/jansana/poster.jpg",
    title: "Fotografía de producto alimentación: lo que hay que saber antes de contratar",
    description: "Qué diferencia la fotografía de producto de alimentación de la de restaurante, qué formatos hacen falta y qué preguntar antes de contratarla.",
    category: "Guías",
    date: "2026-12-29",
    readingMinutes: 5,
    keywords: ["fotografía de producto para marcas de alimentación", "fotografía de packaging alimentario", "fotos de producto alimentación para ecommerce", "qué preguntar antes de contratar fotografía de producto alimentación", "fotografía de producto de alimentación precio"],
    excerpt: "Un bote de mermelada no necesita vapor ni emplatado: necesita que la etiqueta se lea igual en el móvil y en el lineal.",
    content: [
      { type: "p", text: "Quien busca «fotografía de producto alimentación» casi siempre ya tiene el producto fabricado y le falta la foto que lo venda: en su ecommerce, en Amazon, en el lineal o en redes. No es lo mismo que fotografiar un plato en un restaurante, aunque los dos encargos se llamen parecido y mucha gente los confunda al pedir presupuesto." },
      { type: "p", text: "Aquí no hay vapor que grabar ni cliente esperando en la mesa. Hay un bote, una lata o un paquete que tiene que verse igual de bien en la pantalla de un móvil que en una ficha de producto a tamaño grande, y que además tiene que repetirse, pieza tras pieza, sin que el catálogo parezca hecho por tres fotógrafos distintos." },
      { type: "h2", text: "No es fotografía gastronómica, es fotografía de producto" },
      { type: "p", text: "La fotografía gastronómica trabaja con un plato que cambia cada vez que sale de cocina: el vapor dura segundos, la salsa se asienta, el emplatado nunca es exactamente igual dos veces. La fotografía de producto de alimentación trabaja con lo contrario: un envase que es idéntico a sí mismo en las cien unidades que salen de fábrica, y que tiene que fotografiarse de forma igual de idéntica para que el catálogo no parezca desordenado." },
      { type: "p", text: "Eso cambia el oficio. No hace falta estilismo de comida ni cocinar nada delante de cámara. Hace falta control de reflejos sobre vidrio y plástico, un fondo que no varíe de un producto a otro y una etiqueta que quede legible a cualquier tamaño, porque es lo primero que mira alguien antes de comprar sin haber probado el producto." },
      { type: "p", text: "También cambia el ritmo de la jornada. En gastronomía cada plato se dispara una vez y se pierde si se espera; en producto se puede repetir el mismo disparo diez veces hasta que el ángulo y el reflejo salgan exactos, porque el envase no se estropea entre toma y toma. Eso permite meter más referencias en una misma sesión, siempre que se cuide el orden: conviene fotografiar primero las que comparten formato de envase y dejar para el final las que cambian de tamaño o de material, porque cada cambio implica reajustar la luz." },
      { type: "h2", text: "Los formatos que hacen falta no son uno solo" },
      { type: "p", text: "Un ecommerce pide fondo blanco puro, recorte limpio y la misma distancia de cámara en todo el catálogo. Amazon y otros marketplaces tienen sus propias normas de fondo y encuadre, y una foto que no las cumple se devuelve o no se publica. Las redes sociales piden justo lo contrario: contexto, una mano sirviendo, luz cálida, el producto en uso y no flotando sobre blanco." },
      { type: "p", text: "Pedir estos tres formatos en la misma sesión no es duplicar trabajo, es lo que hace rentable la jornada: se monta la luz una vez y se sacan versiones distintas del mismo producto para cada canal. El error está en pedir solo una de las tres pensando que sirve para todo, y acabar recortando a mano una foto de redes para meterla en la ficha de Amazon, con un resultado que se nota." },
      { type: "img", src: "/clients/gozice/poster.jpg", alt: "Fotograma del reel que produjimos para Gozice: marca de producto", caption: "Gozice — Marca de producto" },
      { type: "h2", text: "La luz y el fondo deciden si el producto parece de marca o de oferta" },
      { type: "p", text: "El vidrio y el plástico reflejan todo lo que tengan delante: un foco mal colocado se ve como una mancha blanca sobre la etiqueta, y una ventana sin controlar se cuela como un reflejo azulado en la tapa. Eso no se arregla en edición sin que se note, se arregla colocando la luz antes de disparar." },
      { type: "p", text: "El fondo importa tanto como la luz. Un catálogo con fondos ligeramente distintos entre productos —un blanco más cálido aquí, un gris ahí— se ve como si cada foto viniera de un proveedor distinto, aunque sea la misma marca. Por eso conviene fijar el fondo y la distancia de cámara antes de empezar, y no ajustarlos producto a producto sobre la marcha." },
      { type: "p", text: "Esto importa todavía más cuando la marca tiene varias referencias con colores de envase distintos, porque cada color refleja la luz de forma distinta: un bote verde absorbe de otra manera que uno transparente, y si no se compensa, uno sale más oscuro que el resto en el mismo catálogo. Ajustar eso lleva tiempo, pero es justo lo que separa un catálogo que se ve profesional de uno que se ve casero." },
      { type: "h2", text: "Qué preguntar antes de contratar" },
      { type: "p", text: "La diferencia entre una sesión que da un catálogo coherente y una que da fotos sueltas se nota antes de empezar a disparar, en cómo responde quien te la ofrece." },
      { type: "ul", items: [
        "¿El fondo es blanco puro homologable para marketplace o un fondo de marca para web y redes? ¿Entregáis las dos versiones?",
        "¿Cuántas referencias (SKU) entran en una misma jornada y qué pasa si el envase cambia de etiqueta más adelante?",
        "¿Incluye foto de detalle de etiqueta e ingredientes, o solo el plano general del envase?",
        "¿Los derechos de uso son vuestros para siempre o hay que volver a pagar para usarlas en otra plataforma?",
        "¿En qué formato y resolución entregáis el archivo final para impresión, web y marketplace?",
      ] },
      { type: "p", text: "Si la respuesta a la primera pregunta es «lo vemos sobre la marcha», conviene desconfiar: un catálogo de producto se decide antes de montar la luz, no se improvisa foto a foto." },
      { type: "img", src: "/clients/daddies/poster.jpg", alt: "Fotograma del reel que produjimos para Daddies: marca de producto", caption: "Daddies — Marca de producto" },
      { type: "h2", text: "Errores que se repiten al encargar fotografía de producto" },
      { type: "p", text: "No suelen ser de presupuesto, son de planteamiento. Se repiten de una marca a otra:" },
      { type: "ul", items: [
        "Fotografiar las referencias en sesiones sueltas a lo largo del año: el catálogo acaba con luces y fondos distintos entre productos que deberían verse como familia.",
        "Pedir solo el formato de redes y usarlo también en la ficha de producto, con un recorte que se nota.",
        "No guardar la configuración de luz y fondo de la sesión, así que la siguiente referencia que se lance no encaja visualmente con las anteriores.",
        "Olvidar el plano de detalle de la etiqueta y tener que repetir la sesión cuando el ecommerce lo pide.",
        "Dar por hecho que una foto de producto vale para cualquier canal sin preguntar qué formato exige cada uno.",
      ] },
      { type: "p", text: "Trabajamos con marcas de alimentación como Jansana, Gozice, Daddies, Té Pone y Gota, y lo que cuenta este artículo sale de esas sesiones, no de un manual general. Si tienes una marca de alimentación y quieres ver cómo quedaría tu catálogo, escríbenos." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
