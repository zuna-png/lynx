# LYNX web: siguientes pasos

Última actualización: 2026-12-17

Referencias: `PLAN.md` (planeación completa) · `../files/contexto-LYNX.md` (marca) · `README.md` (dónde se cambia cada dato)

---

## Ronda textos v2 + imagen (en curso, 2026-12-14)

Plan: `PLAN-TEXTOS-V2.md`. Decidido por el usuario: trato de **usted** en todo el sitio; se conservan las secciones y páginas que el .docx no menciona; cifras del taller siguen como "Ejemplo"; slugs nuevos `salud-bienestar`, `hoteles-restaurantes`, `residencial`, `corporativo-comercial` (sin redirecciones); solicitudes de distribuidor asignadas a Dirección Comercial.

- [x] Textos del .docx en todo el sitio (convertidos a usted)
- [x] CTA "Cotizar mi proyecto" (`/cotizar`) que enruta al distribuidor; "canal protegido" fuera de textos para cliente final
- [x] Solicitud de distribuidor separada (`/cotizar/distribuidor`), marcada distinto en Bitrix (`SOURCE_DESCRIPTION` "Web: cliente final" / "Web: distribuidor" / "Web: alta de distribuidor")
- [x] Sistema de imagen: `public/medios/`, registro `src/data/medios.ts`, componentes `Imagen` y `VideoLoop` con marcador neutro
- [x] `VideoLoop` acepta `llenar`, `prioridad` y `sizes` (como `Imagen`) para el video del Hero (`MEDIOS.heroVideo`) (2026-12-17)
- [ ] Al cargar el video del Hero (L64): el velo del Hero (`div` absoluto después del medio) queda encima del botón de pausa de `VideoLoop`; resolver con `pointer-events-none` en el velo o `z-10` en el botón, y revisar que el botón no choque con los botones del Hero en móvil
- [ ] Miniaturas por pieza en las páginas de sector (cuando haya fotos)
- [ ] Recursos muestra "Archivo pendiente" en 12 descargas (convención de fase 2): **no lanzar** mientras se vea; se quita sola al subir los PDF a `public/descargas/`
- [ ] Hero: el .docx pide "Agendar asesoría – Ver proyectos – Contactar por WhatsApp" y la nota en rojo sugiere **agregar** "Cotizar mi proyecto". Hoy falta "Agendar asesoría" en el Hero; propuesta: Cotizar (primario) + Agendar + Ver proyectos + WhatsApp (pendiente del OK del usuario)
- [x] Hero a sangre, tarjetas de sector con foto, galería de proyectos, video del proceso, logotipos de marcas, macros del material, bandas oscuras

### Datos nuevos que hacen falta del cliente
- [x] Cifras del Taller (+20 años, 1,200 m², 15 instaladores, 48 horas): el usuario las dio por confirmadas con el docx (14-dic); `ejemplo: false` en `src/data/taller.ts`.
- [ ] ID de usuario en Bitrix de la Dirección Comercial → variable `B24_DIRECCION_COMERCIAL_ID` (también en Vercel)
- [ ] ID de usuario en Bitrix de cada distribuidor (`bitrixUserId` en `distribuidores.ts`); mientras falte, sus leads quedan con Dirección Comercial
- [ ] ¿Usan un campo propio o etiqueta en Bitrix para separar cliente / distribuidor? (hoy se distingue por título y `SOURCE_DESCRIPTION`)
- [ ] Planos del distribuidor: esta ronda se piden como **liga** (Drive, Dropbox, WeTransfer). Adjuntar archivo requiere almacenamiento aparte (Vercel Blob o similar) por el límite de 4.5 MB de Vercel; decidir si vale la pena
- [ ] Salud: el .docx lista "Cubiertas para muebles de consultorio" y "Cubiertas para consultorios"; ¿son la misma pieza? Propuesta: quitar "Cubiertas para consultorios" (duplica a la anterior) y avisar al cliente
- [ ] Términos de garantía en PDF (el Taller ya enlaza a ellos)

### Fotos y videos a pedir (cada espacio ya existe en el sitio con su proporción)
Opción inmediata: **recuperar las fotos del sitio actual lynxsurfaces.com** (Stuart, ITESO y las del carrusel) si tienen resolución suficiente (mínimo 2400 px de ancho para el Hero, 1600 px para el resto). Pedir permiso al cliente antes de usarlas.

| # | Dónde | Qué | Formato |
|---|---|---|---|
| 1 | Hero del inicio | Pieza curva monolítica en uso (recepción o cubierta con canto termoformado), con espacio limpio a la izquierda para el texto | Foto 21:9 horizontal ≥2400 px, o video 10–20 s sin audio, 1920 px, ≤4 MB, con póster |
| 2 | Tarjetas y cabecera de cada sector (4) | Salud: lavabo quirúrgico o central de enfermería. Hoteles: barra o lavabo público. Residencial: isla con tarja integrada. Corporativo: recepción con logotipo integrado | 4:3 y 16:9, ≥1600 px |
| 3 | Proyectos | 3 a 8 fotos por proyecto: plano general, detalle de unión, canto curvo, proceso en taller | 4:3 y 3:2, ≥1600 px |
| 4 | Del taller a la obra (inicio) y Taller | Timelapse de termoformado y pulido | Video 30–60 s sin audio, 16:9, con póster |
| 5 | Taller, 5 pasos | Una foto por paso: revisión de planos, corte CNC, termoformado sobre matriz, unión y pulido, instalación en obra | 4:3, ≥1600 px |
| 6 | Superficie sólida (macros) | Unión pulida sin junta, canto curvo termoformado, pieza retroiluminada | 1:1, macro, ≥1600 px |
| 7 | Materiales | Logotipos en vector (SVG) de las marcas que sí se trabajan hoy | SVG monocromo |
| 8 | Bandas oscuras | Detalle de taller o de material con luz baja, para fondo grafito | 21:9, ≥2400 px |

Los archivos van en `public/medios/` y se dan de alta en `src/data/medios.ts` (cambiar solo `src`).

---

## ✅ Fase 0: base (terminada)
- [x] Repo `zuna-png/lynx`, Next.js 15 + Tailwind, tokens LYNX
- [x] Nav, pie con canal protegido, WhatsApp flotante
- [x] Hero con corte técnico sin juntas
- [x] Páginas provisionales para todo el menú, 404, robots, sitemap, redirecciones 301
- [ ] **Conectar el repo en Vercel** para tener la URL de preview (requiere la cuenta del usuario)

---

## ✅ Fase 1: núcleo (terminada con datos de ejemplo, 2026-11-30)
- [x] **Inicio completo**: propiedades con datos, aplicaciones, proyectos destacados, proceso "del taller a la obra", Contract frente a Custom, marcas, CTA de cierre
- [x] **Aplicaciones**: índice y plantilla de sector (problema → beneficios → piezas tipo → proyectos → CTA) para las cuatro aplicaciones
- [x] **Proyectos**: listado filtrable por aplicación y caso de estudio (ficha, reto, solución, piezas, galería, relacionados)
- [x] **Superficie sólida**: razones, comparación con piedra natural y cuarzo, datos técnicos
- [x] **Materiales**: Contract (7 colores), Custom (muestra de variedad), marcas
- [x] **Agende asesoría**: formulario con "¿Ya trabaja con un distribuidor?" y enrutado (elegido → por zona → Dirección Comercial) → `/api/asesoria` → `crm.lead.add` en Bitrix24. Sin `B24_WEBHOOK_URL` solo registra en consola
- [x] Se prellena desde las páginas de aplicación (`/contacto?aplicacion=salud`)

**Contenido de ejemplo:** todo dato inventado lleva `ejemplo: true` y se ve en pantalla con la etiqueta **Ejemplo**. Las fotos faltantes aparecen como "Foto pendiente: …" y describen qué foto se necesita. **No lanzar mientras se vea alguna de las dos.** Los proyectos de ejemplo no entran al sitemap.

### Pendiente técnico de Fase 1
- [x] Cloudflare Turnstile en las 3 APIs de formularios (L20a, código listo; probado con claves de prueba de Cloudflare)
- [ ] Límite de envíos por IP en las APIs de formularios
- [ ] Correo de respaldo de cada solicitud (Resend), por si Bitrix falla
- [ ] Configurar `B24_WEBHOOK_URL` en Vercel (webhook con permiso CRM)

---

## 📋 Datos del cliente → dónde van

| # | Dato | Archivo | Hoy |
|---|---|---|---|
| 1 | Teléfono, WhatsApp, correo, dirección oficiales | `src/lib/contacto.ts` | Datos de 2015 + WhatsApp falso |
| 2 | Distribuidores: nombre, ciudad, estados que atiende, responsable en Bitrix | `src/data/distribuidores.ts` | 3 de ejemplo |
| 3 | Quién atiende las zonas sin distribuidor | `SIN_DISTRIBUIDOR` en `distribuidores.ts` | "Dirección Comercial LYNX" |
| 4 | Proyectos: título, cliente (¿se puede nombrar?), ciudad, año, sector, material y color, m², reto, solución, piezas, **fotos** | `src/data/proyectos.ts` + `public/proyectos/` | 6 de ejemplo (Stuart e ITESO con datos inventados) |
| 5 | Los 7 colores de la línea Contract | `CONTRACT` en `src/data/materiales.ts` | Nombres y colores inventados |
| 6 | Marcas vigentes (¿Gibraltar? ¿Ralph Wilson?) | `MARCAS` en `materiales.ts` | Las 5 del sitio de 2015 |
| 7 | Fichas técnicas por marca (validan absorción, densidad, temperatura) | `DATOS_TECNICOS` en `materiales.ts` | Valores típicos de la categoría |
| 8 | Fotos por aplicación (una por sector, en uso) | `src/app/aplicaciones/` | Huecos "Foto pendiente" |
| 9 | Confirmar el proceso de cinco pasos y "sin subcontratos" | `PROCESO` en `src/app/page.tsx` | Propuesta basada en el manual |
| 10 | Logotipo en vector | `src/components/Logo.tsx` | Texto provisional |
| 11 | Webhook de Bitrix24 con permiso CRM | variable `B24_WEBHOOK_URL` | Sin configurar |
| 12 | Texto vigente del aviso de privacidad (el de 2015 está a nombre de HUO Soluciones) | `/aviso-de-privacidad` | Provisional |
| 13 | Cifras: años, m² de taller, número de instaladores | `CIFRAS` en `src/data/taller.ts` | De ejemplo |
| 14 | Historia de la empresa | `src/app/nosotros/page.tsx` | Redactada con base en "20 años" del sitio de 2015 |
| 15 | PDF: fichas técnicas, guía de mantenimiento, póliza de garantía, detalles DWG | `public/descargas/` + `DESCARGAS` en `src/data/recursos.ts` | "Archivo pendiente" |
| 16 | Términos reales de garantía (años y cobertura) | `GARANTIA` en `recursos.ts` | 10 años de ejemplo |
| 17 | Catálogo de colores real por marca (nombre, tono, termoformable, foto) | `CATALOGO` en `src/data/materiales.ts` | 24 colores inventados |
| 18 | Video timelapse del taller (30–60 s) y fotos de cada paso del proceso | `src/app/taller/page.tsx` | Huecos "Video/Foto pendiente" |
| 19 | Datos públicos de cada distribuidor: teléfono, correo, dirección | `src/data/distribuidores.ts` | De ejemplo |

## ✅ Fase 2: diferenciadores (terminada con datos de ejemplo, 2026-11-30)
- [x] **Taller**: video del proceso (pendiente), cifras, cómo trabajamos en cinco pasos detallados, garantías del taller
- [x] **Distribuidores**: localizador por estado (muestra al distribuidor o a la Dirección Comercial), red completa, "Sea distribuidor" con beneficios del canal y formulario → `/api/distribuidor` → lead en Bitrix
- [x] **Recursos**: descargas (archivos pendientes), mantenimiento y limpieza, garantía, preguntas frecuentes con JSON-LD `FAQPage`
- [x] **Nosotros**: historia, cifras, los cinco pilares del manual
- [x] **Explorador de color** en Materiales: filtros por tono, marca y "solo termoformables", con ficha del color elegido
- [x] Bitrix centralizado en `src/lib/bitrix.ts` (lo usan los dos formularios)

## Fase 3: SEO, medición y lanzamiento
- [ ] Metadata por página, JSON-LD por proyecto, GA4 / Meta Pixel / Pinterest Tag con consentimiento
- [ ] Lighthouse ≥90 en móvil, QA en iPhone y Android reales
- [ ] Cambio de DNS en Cloudflare (**solo `@` y `www`**; no tocar `cotizador.` ni los MX de Rackspace)

## 🧹 Técnicos menores
- [x] Configurar ESLint: ESLint 9 con `eslint.config.mjs` (next/core-web-vitals y next/typescript), script `"lint": "eslint ."`; 0 errores. `next build` ahora corre el lint: un error de lint rompe el build (2026-12-17)
- [ ] Warning de lint en `postcss.config.mjs` (`import/no-anonymous-default-export`): inofensivo, corregir cuando se toque ese archivo
- [ ] `npm audit`: 2 vulnerabilidades en un `postcss` anidado dentro de `next`; solo se corrigen con Next 16. Revisar al planear la subida a Next 16 (también retira `next lint`, ya no usado)
- [ ] Añadir `apple-icon.png` (Safari e iOS lo piden y hoy da 404)
- [ ] Imagen Open Graph para compartir en redes
- [ ] Sustituir el logotipo provisional cuando llegue el vector

---

## ❓ Pendientes del cliente

**Bloqueantes** (enviar primero)
1. ¿Qué es `cotizador.lynxsurfaces.com` y quién lo usa?
2. Teléfono, WhatsApp, correo y dirección oficiales → `src/lib/contacto.ts`
3. Lista de distribuidores autorizados (nombre, zona, contacto) y si pueden aparecer públicamente
4. ¿Quién atiende un lead de una zona sin distribuidor?
5. Logotipo en vector, paleta y fuentes oficiales

**Contenido**
6. Fotos de proyectos en alta resolución con cliente, ciudad, año, material y m². ¿Se pueden nombrar los clientes?
7. Los 7 colores Contract vigentes
8. Marcas que realmente se trabajan hoy (¿Gibraltar? ¿Ralph Wilson?)
9. Fichas técnicas, certificaciones (antibacteriana, fuego) y garantía en PDF
10. Permiso para grabar en el taller
11. Años reales de trayectoria
12. ¿Existe un programa de certificación de instaladores?

**Estrategia**
13. ¿Muestras físicas para arquitectos? ¿Pasan por el distribuidor?
14. ¿La venta de láminas en el e-commerce del grupo entra en este proyecto?
15. ¿Se necesita versión en inglés?

## Auditoría total (2026-12-14), rama `auditoria-total`

Hecho: escala de espacios (`.seccion`, `.banda`, etc. en `globals.css`), marcadores más bajos y carruseles en móvil, SEO por página (canonical, OG, títulos ≤60, descripciones 120–160, noindex en ejemplos, BreadcrumbList/WebSite), seguridad de APIs (`src/app/api/_util.ts`: 400/403/413/415/422, saneo de líneas y BBCode, "Distribuidor NO verificado", 503 en producción sin webhook), encabezados de seguridad (CSP en Report-Only, HSTS sin includeSubDomains por `cotizador.` y Rackspace), aviso de privacidad en borrador con noindex, `[...slug]` y `paginas.ts` eliminados.

Pendientes:
- [ ] Aviso de privacidad definitivo: razón social, RFC, domicilio legal, responsable de datos, proveedor de CRM y revisión legal; luego quitar noindex y añadirlo al sitemap.
- [ ] Activar la CSP en modo bloqueo cuando no haya violaciones (añadir dominios si entra analítica, con consentimiento).
- [ ] Turnstile en producción: crear el widget en Cloudflare (dominios lynxsurfaces.com, www y el de Vercel de vista previa), poner `NEXT_PUBLIC_TURNSTILE_SITE_KEY` y `TURNSTILE_SECRET_KEY` en Vercel (Production y Preview) y volver a desplegar; sin el secreto, producción responde 503. Probar un envío real de cada formulario.
- [ ] Límite de envíos por IP antes de poner `B24_WEBHOOK_URL`.
- [ ] Mejoras menores de Turnstile: limpiar el token al reiniciar el widget, avisos de consola al desmontar tras un envío exitoso, y que FormularioDistribuidor muestre `json.error`.
- [ ] Decisiones del usuario: enlace de WhatsApp del Hero vs. flotante; 2ª pregunta destacada de la portada; cifras en Nosotros; Materiales/Recursos en el menú; ocultar Recursos sin descargas.
- [ ] OK del cliente para 5 recortes de sus textos (cierre de sectores, intro de Taller, intro de Distribuidores, beneficio de distribuidor, intro de Propiedades) y versión corta del párrafo del Hero para móvil.
- [ ] Verificación real de distribuidores en `/cotizar/distribuidor` (código o enlace firmado): decisión del usuario.
- [ ] Vercel: `VERCEL_ENV` debe existir en el build para que `robots.txt` salga con `Allow`.
