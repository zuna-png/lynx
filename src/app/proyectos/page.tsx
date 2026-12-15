import type { Metadata } from "next";
import { Contenedor, CtaCierre } from "@/components/ui";
import FiltroProyectos from "@/components/FiltroProyectos";
import { APLICACIONES } from "@/data/aplicaciones";
import { PROYECTOS } from "@/data/proyectos";

export const metadata: Metadata = {
  alternates: { canonical: "/proyectos" },
  title: "Proyectos",
  description: "Proyectos de superficie sólida fabricados en nuestro taller e instalados por nuestro equipo: salud, hoteles, restaurantes, residencial y corporativo.",
};

export default function Proyectos() {
  return (
    <>
      <Contenedor className="inicio-pagina">
        <h1 className="max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.025em]">
          Proyectos
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg sm:text-xl text-grafito-suave">
          Elementos fabricados en nuestro taller e instalados por nuestro equipo.
        </p>
        <div className="tras-titulo">
          <FiltroProyectos
            proyectos={PROYECTOS}
            opciones={APLICACIONES.map(({ slug, corto }) => ({ slug, corto }))}
          />
        </div>
      </Contenedor>

      <CtaCierre
        titulo="¡El próximo proyecto puede ser el mío!"
        texto="Cuéntenos qué tiene en mente y lo asesoramos en cada etapa."
      />
    </>
  );
}
