"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Rol } from "../../lib/cuenta";
import { crearCliente } from "../../lib/supabase/cliente";

const MENU: Record<Rol, [string, string][]> = {
  creador: [["Ofertas", "/talents/anuncios"], ["Mis solicitudes", "/talents/solicitudes"], ["Valoraciones", "/talents/valoraciones"], ["Mi ficha", "/talents/panel"]],
  marca: [["Mis ofertas", "/talents/marca"], ["Valoraciones", "/talents/valoraciones"], ["Creadores", "/talents/creadores"]],
  equipo: [["Gestión", "/talents/equipo"], ["Catálogo", "/talents/creadores"]],
};

export default function NavCuenta({ rol }: { rol: Rol }) {
  const ruta = usePathname();
  const router = useRouter();
  return (
    <nav className="cuenta-nav" aria-label="Tu cuenta">
      {MENU[rol].map(([nombre, href]) => (
        <Link key={href} href={href} aria-current={ruta.startsWith(href) ? "page" : undefined}>
          {nombre}
        </Link>
      ))}
      <button
        type="button"
        onClick={async () => {
          await crearCliente().auth.signOut();
          router.push("/talents");
          router.refresh();
        }}
      >
        Salir
      </button>
    </nav>
  );
}
