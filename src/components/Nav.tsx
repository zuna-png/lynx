"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CTA_ASESORIA, CTA_COTIZAR, MENU } from "@/lib/navegacion";
import { Boton } from "./Boton";
import Logo from "./Logo";

export default function Nav() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);

  // Cierra el menú móvil al navegar.
  useEffect(() => setAbierto(false), [pathname]);

  const activo = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 bg-alba/85 backdrop-blur-md border-b border-niebla/60">
      <div className="mx-auto max-w-sitio px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link href="/" aria-label="LYNX, inicio" className="shrink-0 text-grafito">
          <Logo className="h-6 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:flex items-center gap-8 text-[15px]">
          {MENU.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={activo(l.href) ? "page" : undefined}
              className="text-grafito-suave hover:text-grafito aria-[current=page]:text-grafito aria-[current=page]:underline underline-offset-[6px] decoration-quirofano decoration-2"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Boton href={CTA_ASESORIA.href} variante="secundario" tamano="sm" className="hidden lg:inline-flex">
            {CTA_ASESORIA.label}
          </Boton>
          <Boton href={CTA_COTIZAR.href} tamano="sm">
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">{CTA_COTIZAR.label}</span>
          </Boton>
          <Boton
            type="button"
            variante="icono"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
              {abierto ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </Boton>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="lg:hidden border-t border-niebla/60 bg-alba px-6 pb-4"
        >
          {MENU.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={activo(l.href) ? "page" : undefined}
              className="flex items-center min-h-[52px] border-b border-niebla/60 last:border-b-0 text-lg aria-[current=page]:text-quirofano"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={CTA_ASESORIA.href}
            className="flex items-center min-h-[52px] text-lg aria-[current=page]:text-quirofano"
            aria-current={activo(CTA_ASESORIA.href) ? "page" : undefined}
          >
            {CTA_ASESORIA.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
