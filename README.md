# LYNX: sitio web

Sitio de **LYNX Superficies Sólidas**: un atelier de superficies sólidas acrílicas que termoforma e instala con equipo propio.

Promesa: *Diseño sin límites, superficies perfectas.*

- La planeación completa está en [`PLAN.md`](PLAN.md): tecnología, arquitectura, fases y preguntas abiertas.
- Stack previsto: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS y Vercel.
- El sitio actual, que se va a reemplazar, es https://www.lynxsurfaces.com.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción (no lo corras con dev abierto)
```

## Dónde se cambia cada dato

| Dato | Archivo |
|---|---|
| Teléfono, WhatsApp, correo, dirección, SLA de cotización | `src/lib/contacto.ts` (**único lugar**; hoy hay placeholders por confirmar) |
| Menú principal, CTA y columnas del pie | `src/lib/navegacion.ts` |
| Páginas aún sin diseño propio (título e intro) | `src/lib/paginas.ts` → las sirve `src/app/[...slug]/page.tsx` |
| Redirecciones 301 desde el sitio de 2015 | `next.config.mjs` |
| Colores y radios (tokens) | `tailwind.config.ts` |
| Metadata y JSON-LD | `src/app/layout.tsx` |

Cuando una sección se construye con su propia ruta (por ejemplo `src/app/proyectos/page.tsx`), esa ruta tiene prioridad sobre la página provisional. Después hay que borrar su entrada de `paginas.ts`.

## Sistema visual

- **Concepto "sin juntas":** el Hero muestra el corte de una cubierta en un solo trazo continuo (`CortePieza.tsx`). Es la única animación automática del sitio y respeta `prefers-reduced-motion`.
- **Color:** Alba `#F1F3F4`, Blanco `#FFFFFF`, Grafito `#1F2428`, Niebla `#C5CDD2`, Quirófano `#0E5C66` (único acento, reservado para acciones) y Bruma `#D6E6E7`.
- **Tipografía:** Mona Sans semiancha (wdth 112) en titulares y Hanken Grotesk en texto.
- **Radio de termoformado** (`rounded-cove`): solo en piezas grandes y en la unión con el pie de página.
