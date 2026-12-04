/**
 * Que imagenes puede usar el articulo de esta semana.
 *
 * Lo usa la rutina de los martes, despues de blog-tema.ts. La eleccion de
 * material NO la hace el modelo escribiendo rutas: en /public hay mas de 600
 * jpg y buena parte son moodboards y referencias de terceros metidas en los
 * decks de propuesta. Publicar una de esas seria usar la foto de otro.
 *
 * Aqui solo sale material nuestro: el poster de cada cliente es un fotograma
 * de su reel, producido por nosotros, y viene con el nombre y el claim de la
 * marca para escribir el alt y el pie sin inventar nada.
 *
 *   npx tsx scripts/blog-imagenes.ts "cuanto cuesta un reel"
 */
import { imagenesPara } from "../app/lib/blog-imagenes";

async function main() {
  const tema = process.argv.slice(2).join(" ").trim();

  if (!tema) {
    console.error('Falta el tema. Uso: npx tsx scripts/blog-imagenes.ts "<tema>"');
    process.exit(1);
  }

  const imagenes = imagenesPara(tema, 5);

  console.log(
    JSON.stringify(
      {
        tema,
        portada: imagenes[0],
        /* El resto, para repartir por el cuerpo del articulo. */
        disponibles: imagenes,
        aviso:
          "Usa SOLO estas rutas, tal cual. Cualquier otra la rechaza la revision de blog-publicar.ts.",
      },
      null,
      2,
    ),
  );
}

main().catch((e) => {
  console.error("No se han podido listar imagenes:", e instanceof Error ? e.message : e);
  process.exit(1);
});
