// Logotipo provisional (texto). TODO: reemplazar por el vector oficial
// cuando lo entregue el cliente (PLAN.md §8, pregunta 5).
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 92 24" className={className} role="img" aria-label="LYNX">
      <text
        x="0"
        y="20"
        fill="currentColor"
        style={{ font: "600 24px var(--font-display), sans-serif", letterSpacing: "0.04em" }}
      >
        LYNX
      </text>
    </svg>
  );
}
