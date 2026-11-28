import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="mx-auto max-w-sitio px-6 lg:px-10 pt-24">
      <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.025em]">
        Esta página no existe.
      </h1>
      <p className="mt-4 text-lg text-grafito-suave">
        Puede que la dirección haya cambiado con el sitio nuevo.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center min-h-[48px] px-6 rounded-full bg-quirofano text-blanco font-medium hover:bg-quirofano-oscuro"
      >
        Ir al inicio
      </Link>
    </section>
  );
}
