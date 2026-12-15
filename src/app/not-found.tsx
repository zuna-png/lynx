import { Boton } from "@/components/Boton";

export default function NoEncontrada() {
  return (
    <section className="mx-auto max-w-sitio px-6 lg:px-10 pt-24">
      <h1 className="text-[clamp(2rem,5vw,4rem)] font-semibold tracking-[-0.025em]">
        Esta página no existe.
      </h1>
      <p className="mt-4 text-lg text-grafito-suave">
        Puede que la dirección haya cambiado con el sitio nuevo.
      </p>
      <Boton href="/" className="mt-8">
        Ir al inicio
      </Boton>
    </section>
  );
}
