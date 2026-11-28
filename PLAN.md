# LYNX: planeación del sitio web

Última actualización: 2026-11-28

Fuentes: *Estrategias de marca, versión final.pdf* (resumido en `../files/contexto-LYNX.md`), auditoría de https://www.lynxsurfaces.com, sitemap propuesto en la cotización (`../Cotizaciones/lynx_sitemap_propuesto.png`) y benchmarks del giro.

> **LYNX innova.** HUO inspira y LADE abastece. Si un texto podría ser de otra marca, está mal escrito.
> Promesa: *Diseño sin límites, superficies perfectas.*

---

## 1. Diagnóstico del sitio actual

| Problema | Detalle |
|---|---|
| Antigüedad | Copyright © 2015, aviso de privacidad de "Marzo 2015", bloque de Twitter y Google+ |
| Codificación | Acentos y eñes rotos (`�`) en todas las páginas |
| Slugs incoherentes | "Contacto" → `/cubiertas-lynx`, "Galería" → `/instalacion-de-superficies-solidas`, "Quiénes somos" → `/superficies-solidas` |
| Cero conversión | No hay formulario, botón de cotización ni WhatsApp. Los correos aparecen como texto plano |
| Datos inconsistentes | Tres correos (`sac@lynxsurfaces.com`, `hola@lynx.com`, `ghuerta@lade.mx`) y dos teléfonos. "Ralph Wilson" aparece en la página de marcas de Gibraltar |
| Galería pobre | Solo dos proyectos (Stuart, ITESO), sin texto, sin aplicación, sin material |
| Distribuidores | La página tiene una sola oficina. No hay localizador ni explicación del canal |
| Tecnología | HTML estático con plantilla (probablemente jQuery/Bootstrap), sin CMS, crédito a acima.mx |

**Qué conservar:** el contenido técnico (resina acrílica + óxido de aluminio, líneas **Contract**, con 7 colores en stock y entrega garantizada, y **Custom**, con más de 100 colores termoformables), las marcas (Corian, HI-MACS, Krion, Gibraltar, Formica), la lista de sectores y las fotos de proyectos si tienen la resolución suficiente.

**Infraestructura que no se debe romper** (zona DNS en Cloudflare):
- `cotizador.lynxsurfaces.com` → `18.214.80.100`: hay un cotizador en otro servidor. Hay que averiguar qué es y quién lo usa antes de tocar el DNS.
- Correo en Rackspace (`mx1/mx2.emailsrvr.com`, SPF y DKIM): solo se cambian los registros `A`/`CNAME` de `@` y `www`.

---

## 2. Benchmarks del giro: qué tomamos de cada uno

| Sitio | Qué hace bien | Qué adoptamos |
|---|---|---|
| **Corian** (corian.com) | Muestra la maleabilidad: uniones imperceptibles, retroiluminado, formas orgánicas. Buscador de color con filtros | Hero con piezas curvas y monolíticas. Explorador de colores con filtros por tono y por translucidez |
| **Krion** (krion.com) | Página de sector salud con datos de laboratorio: nula porosidad, comportamiento al fuego, antibacteriano. Ficha y certificado por color | Página **Salud** con datos y certificaciones (no adjetivos). Descargas por material |
| **HIMACS** (himacs.eu) | Loops de video y animación del termoformado. Folletos por sector (PDF Healthcare) | Sección **Taller** con video del proceso: calentar, curvar, unir, pulir |
| **Sterling Surfaces** (EE. UU.) | Portafolio por aplicación (salud, recepciones, food service, cocina/baño). Menú corto | Proyectos filtrables por **aplicación**, no una galería genérica |
| **Situ Fabrication** (situ.nyc) | Un fabricante que se vende por capacidad técnica (termoformado de geometría compleja) con casos de estudio | Casos de estudio con el reto, la solución, el material y las fotos del proceso |
| **Shield Casework / Evo** | Catálogo de piezas para salud (centrales de enfermeras, quirófano, lavabos, mesas de laboratorio) | Lista de **piezas tipo** dentro de cada aplicación, útil para el especificador |

Patrones comunes del giro que el sitio de LYNX no tiene hoy:
1. Navegación por **aplicación/sector** además de por producto.
2. **Recursos técnicos descargables**: fichas, guía de mantenimiento, garantía, detalles constructivos.
3. Conversión por **asesoría, muestra o especificación**, nunca por carrito ni precio.
4. Prueba de oficio: proceso de taller, instaladores certificados, garantía.
5. Fotografía grande, fondos limpios y poca tipografía decorativa.

---

## 3. Restricción de negocio: canal 100% protegido

El hallazgo de campo más grave es que la fábrica se ha saltado al distribuidor. El sitio tiene que reforzar la política y no contradecirla:

- **Sin precios públicos, carrito ni cotizador al cliente final.**
- El formulario pregunta *"¿Ya trabaja con un distribuidor LYNX?"*:
  - **Sí** → se elige el distribuidor y el lead se le asigna en Bitrix, con copia al distribuidor.
  - **No** → se asigna por zona al distribuidor autorizado; si no hay distribuidor en la zona, lo atiende la Dirección Comercial.
- Página **Distribuidores** con dos públicos: *encuentra un distribuidor* (localizador por estado) y *sé distribuidor* (beneficios: canal protegido, cotización en ≤48 h, instalación certificada).
- Mostrar el **SLA de cotización en ≤48 h** y la **certificación de instaladores** como garantías visibles.
- La venta de láminas para el canal profesional (e-commerce del grupo) queda **fuera de esta fase** hasta validarla con el cliente.

---

## 4. Tecnología

Se usa el mismo stack que LADE (`../LADE/web`) para compartir conocimiento, componentes y la integración con Bitrix.

| Capa | Elección | Por qué |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Igual que LADE. Páginas estáticas (SSG) para velocidad y SEO, con rutas API para formularios |
| Estilos | **Tailwind CSS** con tokens propios de LYNX | Sistema de diseño rápido. La paleta y la tipografía son distintas de LADE y HUO |
| Contenido | **Fase 1:** archivos TS/MDX en el repo (`src/data`, `content/proyectos/*.mdx`). **Fase 2 (opcional):** CMS headless (Sanity o Payload) si el cliente quiere subir proyectos solo | No se paga un CMS mientras el contenido lo carguemos nosotros. La estructura de datos se diseña desde ahora para migrar sin rehacer páginas |
| Imágenes | `next/image` (AVIF/WebP, tamaños responsivos) | La galería es el corazón del sitio: tiene que pesar poco |
| Video | MP4/WebM cortos, sin audio, con *poster* y carga diferida. Cloudflare Stream o Mux si pasan de 10 MB | Loops de termoformado sin afectar el LCP |
| Formularios | Ruta API → **Bitrix24** (lead con distribuidor y zona) + correo de respaldo (Resend). Validación con Zod y protección con Cloudflare Turnstile | Reutiliza la lógica de `LADE/web/src/lib/bitrix-bot` |
| WhatsApp | Botón flotante con mensaje prellenado por página. Después, el bot de respond.io/Bitrix que califica el proyecto (espacio, material, m², plazo) | El bot de LYNX no cotiza, solo califica y canaliza |
| Hosting | **Vercel** (previews por rama) | Igual que LADE |
| DNS/CDN | **Cloudflare** (ya está ahí) | Solo se cambian los registros de `@` y `www` |
| SEO | Metadata por página, `sitemap.xml`, `robots.txt`, JSON-LD (`Organization`, `LocalBusiness`, `Product`/`CreativeWork` por proyecto), **redirecciones 301** desde las URLs viejas | Conserva lo que ya esté indexado |
| Analítica | GA4 + Meta Pixel (+ Pinterest Tag) cargados con consentimiento. Eventos: `lead_asesoria`, `click_whatsapp`, `descarga_ficha`, `solicitud_muestra` | Paid media segmentado por marca |
| Idioma | Español (es-MX) con *usted*. La estructura queda lista para inglés si hay proyectos de hospitality o de exportación | El manual pide un tono corporativo-técnico |

**Redirecciones 301:**

| URL vieja | URL nueva |
|---|---|
| `/home` | `/` |
| `/superficies-solidas` | `/nosotros` |
| `/custom-contract` | `/materiales` |
| `/gibraltar-corian-himacs-formica-krion` | `/materiales#marcas` |
| `/distribuidores` | `/distribuidores` |
| `/instalacion-de-superficies-solidas` | `/proyectos` |
| `/cubiertas-lynx` | `/contacto` |
| `/aviso-de-privacidad` | `/aviso-de-privacidad` |

---

## 5. Arquitectura del sitio

**Menú principal** (cinco elementos más un CTA fijo):
`Superficie sólida` · `Aplicaciones` · `Proyectos` · `Taller` · `Distribuidores` · **[Agende asesoría]**

```
/                               Inicio
├── /superficie-solida          Qué es y sus propiedades
├── /materiales                 Contract · Custom · Marcas · Explorador de color
│   └── /materiales/[color]     Ficha de color (fase 2)
├── /aplicaciones               Índice de sectores
│   ├── /aplicaciones/salud                 Hospitales, clínicas, laboratorios
│   ├── /aplicaciones/residencial           Cocinas y baños premium
│   ├── /aplicaciones/corporativo-retail    Recepciones, mostradores, alto tráfico
│   └── /aplicaciones/hospitality-educacion Hoteles, restaurantes, universidades
├── /proyectos                  Portafolio filtrable por aplicación y material
│   └── /proyectos/[slug]       Caso de estudio
├── /taller                     Termoformado, instalación certificada, garantía
├── /recursos                   Fichas, mantenimiento, garantía, FAQ
├── /distribuidores             Localizador + "Sea distribuidor"
├── /nosotros                   Trayectoria, taller, equipo
├── /contacto                   Formulario de asesoría (se enruta al distribuidor)
└── /aviso-de-privacidad
```

El sitemap de la cotización (Quiénes somos / Materiales / Proyectos / Contacto) sigue siendo el esqueleto. Se suman **Aplicaciones** y **Taller** porque son los dos argumentos que diferencian a LYNX (sanidad y oficio), y **Distribuidores**, por la política de canal.

### 5.1 Inicio: secciones en orden

1. **Hero:** video o foto de una pieza curva y monolítica. Titular corto (por ejemplo, *"Diseño sin límites. Superficies perfectas."*). CTA primario: **Agende asesoría en superficies sólidas**. CTA secundario: **Explore el diseño sin límites** (lleva a Proyectos).
2. **Cuatro propiedades** (las del carrusel actual, pero con datos): 100% higiénica y no porosa · Termoformable 3D · Reparable en sitio · Juntas invisibles.
3. **Aplicaciones:** cuatro tarjetas grandes (Salud, Residencial, Corporativo/Retail, Hospitality/Educación).
4. **Proyectos destacados:** 3 a 6 casos.
5. **Del taller a la obra:** proceso en cinco pasos (diseño → corte → termoformado → unión y pulido → instalación certificada) con un loop de video.
6. **Materiales y marcas:** Contract (7 colores en stock) frente a Custom (más de 100 colores), con logotipos de Corian, HI-MACS, Krion, Gibraltar y Formica.
7. **Garantías:** cotización en ≤48 h · instaladores certificados · canal protegido.
8. **CTA de cierre:** formulario corto o WhatsApp.

### 5.2 Plantilla de aplicación (por ejemplo, `/aplicaciones/salud`)
Problema del sector → por qué superficie sólida (datos técnicos: porosidad, resistencia química, limpieza) → piezas tipo (central de enfermeras, quirófano, lavabo integrado, mesa de laboratorio, zoclo sanitario curvo) → proyectos del sector → descargas → CTA.

### 5.3 Plantilla de caso de estudio
Ficha (cliente, ciudad, año, aplicación, material, color, m²) → reto → solución → galería (incluye fotos de taller y de proceso) → proyectos relacionados → CTA.

### 5.4 Modelo de datos inicial
- `Proyecto { slug, titulo, cliente?, ciudad, anio, aplicacion[], materiales[], colores[], m2?, reto, solucion, imagenes[], destacado }`
- `Material { marca, linea: "contract" | "custom", nombre, codigo, tono, translucido, termoformable, enStock, ficha? }`
- `Distribuidor { nombre, estado[], ciudad, telefono, whatsapp, email, bitrixId }`
- `Aplicacion { slug, titulo, intro, beneficios[], piezas[], datos[] }`

---

## 6. Dirección visual (por validar con el manual)

- **Personalidad:** atelier tecnológico. Minimalismo pulcro y futurista, con oficio artesanal.
- **Paleta:** blancos minerales y grises fríos (el material es el protagonista) más un acento frío y técnico. **No** debe confundirse con LADE (rojo y hueso) ni con HUO.
- **Tipografía:** una sans geométrica o grotesca de buen rendimiento para titulares y una sans legible para el cuerpo. Las especificaciones técnicas van en tipografía tabular.
- **Imagen:** fotos grandes de bordes curvos y uniones sin junta, macros de la textura, timelapse de taller. Nada de *stock* genérico.
- **Movimiento:** discreto. Revelados al hacer scroll y loops de video, respetando `prefers-reduced-motion`.
- **Accesibilidad:** contraste AA, foco visible, textos alternativos descriptivos en toda la galería.

Faltan del cliente: el logotipo en vector, la paleta oficial y las fuentes, si existen.

---

## 7. Fases y entregables

| Fase | Contenido | Resultado |
|---|---|---|
| **0. Base** (esta semana) | Repo, scaffold de Next.js, tokens de diseño, layout (menú, pie, WhatsApp), despliegue preview en Vercel | URL de preview |
| **1. Núcleo** | Inicio, Superficie sólida, Materiales, Aplicaciones (4), Proyectos y caso de estudio, Contacto con enrutado a Bitrix | Sitio navegable con contenido provisional marcado |
| **2. Diferenciadores** | Taller (video), Distribuidores (localizador), Recursos (descargas), Nosotros, explorador de color | Sitio completo |
| **3. SEO y medición** | Metadata, JSON-LD, sitemap, 301, GA4/Pixel con consentimiento, Lighthouse ≥90 en móvil | Listo para lanzamiento |
| **4. Lanzamiento** | QA en dispositivos reales, cambio de DNS en Cloudflare (solo `@` y `www`), monitoreo de 404 | lynxsurfaces.com en vivo |
| **5. Después** | CMS headless si hace falta, bot de WhatsApp, fichas por color, inglés | — |

Criterios de aceptación: LCP < 2.5 s en 4G, CLS < 0.1, ningún precio público, todo lead llega a Bitrix con distribuidor asignado y todas las URLs viejas redirigen.

---

## 8. Preguntas para el cliente

**Bloqueantes**
1. ¿Qué es `cotizador.lynxsurfaces.com` y quién lo usa? ¿Se mantiene, se integra o se da de baja?
2. Contacto oficial: teléfono, WhatsApp, correo y dirección (hoy hay tres correos distintos y dos teléfonos).
3. Lista de distribuidores autorizados: nombre, zona y contacto. ¿Pueden aparecer públicamente?
4. ¿Qué pasa con un lead de una zona sin distribuidor? ¿Quién lo atiende?
5. Logotipo en vector, paleta y fuentes oficiales.

**Contenido**
6. Proyectos con fotos en alta resolución, con cliente, ciudad, año, material y m². ¿Se pueden nombrar los clientes (Stuart, ITESO u otros)?
7. ¿Los 7 colores Contract siguen vigentes? ¿Cuáles son?
8. ¿Qué marcas se trabajan hoy de verdad? (¿Gibraltar sigue? ¿Ralph Wilson?)
9. Fichas técnicas, certificaciones (antibacteriana, fuego) y garantía en PDF.
10. ¿Se puede grabar video en el taller (termoformado, pulido, instalación)?
11. Años reales de trayectoria (el sitio dice "20 años" desde 2015).
12. ¿Existe ya un programa de certificación de instaladores que se pueda comunicar?

**Estrategia**
13. ¿Se ofrecen muestras físicas a arquitectos? ¿Pasan también por el distribuidor?
14. ¿La venta de láminas en el e-commerce del grupo entra en este proyecto?
15. ¿Se necesita versión en inglés?

---

## 9. Benchmarks consultados

- https://www.corian.com · https://www.krion.com/uk/sectors/healthcare · https://himacs.eu (folleto Healthcare ES)
- Sterling Surfaces (EE. UU.), portafolio por aplicación
- https://situ.nyc/fabrication/services
- https://www.woodworkingnetwork.com/magazine/shield-casework-gets-solid-start-healthcare-furnishings
- https://sites.google.com/view/evo-solid-surfaces/hospitals
- https://www.wilsonart.com/solidsurface/
