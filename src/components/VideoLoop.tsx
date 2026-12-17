"use client";

import { useEffect, useRef, useState } from "react";
import type { Medio } from "@/data/medios";
import { Boton } from "./Boton";
import { Imagen, clasesMarco, type Proporcion, type Tono } from "./Imagen";

export function VideoLoop({
  medio,
  proporcion,
  tono = "claro",
  redondeo = true,
  className = "",
  llenar = false,
  prioridad = false,
  sizes,
}: {
  medio: Medio;
  proporcion?: Proporcion;
  tono?: Tono;
  redondeo?: boolean;
  className?: string;
  llenar?: boolean;
  prioridad?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reproduciendo, setReproduciendo] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducir.matches) {
      v.pause();
      setReproduciendo(false);
      return;
    }
    v.play().then(() => setReproduciendo(true)).catch(() => setReproduciendo(false));
  }, [medio.src]);

  if (!medio.src) {
    const base = medio.poster ? { ...medio, src: medio.poster } : medio;
    return (
      <Imagen
        medio={base}
        proporcion={proporcion}
        tono={tono}
        redondeo={redondeo}
        className={className}
        llenar={llenar}
        prioridad={prioridad}
        {...(sizes ? { sizes } : {})}
      />
    );
  }

  function alternar() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setReproduciendo(true)).catch(() => {});
    } else {
      v.pause();
      setReproduciendo(false);
    }
  }

  return (
    <div className={clasesMarco(proporcion, llenar, redondeo, className)}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={prioridad ? "auto" : "metadata"}
        poster={medio.poster}
        aria-label={medio.alt}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={medio.src} />
      </video>
      <Boton
        type="button"
        variante="icono"
        onClick={alternar}
        aria-label={reproduciendo ? "Pausar video" : "Reproducir video"}
        className="absolute bottom-3 right-3 border-transparent bg-blanco/90 hover:border-transparent hover:bg-blanco"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          {reproduciendo ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </Boton>
    </div>
  );
}
