# LYNX web: siguientes pasos

Última actualización: 2026-11-30

Referencias: `PLAN.md` (planeación completa) · `../files/contexto-LYNX.md` (marca) · `README.md` (dónde se cambia cada dato)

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
- [ ] Cloudflare Turnstile y límite de envíos por IP en `/api/asesoria` (hoy solo hay honeypot)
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
| 13 | Cifras: años, m² de taller, número de instaladores | `CIFRAS` en `src/data/taller.ts` | De ejemplo |
| 14 | Historia de la empresa | `src/app/nosotros/page.tsx` | Redactada con base en "20 años" del sitio de 2015 |
| 15 | PDF: fichas técnicas, guía de mantenimiento, póliza de garantía, detalles DWG | `public/descargas/` + `DESCARGAS` en `src/data/recursos.ts` | "Archivo pendiente" |
| 16 | Términos reales de garantía (años y cobertura) | `GARANTIA` en `recursos.ts` | 10 años de ejemplo |
| 17 | Catálogo de colores real por marca (nombre, tono, termoformable, foto) | `CATALOGO` en `src/data/materiales.ts` | 24 colores inventados |
| 18 | Video timelapse del taller (30–60 s) y fotos de cada paso del proceso | `src/app/taller/page.tsx` | Huecos "Video/Foto pendiente" |
| 19 | Datos públicos de cada distribuidor: teléfono, correo, dirección | `src/data/distribuidores.ts` | De ejemplo |
| 12 | Texto vigente del aviso de privacidad (el de 2015 está a nombre de HUO Soluciones) | `/aviso-de-privacidad` | Provisional |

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
