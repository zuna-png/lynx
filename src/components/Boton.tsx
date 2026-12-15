import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Sistema único de botones. Toda acción del sitio sale de aquí.
 * Bordes de contorno: grafito/60 (aprox. 4:1 sobre alba y blanco, WCAG 1.4.11).
 */
export type Variante =
  | "primario"
  | "secundario"
  | "oscuro-primario"
  | "oscuro-secundario"
  | "texto"
  | "oscuro-texto"
  | "icono"
  | "chip"
  | "flotante";
export type Tamano = "md" | "sm";

const FOCO_CLARO =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-quirofano";
/* Anillo doble: halo blanco + contorno quirofano, legible sobre claro y sobre grafito/quirofano. */
const FOCO_DOBLE = `${FOCO_CLARO} focus-visible:shadow-[0_0_0_2px_#fff]`;
const FOCO_OSCURO =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blanco";

const BASE = "inline-flex items-center justify-center rounded-full font-medium transition-colors whitespace-nowrap";
const DESHABILITADO = "disabled:opacity-60 disabled:pointer-events-none";

const TAMANO: Record<Tamano, string> = {
  md: "min-h-[52px] px-7 text-base",
  sm: "min-h-[44px] px-5 text-[15px]",
};

const VARIANTE: Record<Variante, string> = {
  primario: `${BASE} bg-quirofano text-blanco hover:bg-quirofano-oscuro ${FOCO_DOBLE}`,
  secundario: `${BASE} border border-grafito/60 text-grafito hover:border-grafito ${FOCO_DOBLE}`,
  "oscuro-primario": `${BASE} bg-blanco text-quirofano-oscuro hover:bg-bruma ${FOCO_OSCURO}`,
  "oscuro-secundario": `${BASE} border border-blanco/60 text-blanco hover:border-blanco ${FOCO_OSCURO}`,
  texto: `inline-flex items-center min-h-[44px] font-medium text-quirofano underline underline-offset-4 hover:text-quirofano-oscuro transition-colors ${FOCO_CLARO}`,
  "oscuro-texto": `inline-flex items-center min-h-[44px] px-2 font-medium text-alba/85 underline underline-offset-4 decoration-alba/40 hover:text-blanco hover:decoration-blanco transition-colors ${FOCO_OSCURO}`,
  icono: `${BASE} h-11 w-11 border border-grafito/60 text-grafito hover:border-grafito ${FOCO_DOBLE}`,
  chip: "inline-flex items-center justify-center rounded-full font-medium transition-colors min-h-[44px] px-5 text-[15px] border border-grafito/60 text-grafito hover:border-grafito aria-pressed:bg-grafito aria-pressed:text-blanco aria-pressed:border-grafito " + FOCO_DOBLE,
  flotante: `${BASE} bg-grafito text-blanco shadow-lg shadow-grafito/20 hover:bg-quirofano ${FOCO_DOBLE}`,
};

const SIN_TAMANO: Variante[] = ["texto", "oscuro-texto", "icono", "chip", "flotante"];

export function boton({ variante = "primario", tamano = "md" }: { variante?: Variante; tamano?: Tamano } = {}) {
  const t = SIN_TAMANO.includes(variante) ? "" : TAMANO[tamano];
  return `${VARIANTE[variante]} ${t} ${DESHABILITADO}`.replace(/\s+/g, " ").trim();
}

type Comun = { variante?: Variante; tamano?: Tamano; className?: string; children?: ReactNode };
type ComoEnlace = Comun & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;
type ComoBoton = Comun & { href?: undefined; type: "button" | "submit" | "reset" } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "type" | "className"
  >;

const esExterno = (href: string) => /^(https?:|mailto:|tel:|\/\/)/.test(href);

export function Boton(props: ComoEnlace | ComoBoton) {
  const { variante, tamano, className = "", children, ...resto } = props;
  const clases = `${boton({ variante, tamano })} ${className}`.trim();
  if (typeof resto.href === "string") {
    const { href, ...a } = resto as Omit<ComoEnlace, keyof Comun>;
    if (esExterno(href) || a.download !== undefined || a.target) {
      const rel = a.rel ?? (a.target === "_blank" ? "noopener noreferrer" : undefined);
      return (
        <a href={href} className={clases} {...a} rel={rel}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={clases} {...a}>
        {children}
      </Link>
    );
  }
  return (
    <button className={clases} {...(resto as Omit<ComoBoton, keyof Comun>)}>
      {children}
    </button>
  );
}
