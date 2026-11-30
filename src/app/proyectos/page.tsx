import type { Metadata } from "next";
import { Contenedor, CtaCierre } from "@/components/ui";
import FiltroProyectos from "@/components/FiltroProyectos";
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos de superficie sólida termoformada e instalada por LYNX: salud, residencial, corporativo, hospitality y educación.",
};

export default function Proyectos() {
  return (
    <>
      <Contenedor className="pt-16 sm:pt-24">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Proyectos
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Piezas termoformadas en nuestro taller e instaladas por nuestro equipo.
        </p>
        <div className="mt-12">
          <FiltroProyectos
            proyectos={PROYECTOS}
            opciones={APLICACIONES.map(({ slug, corto }) => ({ slug, corto }))}
          />
        </div>
      </Contenedor>

      <CtaCierre
        titulo="El siguiente proyecto puede ser el suyo"
        texto="Cuéntenos qué necesita y lo canalizamos con su distribuidor autorizado."
      />
    </>
  );
}
