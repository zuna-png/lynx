# LYNX: plan de cambios v2 (textos del cliente + imagen original)

Fecha: 2026-12-14
Fuentes: `WEB-LYNX.docx` (textos nuevos del cliente, con una observación en rojo), `../files/contexto-LYNX.md` (manual de marca resumido), `PLAN.md` §5.1 y §6 (cómo se planeó que se viera el sitio).

---

## 0. La observación del cliente (en rojo en el .docx)

> "No me queda claro el llamado 'canal protegido'. Sugiero dejar un botón 'Cotizar mi proyecto' y entonces dirigir al cliente con un distribuidor. Es necesario diferenciar las cotizaciones que solicita una persona X de las que solicita un distribuidor."

Qué significa para el sitio:

1. **"Canal protegido" sale del lenguaje para clientes.** Se quita del Hero y de los textos de cliente final. Solo queda en la sección "Quiero ser distribuidor", donde el .docx sí lo usa y le habla al distribuidor.
2. **Nuevo CTA "Cotizar mi proyecto"** (en Hero, menú y cierres), con el mismo enrutado de hoy: el cliente nunca recibe precio de LYNX, se le asigna un distribuidor. La regla del manual (sin precios ni cotización directa) se cumple igual; solo cambia la palabra.
3. **Dos tipos de solicitud distintas desde el primer paso:**

| | Cliente / arquitecto (persona X) | Distribuidor LYNX |
|---|---|---|
| Entrada | Botón "Cotizar mi proyecto" → `/cotizar` | Enlace "Soy distribuidor: solicitar cotización" → `/cotizar/distribuidor` (también desde `/distribuidores`) |
| Campos | Los de hoy: perfil, estado, sector, etapa, m², ¿ya trabaja con un distribuidor? | Distribuidor (lista), ejecutivo, nombre del proyecto y cliente final, ciudad, sector, m², fecha requerida, planos (archivo o liga) |
| A dónde va | Se asigna al distribuidor elegido o al de su estado (o a Dirección Comercial si no hay) | Directo a ingeniería/comercial de LYNX, sin reasignar |
| En Bitrix | Lead con `SOURCE_DESCRIPTION = "Web: cliente final"`, responsable = distribuidor | Lead con `SOURCE_DESCRIPTION = "Web: distribuidor"`, responsable = Dirección Comercial, distinto embudo o etiqueta |
| Promesa | "Su distribuidor le entrega cotización en 48 horas" | "Cotización técnica en 48 horas" |

"Agendar asesoría" se queda como CTA de revisión técnica (planos, viabilidad) y comparte formulario con "Cotizar mi proyecto", con un campo "¿Qué necesita?: asesoría técnica / cotización".

---

## 1. Cambios de texto por página

El .docx reemplaza los textos actuales tal cual; abajo, qué cambia en cada archivo.

### Inicio (`src/components/Hero.tsx`, `src/app/page.tsx`)
- **H1:** "Superficies perfectas + Diseño sin límites" (se pone como "Superficies perfectas. Diseño sin límites." por la regla de no usar símbolos en titulares; confirmar).
- **Entrada:** el párrafo nuevo ("LYNX es la superficie sólida acrílica transformada e instalada por nuestro propio equipo…", con los 150+ diseños y la lista de sectores).
- **CTAs:** Cotizar mi proyecto (primario) · Ver proyectos · Contactar por WhatsApp. "Agendar asesoría" pasa al menú y a las secciones.
- **Garantías del Hero:** de 3 a 2: "Cotización en 48 horas, a través del distribuidor autorizado" y "Equipo de instalación propio, garantía y control de la instalación en obra". Se elimina "Canal protegido".
- **Nuevo bloque "¿Qué es la superficie sólida?"** con el texto del .docx (mezcla homogénea, carpintería, calor, 99% reparable) y la pregunta destacada "¿Es el material adecuado para mi proyecto?" + Agendar asesoría.
- **Propiedades:** título "Un material que actúa como una sola pieza", intro nueva y las 4 tarjetas con los textos nuevos (la cuarta pasa a "Terminado y reparación en sitio"). Botón "Conocer la superficie sólida".
- **Aplicaciones:** título "Aplicaciones ideales para una superficie sin juntas", con la descripción de cada sector, y la pregunta "Mi proyecto no encaja en ningún sector, ¿qué puedo hacer?" + Agendar asesoría.
- Secciones que el .docx no menciona (Proyectos destacados, Del taller a la obra, Materiales y marcas, cierre): ver pregunta 2.

### Sectores (`src/data/aplicaciones.ts`, `src/lib/navegacion.ts`, filtros de proyectos)
Cambian nombres y agrupación de sectores:

| Hoy | Nuevo (slug propuesto) |
|---|---|
| Salud | Salud y Bienestar (`salud-bienestar`) |
| Hospitality y educación | Hoteles, Restaurantes y Cafeterías (`hoteles-restaurantes`) |
| Residencial | Residencial (`residencial`) |
| Corporativo y retail | Corporativo y Comercial (`corporativo-comercial`); educación pasa aquí |

Orden nuevo: Salud, Hoteles y restaurantes, Residencial, Corporativo. El sitio no está publicado, así que no hacen falta redirecciones; se actualizan menú, pie, filtros, datos de proyectos y `sitemap.ts`.

En cada página de sector se reemplazan: titular, subtítulo, problema, los 4 "Por qué superficie sólida", "Piezas que fabricamos" (con su frase nueva; pasan de 6 a 8 a 10 piezas) y el cierre "En conjunto con el distribuidor revisamos los planos de tu proyecto para la entrega de cotización en 48 horas" + Agendar asesoría.

### Proyectos (`src/app/proyectos/page.tsx`)
- Subtítulo: "Elementos fabricados en nuestro taller e instalados por nuestro equipo".
- Cierre: "¡El próximo proyecto puede ser el mío!" + "Cuéntanos qué tienes en mente y te asesoramos en cada etapa."

### Taller (`src/app/taller/page.tsx`, `src/data/taller.ts`)
- Titular: "Del plano a la instalación, un proceso ejecutado íntegramente por nuestro equipo" + párrafo de atelier.
- Cifras: "1,200 m² de taller de postformado" y "48 horas, tiempo máximo para entrega de cotización". Siguen con etiqueta "Ejemplo" hasta que el cliente confirme que son reales (el .docx las repite igual que nuestros ejemplos).
- "Así trabajamos": los 5 pasos con los textos nuevos (el paso 3 ahora explica termoformado y postformado).
- "Garantizamos": 3 garantías con texto nuevo ("se corrige o rehace").
- Enlaces nuevos: "Términos de garantía" (a Recursos, PDF pendiente) y "Proyectos finalizados".
- Pregunta destacada: "¿La pieza que tengo en mente se puede hacer?" + Agendar asesoría.

### Distribuidores (`src/app/distribuidores/page.tsx`)
- "Encontrar un distribuidor": texto nuevo (ellos cotizan, facturan y dan seguimiento; LYNX fabrica e instala). Buscador y listado se quedan.
- "Quiero ser distribuidor LYNX": texto nuevo y 4 beneficios (se agrega "Fechas de entrega definidas: 2 días hábiles y un único ejecutivo").
- Nuevo acceso "Soy distribuidor: solicitar cotización" (ver §0).

### Términos generales
- "Más de 150 diseños" reemplaza "más de 100 colores" en Materiales y en el resumen de la línea Custom.
- "Agende asesoría" pasa a "Agendar asesoría" en todo el sitio (como en el .docx).
- Postformado aparece junto a termoformado en taller y en el glosario de Superficie sólida.

---

## 2. Cambios para recuperar la imagen planeada originalmente

Lo planeado (`PLAN.md` §5.1 y §6, benchmarks del contexto: Corian, Krion, HIMACS) era un sitio de **fotografía grande de piezas curvas y monolíticas, loops de video del taller y galerías**. Lo construido es casi solo tipografía y líneas: el Hero usa el dibujo `CortePieza`, los sectores son una lista de texto, no hay carpeta `public/` ni una sola imagen y los proyectos muestran "Foto pendiente". Para acercarlo:

| # | Sección | Hoy | Como se planeó | Cambio |
|---|---|---|---|---|
| 1 | Hero | Texto + dibujo de línea en caja blanca | Foto o video a sangre de una pieza curva monolítica | Hero con imagen/video a pantalla ancha (`next/image` con prioridad, o MP4 sin audio con poster), texto encima con velo. `CortePieza` pasa a apoyo en "¿Qué es la superficie sólida?" |
| 2 | Aplicaciones | Lista de texto con flecha | 4 tarjetas grandes con foto | Tarjetas 2×2 con foto del sector, nombre y descripción del .docx |
| 3 | Páginas de sector | Titular + texto | Foto principal del sector, piezas tipo con imagen | Imagen de cabecera y miniatura por pieza (cuando haya fotos) |
| 4 | Proyectos | Tarjetas con "Foto pendiente" | Galería de piezas monolíticas, filtrable | Rejilla tipo galería con fotos reales y foto grande en el caso de estudio |
| 5 | Del taller a la obra | Lista numerada | Proceso con loop de video (HIMACS) | Video corto en bucle junto a los 5 pasos, respetando `prefers-reduced-motion` |
| 6 | Materiales | Nombres de marcas en texto | Logotipos de Corian, HI-MACS, Krion, Gibraltar, Formica | Fila de logotipos en gris (si el cliente confirma qué marcas sigue usando) |
| 7 | Detalle del material | No existe | Macros de textura y uniones sin junta | Franja de macros (unión pulida, canto curvo, retroiluminado) en Superficie sólida |
| 8 | Ritmo general | Fondos claros uniformes | Minimalismo con contraste | Alternar una o dos bandas oscuras (grafito) con foto para cortar la monotonía |

Paleta, fuentes y radio `cove` se quedan; el cambio es de imagen, no de identidad.

**Mientras llegan las fotos del cliente:**
1. Recuperar las fotos que ya están en lynxsurfaces.com (Stuart, ITESO y las del carrusel) si tienen resolución suficiente.
2. Construir todos los espacios de imagen con proporción fija y un marcador neutro elegante (no el texto "Foto pendiente" en grande), para que el diseño se vea completo y solo se cambie el archivo.
3. Lista de fotos y videos a pedir (planos generales y macros por sector, taller, termoformado y pulido).

---

## 3. Orden de trabajo

1. Textos: datos (`aplicaciones.ts`, `taller.ts`, `materiales.ts`), slugs nuevos, menú y pie.
2. Inicio: Hero nuevo, bloque "¿Qué es?", propiedades y aplicaciones.
3. Páginas de sector, Proyectos, Taller, Distribuidores.
4. Flujo "Cotizar mi proyecto" con las dos rutas (cliente y distribuidor) y su registro en Bitrix.
5. Sistema de imagen: `public/`, componente de imagen con marcador, Hero a sangre, tarjetas con foto, galería, video del proceso.
6. Revisión: `npm run build`, recorrido en móvil y escritorio, que no quede ningún precio ni "canal protegido" en textos para cliente.
7. Actualizar `NEXT-STEPS.md` con las preguntas nuevas y la lista de fotos. Un commit por paso.

---

## 4. Preguntas antes de empezar

1. ~~¿"Tú" o "usted"?~~ **Decidido: usted.** Los textos del .docx se convierten de tú a usted al pasarlos al sitio.
2. ~~Secciones del Inicio que el .docx no menciona.~~ **Decidido: se conservan**, ajustadas al tono.
3. ~~Páginas que el .docx no incluye.~~ **Decidido: se conservan** y se ajustan términos (150 diseños, postformado, CTAs).
4. ~~Solicitud del distribuidor.~~ **Decidido: Dirección Comercial.** Planos como liga en esta ronda (falta el ID de usuario en Bitrix).
5. Cifras del Taller: **siguen como "Ejemplo"** hasta que el cliente las confirme.
6. Fotos: esta ronda **sin descargas**; espacios con marcador neutro. Recuperar las del sitio actual queda en NEXT-STEPS.
