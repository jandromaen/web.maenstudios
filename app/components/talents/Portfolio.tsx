"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { crearCliente } from "../../lib/supabase/cliente";
import { incrustar, seVeAqui, urlDeFoto, type Trabajo } from "../../lib/talents";

const TOPE = 12;
const MAX_VIDEO = 50 * 1024 * 1024;

const aJpg = (lienzo: HTMLCanvasElement) =>
  new Promise<Blob>((ok, mal) => lienzo.toBlob((b) => (b ? ok(b) : mal(new Error("imagen"))), "image/jpeg", 0.86));

function pintar(origen: CanvasImageSource, ancho: number, alto: number) {
  const escala = Math.min(1, 1600 / Math.max(ancho, alto));
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.round(ancho * escala);
  lienzo.height = Math.round(alto * escala);
  lienzo.getContext("2d")!.drawImage(origen, 0, 0, lienzo.width, lienzo.height);
  return aJpg(lienzo);
}

/** Las fotos se reducen antes de subir: del movil salen de 5 a 10 MB. */
async function prepararFoto(f: File) {
  const mapa = await createImageBitmap(f);
  return pintar(mapa, mapa.width, mapa.height);
}

/** Un fotograma para la portada. Falla si el navegador no sabe abrir el video,
    y es lo que se quiere: tampoco sabria quien visite la ficha. */
function portadaDeVideo(f: File) {
  return new Promise<Blob>((ok, mal) => {
    const v = document.createElement("video");
    const url = URL.createObjectURL(f);
    const fallo = () => { URL.revokeObjectURL(url); mal(new Error("video")); };
    const plazo = setTimeout(fallo, 20000);
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    v.onerror = () => { clearTimeout(plazo); fallo(); };
    v.onloadeddata = () => { v.currentTime = Math.min(1, (v.duration || 2) / 2); };
    v.onseeked = () => {
      clearTimeout(plazo);
      if (!v.videoWidth) return fallo();
      pintar(v, v.videoWidth, v.videoHeight).then(ok, mal).finally(() => URL.revokeObjectURL(url));
    };
    v.src = url;
  });
}

/** El portfolio que se ve en la ficha. Lo usa el creador y, si se lo pide, Maen. */
export default function Portfolio({ creadorId, inicial }: { creadorId: string; inicial: Trabajo[] }) {
  const router = useRouter();
  const [piezas, setPiezas] = useState(inicial);
  const [enlace, setEnlace] = useState("");
  const [estado, setEstado] = useState("");
  const [error, setError] = useState("");

  async function anadir(fila: Pick<Trabajo, "tipo" | "url"> & { miniatura?: string }) {
    const { data, error } = await crearCliente().from("creador_trabajos")
      .insert({ ...fila, creador_id: creadorId, orden: Date.now() % 2000000000 }).select().single();
    if (error) throw error;
    setPiezas((p) => [...p, data as Trabajo]);
  }

  async function subir(archivos: File[]) {
    setError("");
    const almacen = crearCliente().storage.from("talents");
    const fallos: string[] = [];
    let libres = TOPE - piezas.length;
    for (const [i, f] of archivos.entries()) {
      if (libres <= 0) { fallos.push(`Solo caben ${TOPE} piezas.`); break; }
      setEstado(`Subiendo ${i + 1} de ${archivos.length}…`);
      const base = `${creadorId}/obras/${crypto.randomUUID()}`;
      try {
        if (f.type.startsWith("image/")) {
          const { error } = await almacen.upload(`${base}.jpg`, await prepararFoto(f), { contentType: "image/jpeg" });
          if (error) throw error;
          await anadir({ tipo: "foto", url: `${base}.jpg` });
        } else {
          if (f.size > MAX_VIDEO) { fallos.push(`«${f.name}» pesa más de 50 MB.`); continue; }
          const portada = await portadaDeVideo(f).catch(() => null);
          if (!portada) { fallos.push(`«${f.name}» no se puede ver en todos los navegadores. Expórtalo en MP4 desde CapCut o desde tu móvil.`); continue; }
          const ruta = `${base}.${f.type === "video/quicktime" ? "mov" : "mp4"}`;
          const [a, b] = await Promise.all([
            almacen.upload(ruta, f, { contentType: f.type }),
            almacen.upload(`${base}.jpg`, portada, { contentType: "image/jpeg" }),
          ]);
          if (a.error || b.error) throw a.error ?? b.error;
          await anadir({ tipo: "video", url: ruta, miniatura: `${base}.jpg` });
        }
        libres--;
      } catch {
        fallos.push(`No se ha podido subir «${f.name}».`);
      }
    }
    setEstado("");
    setError(fallos.join(" "));
    router.refresh();
  }

  async function quitar(t: Trabajo) {
    const cliente = crearCliente();
    const { error } = await cliente.from("creador_trabajos").delete().eq("id", t.id);
    if (error) { setError("No se ha podido quitar."); return; }
    if (t.tipo !== "enlace") await cliente.storage.from("talents").remove([t.url, t.miniatura].filter((x): x is string => Boolean(x)));
    setPiezas((p) => p.filter((x) => x.id !== t.id));
    router.refresh();
  }

  async function mover(i: number, paso: number) {
    const nuevas = [...piezas];
    [nuevas[i], nuevas[i + paso]] = [nuevas[i + paso], nuevas[i]];
    setPiezas(nuevas);
    const cliente = crearCliente();
    const res = await Promise.all(nuevas.map((t, orden) => cliente.from("creador_trabajos").update({ orden }).eq("id", t.id)));
    if (res.some((r) => r.error)) setError("No se ha podido guardar el orden.");
    router.refresh();
  }

  return (
    <section className="portfolio">
      <h2>Tu trabajo</h2>
      <p className="form-note">Sube tus mejores fotos y vídeos. Se ven directamente en tu ficha, en este orden.</p>

      {piezas.length ? (
        <ul className="portfolio-piezas">
          {piezas.map((t, i) => {
            const mini = urlDeFoto(t.tipo === "foto" ? t.url : (t.miniatura ?? null));
            return (
              <li key={t.id}>
                <div className="portfolio-mini">
                  {mini
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={mini} alt={`Pieza ${i + 1}`} />
                    : <span>{incrustar(t.url)?.red ?? "Web externa"}</span>}
                </div>
                {seVeAqui(t) ? null : <p className="form-note">No se ve en tu ficha. Sube la pieza.</p>}
                <div className="portfolio-botones">
                  <button type="button" disabled={i === 0} onClick={() => mover(i, -1)} aria-label={`Adelantar la pieza ${i + 1}`}>←</button>
                  <button type="button" disabled={i === piezas.length - 1} onClick={() => mover(i, 1)} aria-label={`Retrasar la pieza ${i + 1}`}>→</button>
                  <button type="button" onClick={() => quitar(t)}>Quitar</button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      <label className={`btn btn-primary portfolio-subir${estado ? " ocupado" : ""}`}>
        {estado || "Subir fotos o vídeos"}
        <input type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime" disabled={Boolean(estado)}
          onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; if (f.length) subir(f); }} />
      </label>
      <p className="form-note">Hasta {TOPE} piezas. Vídeos en MP4 de 50 MB como máximo.</p>

      <form className="form portfolio-enlace" onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        const url = enlace.trim();
        if (!incrustar(url)) { setError("Pega el enlace completo de un reel de Instagram o de un vídeo de TikTok. Si tu trabajo está en otra web, sube las piezas."); return; }
        try { await anadir({ tipo: "enlace", url }); setEnlace(""); router.refresh(); }
        catch { setError("No se ha podido añadir."); }
      }}>
        <label>
          O pega un reel de Instagram o un TikTok
          <input value={enlace} onChange={(e) => setEnlace(e.target.value)} placeholder="https://www.instagram.com/reel/…" />
        </label>
        <button className="btn btn-ghost" type="submit">Añadir</button>
      </form>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
    </section>
  );
}
