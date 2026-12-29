import { cookies } from "next/headers";
import { cache } from "react";
import { crearClienteServidor, usuarioActual } from "./supabase/servidor";

export type Rol = "equipo" | "marca" | "creador";

/**
 * Quien es el que ha entrado, segun en que tabla tiene fila.
 *
 * Nunca se mira user_metadata para decidir: lo edita el propio usuario. Aqui
 * solo sirve para elegir que alta ensenar a quien acaba de registrarse.
 */
export const cuentaActual = cache(async () => {
  const usuario = await usuarioActual();
  if (!usuario) return null;
  const supabase = await crearClienteServidor();
  const [{ data: equipo }, { data: marca }, { data: creador }] = await Promise.all([
    supabase.from("equipo").select("usuario_id").eq("usuario_id", usuario.id).maybeSingle(),
    supabase.from("marcas").select("id, empresa").eq("id", usuario.id).maybeSingle(),
    supabase.from("creadores").select("id, nombre, aprobado_en").eq("id", usuario.id).maybeSingle(),
  ]);
  /* Maen puede ver la web como creador o como marca. La cookie solo elige
     pantalla: los permisos los sigue poniendo la base de datos. */
  const vista = equipo ? (await cookies()).get("talents_vista")?.value : undefined;
  const rol: Rol = equipo
    ? (vista === "creador" || vista === "marca" ? vista : "equipo")
    : marca
      ? "marca"
      : creador
        ? "creador"
        : usuario.user_metadata?.tipo === "marca" ? "marca" : "creador";
  const nueva = equipo ? (rol === "marca" ? !marca : rol === "creador" && !creador) : !marca && !creador;
  return { usuario, supabase, rol, esEquipo: Boolean(equipo), aprobado: Boolean(creador?.aprobado_en), nueva };
});
