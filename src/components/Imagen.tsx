import Image from "next/image";
import type { Medio } from "@/data/medios";

export type Proporcion = "21/9" | "16/9" | "3/2" | "4/3" | "1/1" | "4/5";
export type Tono = "claro" | "oscuro";

const ASPECTO: Record<Proporcion, string> = {
  "21/9": "aspect-[21/9]",
  "16/9": "aspect-[16/9]",
  "3/2": "aspect-[3/2]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "4/5": "aspect-[4/5]",
};

export function clasesMarco(proporcion: Proporcion | undefined, llenar: boolean | undefined, redondeo: boolean, className: string) {
  return [
    llenar ? "absolute inset-0 overflow-hidden" : "relative overflow-hidden",
    proporcion && !llenar ? ASPECTO[proporcion] : "",
    redondeo ? "rounded-[1.25rem]" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Imagen({
  medio,
  proporcion,
  llenar,
  prioridad,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  tono = "claro",
  redondeo = true,
  className = "",
}: {
  medio: Medio;
  proporcion?: Proporcion;
  llenar?: boolean;
  prioridad?: boolean;
  sizes?: string;
  tono?: Tono;
  redondeo?: boolean;
  className?: string;
}) {
  const clases = clasesMarco(proporcion, llenar, redondeo, className);

  if (medio.src) {
    return (
      <div className={clases}>
        <Image src={medio.src} alt={medio.alt} fill sizes={sizes} priority={prioridad} className="object-cover" />
      </div>
    );
  }

  const oscuro = tono === "oscuro";
  return (
    <div
      role="img"
      aria-label={medio.alt}
      data-pendiente={medio.pendiente}
      className={oscuro ? `${clases} ring-1 ring-inset ring-blanco/10` : clases}
      style={{
        background: oscuro
          ? "linear-gradient(150deg, #2B3238 0%, #3A434A 60%, #2B3238 100%)"
          : "linear-gradient(150deg, #DCE3E6 0%, #F7F9FA 55%, #D6E6E7 100%)",
      }}
    >
      <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path
          d="M0 95 H70 C90 95 88 40 120 40 H200"
          fill="none"
          stroke={oscuro ? "#FFFFFF" : "#0E5C66"}
          strokeOpacity={oscuro ? 0.16 : 0.14}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
