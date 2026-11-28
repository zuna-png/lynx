import Link from "next/link";
import Hero from "@/components/Hero";
import { PIE } from "@/lib/navegacion";

// Fase 0: Hero definitivo + índice de aplicaciones. El resto de las secciones
// del inicio (PLAN.md §5.1) llega en la Fase 1.
const APLICACIONES = PIE.find((c) => c.titulo === "Aplicaciones")!.enlaces;

export default function Inicio() {
  return (
    <>
      <Hero />

      <section aria-labelledby="aplicaciones" className="mx-auto max-w-sitio px-6 lg:px-10 mt-28">
        <h2 id="aplicaciones" className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
          Dónde trabaja una superficie sin juntas
        </h2>
        <ul className="mt-10 border-t border-niebla">
          {APLICACIONES.map((a) => (
            <li key={a.href} className="border-b border-niebla">
              <Link
                href={a.href}
                className="group flex items-center justify-between gap-6 py-7 sm:py-9"
              >
                <span className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium tracking-[-0.02em] group-hover:text-quirofano transition-colors">
                  {a.label}
                </span>
                <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 text-grafito-suave group-hover:text-quirofano transition-colors" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
