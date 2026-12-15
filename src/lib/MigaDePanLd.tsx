"use client";

import { usePathname } from "next/navigation";
import { migaDePan } from "@/lib/seo";

// JSON-LD BreadcrumbList según la ruta actual (el layout no conoce el pathname).
export default function MigaDePanLd() {
  const datos = migaDePan(usePathname());
  if (!datos) return null;
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }} />
  );
}
