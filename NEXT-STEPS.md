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

## 🔜 Fase 1: núcleo (no depende del cliente; usa contenido provisional marcado)

Orden sugerido:
1. [ ] **Inicio completo** (PLAN §5.1): cuatro propiedades con datos, proyectos destacados, proceso "del taller a la obra", Contract frente a Custom, CTA de cierre.
2. [ ] **Plantilla de aplicación + `/aplicaciones/salud`**: es el sector con más argumento técnico. Luego Residencial, Corporativo/Retail, Hospitality/Educación.
3. [ ] **Proyectos**: modelo de datos, listado filtrable por aplicación y material, plantilla de caso de estudio. Arranca con Stuart e ITESO (fotos del sitio actual, si tienen resolución suficiente).
4. [ ] **Superficie sólida**: qué es, propiedades, comparación con piedra natural y cuarzo.
5. [ ] **Materiales**: Contract y Custom, marcas (Corian, HI-MACS, Krion, Gibraltar, Formica).
6. [ ] **Contacto / Agende asesoría**: formulario que pregunta "¿Ya trabaja con un distribuidor LYNX?" → ruta API → lead en Bitrix24 con distribuidor y zona, más correo de respaldo. Validación con Zod y Cloudflare Turnstile. Reutilizar `LADE/web/src/lib/bitrix-bot`.

## Fase 2: diferenciadores
- [ ] **Taller**: proceso en cinco pasos con video (requiere grabación en taller)
- [ ] **Distribuidores**: localizador por estado + "Sea distribuidor"
- [ ] **Recursos**: fichas técnicas, mantenimiento, garantía, FAQ
- [ ] **Nosotros** y explorador de color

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
