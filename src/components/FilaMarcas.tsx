import Image from "next/image";

export function FilaMarcas({
  marcas,
  tono = "claro",
  className = "",
}: {
  marcas: { nombre: string; logo?: string }[];
  tono?: "claro" | "oscuro";
  className?: string;
}) {
  const color = tono === "oscuro" ? "text-alba/70" : "text-grafito-suave";
  return (
    <ul aria-label="Marcas que trabajamos" className={`flex flex-wrap items-center gap-x-12 gap-y-6 ${className}`}>
      {marcas.map((m) => (
        <li key={m.nombre}>
          {m.logo ? (
            <Image
              src={m.logo}
              alt={m.nombre}
              width={112}
              height={28}
              className="h-7 w-auto grayscale opacity-70 hover:opacity-100 transition-opacity"
            />
          ) : (
            <span className={`font-display text-2xl font-medium tracking-[-0.01em] ${color}`}>{m.nombre}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
