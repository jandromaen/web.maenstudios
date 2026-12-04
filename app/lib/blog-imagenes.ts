import { clients } from "../clients";
import { normalizar } from "./blog-temas";

/**
 * Las imágenes que un artículo del blog puede usar.
 *
 * No es una lista escrita a mano: sale del portfolio. Cada cliente tiene un
 * `poster`, que es un fotograma de SU reel —producido por nosotros— y algunos
 * tienen además fotos de la sesión. Eso da material propio, ya optimizado, y
 * con el nombre, el sector y el claim de la marca al lado para describirlo sin
 * inventar nada.
 *
 * Por qué un catálogo y no dejar elegir la ruta: en /public hay más de 600
 * jpg, y buena parte son moodboards y referencias de terceros metidas en los
 * decks de propuesta. Publicar una de esas en el blog sería usar la foto de
 * otro. Aquí solo entra lo que es nuestro.
 */
export type ImagenBlog = {
  src: string;
  /** Texto alternativo, obligatorio: es accesibilidad y también SEO. */
  alt: string;
  /** Pie de foto. Dice de quién es el trabajo, que es medio motivo de ponerla. */
  caption: string;
  sector: string;
  /** Palabras por las que esta imagen encaja con un tema */
  palabras: string[];
};

function deCliente(c: (typeof clients)[number]): ImagenBlog[] {
  const salida: ImagenBlog[] = [];
  const palabras = [
    ...normalizar(c.name),
    ...normalizar(c.sector),
    ...normalizar(c.tagline),
  ];
  const caption = `${c.name} — ${c.tagline}`;

  if (c.poster) {
    salida.push({
      src: c.poster,
      alt: `Fotograma del reel que produjimos para ${c.name}: ${c.tagline.toLowerCase()}`,
      caption,
      sector: c.sector,
      palabras,
    });
  }

  for (const [i, foto] of (c.photos ?? []).entries()) {
    salida.push({
      src: foto,
      alt: `Foto de la sesión de ${c.name}: ${c.tagline.toLowerCase()}`,
      caption: i === 0 ? caption : `${caption} (${i + 1})`,
      sector: c.sector,
      palabras,
    });
  }

  return salida;
}

/**
 * ¿Son la misma palabra? Comparar exacto no sirve aquí: el sector del cliente
 * es «Gastronomía» y el tema habla de «gastronómica», y así un artículo de
 * restaurantes se ilustraba con una marca de alpargatas. Con que una empiece
 * por la otra basta, exigiendo cinco letras para que «con» no empareje con
 * «contenido».
 */
function mismaRaiz(a: string, b: string) {
  if (a === b) return true;
  const corta = a.length < b.length ? a : b;
  const larga = a.length < b.length ? b : a;
  return corta.length >= 5 && larga.startsWith(corta);
}

/** Todo el material disponible, en el orden del portfolio. */
export function catalogo(): ImagenBlog[] {
  return clients.flatMap(deCliente);
}

/**
 * Las imágenes que mejor acompañan a un tema, de más a menos encaje.
 *
 * Se mide cuántas palabras del tema aparecen en la marca —su sector y su
 * claim—, no al revés: si se midiera sobre el vocabulario de la imagen,
 * ganarían siempre las marcas con el claim más largo.
 *
 * Nunca devuelve vacío. Un artículo sin foto es exactamente lo que había que
 * arreglar, así que cuando nada encaja por tema se devuelve el principio del
 * catálogo —que es el orden del portfolio, o sea las marcas que mejor nos
 * representan— en vez de dejar al que lo ejecute sin opciones y tentado de
 * escribir una ruta a mano.
 */
export function imagenesPara(tema: string, cuantas = 4): ImagenBlog[] {
  const todas = catalogo();
  const buscadas = normalizar(tema);

  const puntuadas = todas
    .map((img) => {
      const comunes = buscadas.filter((p) =>
        img.palabras.some((q) => mismaRaiz(p, q)),
      ).length;
      return { img, encaje: buscadas.length ? comunes / buscadas.length : 0 };
    })
    .filter((x) => x.encaje > 0)
    .sort((a, b) => b.encaje - a.encaje);

  /* Una marca, una foto. Si no, un artículo de gastronomía se llevaría las
     cuatro imágenes del mismo restaurante y parecería un caso de cliente. */
  const vistas = new Set<string>();
  const elegidas: ImagenBlog[] = [];
  for (const { img } of puntuadas) {
    if (vistas.has(img.caption.split(" — ")[0])) continue;
    vistas.add(img.caption.split(" — ")[0]);
    elegidas.push(img);
    if (elegidas.length === cuantas) return elegidas;
  }

  for (const img of todas) {
    const marca = img.caption.split(" — ")[0];
    if (vistas.has(marca)) continue;
    vistas.add(marca);
    elegidas.push(img);
    if (elegidas.length === cuantas) break;
  }

  return elegidas;
}

/** ¿Es una ruta del catálogo? Lo usa la revisión antes de publicar. */
export function esImagenDelCatalogo(src: string): boolean {
  return catalogo().some((i) => i.src === src);
}
