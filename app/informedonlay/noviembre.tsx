import type { CSSProperties } from "react";
import { FOTO } from "./datos";
import { Cifra, Diapositiva, Encabezado, Foto, Lista, Video, abs, type Diapo } from "./diapos";

/**
 * Informe de noviembre de 2026 de @donlayrestaurante: el primer mes con Maen
 * Studios al frente del contenido.
 *
 * Datos de Instagram Insights vía Windsor.ai, sacados el 4 de diciembre de 2026:
 * - Publicaciones: las 10 del feed del 4 al 30 de noviembre.
 * - Cuenta: totales diarios de septiembre, octubre y noviembre.
 * - Referencia «antes»: la media mensual del informe anterior (24 publicaciones
 *   de abril a octubre, datos a 23 de octubre), la etapa de la agencia anterior.
 *
 * Normas de Don Lay: «cocina cantonesa», nunca «china» ni «tradicional»; a la
 * dueña siempre «Nieves Ye».
 */

type Pub = {
  n: number;
  fecha: string;
  formato: "Carrusel" | "Foto" | "Reel";
  tema: string;
  alcance: number;
  vistas: number;
  interacciones: number;
  comentarios: number;
  compartidos: number;
};

const img = (n: number) => `/informedonlay/noviembre/nov-${String(n).padStart(2, "0")}.jpg`;
const REEL_30 = "/informedonlay/noviembre/reel-30-nov.mp4";

const PUBS: Pub[] = [
  { n: 1, fecha: "4 nov", formato: "Carrusel", tema: "Dim Sum Early Lunch", alcance: 979, vistas: 2113, interacciones: 37, comentarios: 0, compartidos: 1 },
  { n: 2, fecha: "5 nov", formato: "Reel", tema: "La sala y la cocina", alcance: 791, vistas: 1161, interacciones: 45, comentarios: 2, compartidos: 2 },
  { n: 3, fecha: "7 nov", formato: "Foto", tema: "Li Dong, plato de temporada", alcance: 800, vistas: 1367, interacciones: 29, comentarios: 0, compartidos: 0 },
  { n: 4, fecha: "8 nov", formato: "Carrusel", tema: "Nieves Ye y la hostelería", alcance: 1895, vistas: 4049, interacciones: 103, comentarios: 5, compartidos: 5 },
  { n: 5, fecha: "10 nov", formato: "Carrusel", tema: "Así se trabaja en la cocina", alcance: 687, vistas: 1347, interacciones: 32, comentarios: 0, compartidos: 4 },
  { n: 6, fecha: "15 nov", formato: "Carrusel", tema: "Celebraciones de fin de año", alcance: 743, vistas: 1639, interacciones: 40, comentarios: 1, compartidos: 0 },
  { n: 7, fecha: "17 nov", formato: "Reel", tema: "Qué es la cocina cantonesa", alcance: 650, vistas: 999, interacciones: 59, comentarios: 6, compartidos: 6 },
  { n: 8, fecha: "20 nov", formato: "Reel", tema: "Dos días para un pato laqueado", alcance: 568, vistas: 846, interacciones: 27, comentarios: 0, compartidos: 1 },
  { n: 9, fecha: "26 nov", formato: "Carrusel", tema: "Doce cócteles, doce signos", alcance: 546, vistas: 1180, interacciones: 26, comentarios: 1, compartidos: 1 },
  { n: 10, fecha: "30 nov", formato: "Reel", tema: "Reel del 30 de noviembre", alcance: 1266, vistas: 2180, interacciones: 122, comentarios: 8, compartidos: 25 },
];
const p = (n: number) => PUBS[n - 1];

const fila: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 300px 230px 220px",
  alignItems: "baseline",
  padding: "10px 0",
  borderTop: "1px solid rgba(246,240,232,.18)",
};

function Comparativa() {
  const filas: [string, string, string, string][] = [
    ["Publicaciones en el feed", "4", "10", "×2,5"],
    ["Reels", "0,3", "4", "×12"],
    ["Vistas de las publicaciones", "7.743", "16.881", "+118 %"],
    ["Alcance sumado de las publicaciones", "4.448", "8.925", "+101 %"],
    ["Interacciones", "160", "520", "+225 %"],
    ["Comentarios", "4,5", "23", "×5"],
    ["Compartidos", "15", "45", "×3"],
    ["Guardados", "17", "27", "+57 %"],
    ["Engagement sobre el alcance", "3,7 %", "5,8 %", "+2,1 puntos"],
  ];
  return (
    <div style={abs(290, 96, 1728)}>
      <div style={{ ...fila, borderTop: "none", fontSize: 19, fontWeight: 500, letterSpacing: "0.04em", opacity: 0.6 }}>
        <span>Métrica</span>
        <span>Media mensual abr–oct</span>
        <span>Noviembre</span>
        <span>Cambio</span>
      </div>
      {filas.map(([m, a, n, c]) => (
        <div key={m} style={fila}>
          <span style={{ fontSize: 27 }}>{m}</span>
          <span style={{ fontSize: 27, opacity: 0.6 }}>{a}</span>
          <span className="d-num" style={{ fontSize: 42 }}>{n}</span>
          <span style={{ fontSize: 25, fontWeight: 500 }}>{c}</span>
        </div>
      ))}
    </div>
  );
}

export const DIAPOS_NOVIEMBRE: Diapo[] = [
  {
    id: "portada",
    titulo: "Portada",
    contenido: (
      <Diapositiva fondo="rojo" parte="noviembre" cabecera={false}>
        <Foto src={img(4)} alt="Nieves Ye en la sala de Don Lay" style={abs(0, 0, 820, 1080)} posicion="50% 40%" />
        <p className="d-et" style={abs(96, 920)}>
          @donlayrestaurante · Madrid · Diciembre 2026
        </p>
        <img src="/informedonlay/logo-beige.svg" alt="Don Lay" style={{ ...abs(300, 920), width: 640, height: "auto" }} />
        <h1 className="d-tit d-tit--m" style={{ ...abs(620, 920, 900), lineHeight: 1.1 }}>
          Informe de Instagram de noviembre
        </h1>
        <p style={{ ...abs(850, 920, 860), fontSize: 28, opacity: 0.85 }}>
          El primer mes con el nuevo calendario de contenido
        </p>
        <p style={{ ...abs(960, 920), fontSize: 22, fontWeight: 400, letterSpacing: "0.06em", opacity: 0.8 }}>MAEN STUDIOS</p>
      </Diapositiva>
    ),
  },
  {
    id: "resumen",
    titulo: "Noviembre en cifras",
    contenido: (
      <Diapositiva fondo="negro" parte="noviembre">
        <Encabezado
          etiqueta="01 · Resumen"
          titulo="Noviembre en cifras"
          sub="Comparado con la media mensual de abril a octubre y con octubre"
          width={1100}
        />
        <div style={{ ...abs(450, 96, 1060), display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px 56px" }}>
          <Cifra num="×3,2" titulo="Interacciones" texto="520 en noviembre frente a 160 al mes de media entre abril y octubre" />
          <Cifra num="+48 %" titulo="Alcance diario de la cuenta" texto="418 cuentas al día frente a 274 en octubre" />
          <Cifra num="23" titulo="Comentarios en un mes" texto="En los seis meses anteriores hubo 27 en total" />
          <Cifra num="196" titulo="Nuevos seguidores" texto="Del 4 al 30 de noviembre, unos 7 al día" />
        </div>
        <Foto src={img(3)} alt="Plato de temporada por Li Dong" style={abs(76, 1240, 680, 1004)} />
      </Diapositiva>
    ),
  },
  {
    id: "trabajo",
    titulo: "Qué hemos hecho",
    contenido: (
      <Diapositiva fondo="beige" parte="noviembre">
        <Encabezado etiqueta="02 · El trabajo del mes" titulo="Un calendario fijo, desde el 4 de noviembre" width={1060} />
        <Lista
          style={abs(470, 96, 1060)}
          items={[
            "10 publicaciones en el feed, frente a 4 al mes de media",
            "Reel los jueves y carruseles los martes y domingos",
            "4 reels en un mes: antes hubo 2 en seis meses",
            "Stories todos los días desde el 4 de noviembre",
            "Nieves Ye a cámara y con voz propia, y copys también en inglés para el público internacional",
          ]}
        />
        <Foto src={img(1)} alt="Dim Sum Early Lunch, sábados y domingos desde las 12:30" style={abs(76, 1240, 680, 1004)} />
      </Diapositiva>
    ),
  },
  {
    id: "comparativa",
    titulo: "Antes y ahora",
    contenido: (
      <Diapositiva fondo="negro" parte="noviembre">
        <Encabezado etiqueta="03 · Publicaciones" titulo="Antes y ahora" width={1500} top={110} />
        <Comparativa />
        <p style={{ ...abs(1020, 96, 1728), fontSize: 17, opacity: 0.55 }}>
          Media mensual de abril a octubre: las 24 publicaciones del informe anterior. Noviembre: las 10 publicaciones del 4 al 30 de noviembre, con datos a 4 de diciembre.
        </p>
      </Diapositiva>
    ),
  },
  {
    id: "cuenta",
    titulo: "La cuenta crece",
    contenido: (
      <Diapositiva fondo="beige" parte="noviembre">
        <Encabezado
          etiqueta="04 · La cuenta"
          titulo="La cuenta llega a más gente"
          sub="Toda la actividad del perfil, con stories incluidas · noviembre frente a octubre"
          width={1100}
        />
        <div style={{ ...abs(470, 96, 1060), display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px 56px" }}>
          <Cifra num="+48 %" titulo="Alcance diario medio" texto="418 cuentas al día en noviembre frente a 274 en octubre" />
          <Cifra num="+9 %" titulo="Cuentas que interactúan" texto="610 en noviembre frente a 562 en octubre; +18 % sobre la media de septiembre y octubre" />
          <Cifra num="×2" titulo="Comentarios en la cuenta" texto="22 en noviembre frente a 11 en octubre" />
          <Cifra num="27.241" titulo="Seguidores" texto="196 nuevos en noviembre · 27.161 el 23 de octubre" />
        </div>
        <Foto src={img(6)} alt="Reservado de Don Lay preparado para una celebración" style={abs(76, 1240, 680, 1004)} />
      </Diapositiva>
    ),
  },
  {
    id: "reels",
    titulo: "El reel ya engancha",
    contenido: (
      <Diapositiva fondo="rojo" parte="noviembre">
        <Encabezado etiqueta="05 · Reels" titulo="El reel ya engancha" width={1060} />
        <div style={{ ...abs(430, 96, 1080), display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px 56px" }}>
          <Cifra num="8,0 s" titulo="Visionado medio de los reels" texto="Antes, 4,5 s: casi el doble de tiempo viendo cada vídeo" />
          <Cifra num="4" titulo="Reels en noviembre" texto="Frente a 2 en los seis meses anteriores" />
          <Cifra
            num="122"
            titulo="Interacciones del reel del 30 de noviembre"
            texto="La publicación con más interacciones desde abril: 83 likes, 25 compartidos y 8 comentarios, con 10,6 s de visionado medio"
            style={{ gridColumn: "span 2" }}
          />
        </div>
        <Video src={REEL_30} poster={img(10)} style={abs(110, 1330, 500, 889)} />
        <span style={{ ...abs(1012, 1330), fontSize: 20, opacity: 0.8 }}>Reel del 30 de noviembre</span>
      </Diapositiva>
    ),
  },
  {
    id: "top",
    titulo: "Lo que mejor ha funcionado",
    contenido: (
      <Diapositiva fondo="beige" parte="noviembre">
        <Encabezado
          etiqueta="06 · Publicaciones"
          titulo="Lo mejor del mes"
          sub="Las cinco publicaciones de noviembre con más interacciones"
          width={1150}
          top={130}
        />
        <div style={{ ...abs(150, 1330, 494), borderLeft: "1px solid rgba(29,29,27,.3)", paddingLeft: 36 }}>
          <p className="d-num" style={{ fontSize: 72 }}>4.049</p>
          <p style={{ fontSize: 24, fontWeight: 500, marginTop: 10, lineHeight: 1.3 }}>Vistas del carrusel de Nieves Ye</p>
          <p style={{ fontSize: 19, marginTop: 8, opacity: 0.75, lineHeight: 1.4 }}>
            La publicación más vista desde abril: la historia de quien está detrás de Don Lay es lo que más conecta
          </p>
        </div>
        <div className="d-rank" style={abs(410, 96, 1728)}>
          {[
            [p(10), "1.266 de alcance · 25 compartidos · 8 comentarios"],
            [p(4), "1.895 de alcance · 87 likes · 20 visitas al perfil"],
            [p(7), "6 comentarios y 6 compartidos · 7,7 s de visionado"],
            [p(2), "791 de alcance · 6,0 s de visionado"],
            [p(6), "1.639 vistas · 11 visitas al perfil"],
          ].map(([pub, nota]) => {
            const x = pub as Pub;
            return (
              <div key={x.n}>
                <figure style={{ aspectRatio: "1 / 1" }}>
                  <img src={img(x.n)} alt={x.tema} />
                </figure>
                <p className="d-num">{x.interacciones}</p>
                <h3>
                  {x.tema} · {x.formato.toLowerCase()} · {x.fecha}
                </h3>
                <p>{nota as string}</p>
              </div>
            );
          })}
        </div>
      </Diapositiva>
    ),
  },
  {
    id: "galeria",
    titulo: "Las 10 publicaciones",
    contenido: (
      <Diapositiva fondo="negro" parte="noviembre">
        <Encabezado
          etiqueta="07 · Noviembre · La cifra de cada publicación son sus interacciones"
          titulo="Las 10 publicaciones del mes"
          sub="Por orden de publicación. El reel del 30 de noviembre se reproduce en vídeo."
          width={1728}
          top={120}
        />
        <div className="d-gal" style={{ top: 380, left: 300, right: 300, gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
          {PUBS.map((x) => (
            <figure key={x.n} style={{ aspectRatio: "1 / 1" }}>
              {x.n === 10 ? (
                <video src={REEL_30} poster={img(10)} autoPlay muted loop playsInline preload="metadata" />
              ) : (
                <img src={img(x.n)} alt={x.tema} style={{ objectPosition: "50% 35%" }} />
              )}
              {x.formato === "Reel" && <span className="d-marca-reel">Reel</span>}
              <figcaption>
                <b>{x.interacciones}</b>
                {x.fecha} · {x.tema}
              </figcaption>
            </figure>
          ))}
        </div>
      </Diapositiva>
    ),
  },
  {
    id: "siguiente",
    titulo: "Siguientes pasos",
    contenido: (
      <Diapositiva fondo="beige" parte="noviembre">
        <Encabezado etiqueta="08 · Diciembre" titulo="Siguientes pasos" width={1060} />
        <Lista
          style={abs(420, 96, 1060)}
          items={[
            "Que cada publicación llegue más lejos: con más publicaciones el alcance se reparte, y ahora toca subir el de cada una",
            "Reels con gancho en el primer segundo, para que menos gente los pase de largo",
            "Más Nieves Ye a cámara: es el contenido que más conecta",
            "Invitar a la conversación y colaborar con perfiles gastronómicos de Madrid",
            "Navidad y celebraciones de grupo en el feed y en stories",
          ]}
        />
        <Foto src={img(9)} alt="Cóctel de autor de la barra de Don Lay" style={abs(76, 1240, 680, 1004)} />
      </Diapositiva>
    ),
  },
  {
    id: "gracias",
    titulo: "Gracias",
    contenido: (
      <Diapositiva fondo="rojo" parte="noviembre" cabecera={false}>
        <Foto src={FOTO.barArbol} alt="Barra de Don Lay" style={abs(0, 0, 820, 1080)} posicion="40% 50%" />
        <img src="/informedonlay/logo-beige.svg" alt="Don Lay" style={{ ...abs(110, 920), width: 420, height: "auto" }} />
        <h2 className="d-tit d-tit--xl" style={abs(420, 920)}>Gracias</h2>
        <p style={{ ...abs(600, 920), fontSize: 26, opacity: 0.85 }}>Maen Studios · info@maenstudios.com · maenstudios.com</p>
        <p className="d-tit" style={{ ...abs(800, 920, 940), fontSize: 80, lineHeight: 1.05, textAlign: "right" }}>
          Alta cocina cantonesa
          <br />
          en Madrid
        </p>
      </Diapositiva>
    ),
  },
];
