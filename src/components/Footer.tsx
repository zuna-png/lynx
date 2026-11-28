import Link from "next/link";
import { DIRECCION, EMAIL, TELEFONO, TELEFONO_LEGIBLE, TIEMPO_COTIZACION } from "@/lib/contacto";
import { PIE } from "@/lib/navegacion";
import Logo from "./Logo";

/**
 * El borde superior izquierdo usa el radio de termoformado: la misma curva
 * del zoclo sanitario del corte del Hero, repetida como unión entre secciones.
 */
export default function Footer() {
  return (
    <footer className="mt-24 bg-grafito text-alba rounded-tl-[4rem] sm:rounded-tl-[6rem]">
      <div className="mx-auto max-w-sitio px-6 lg:px-10 pt-20 pb-28 sm:pb-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo className="h-7 w-auto text-blanco" />
            <p className="mt-6 text-alba/75">
              LYNX atiende cada proyecto a través de su distribuidor autorizado.
              Nunca cotizamos por fuera del canal.
            </p>
            <p className="mt-4 text-alba/75">{TIEMPO_COTIZACION}.</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {PIE.map((col) => (
              <nav key={col.titulo} aria-label={col.titulo}>
                <h2 className="font-sans text-[15px] font-semibold text-blanco">{col.titulo}</h2>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {col.enlaces.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-alba/70 hover:text-blanco">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-alba/15 grid gap-6 sm:grid-cols-2 text-[15px] text-alba/70">
          <address className="not-italic space-y-1">
            {DIRECCION.map((linea) => (
              <p key={linea}>{linea}</p>
            ))}
            <p>
              <a href={`tel:${TELEFONO}`} className="hover:text-blanco">{TELEFONO_LEGIBLE}</a>
              {", "}
              <a href={`mailto:${EMAIL}`} className="hover:text-blanco">{EMAIL}</a>
            </p>
          </address>
          <div className="sm:text-right space-y-1">
            <p>© {new Date().getFullYear()} LYNX Superficies Sólidas</p>
            <Link href="/aviso-de-privacidad" className="hover:text-blanco">Aviso de privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
