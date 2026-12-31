# AGENTS.md — Renovación moderna de tactissimo.es

## Resumen

Landing estática del centro de belleza **Tactissimo** (Majadahonda): depilación láser alejandrita, facial y bienestar. Web en **HTML estático + CSS puro + JS vanilla**, sin build ni framework. El objetivo es **renovar la apariencia** a un estilo moderno y minimalista conservando la paleta de colores actual.

## Stack permitido (no añadir dependencias)

- HTML estático con las 15 páginas actuales (`index.html` y las demás en la raíz).
- Un único `css/style.css` (las páginas ya lo comparten).
- JS vanilla en `js/script.js`; animaciones preferiblemente solo CSS.
- **Prohibido**: React, Vite, Tailwind, librerías npm o plugins externos sin preguntar.

## Paleta de colores a conservar

Definida en `css/style.css` bajo `:root`, mantén estos tokens como único origen de color:

| Token | Valor | Uso |
| --- | --- | --- |
| `--paper` / `--paper-deep` | `#f7f5ef` / `#efede5` | Fondos |
| `--ink` | `#24352f` | Texto principal |
| `--green` / `--green-deep` | `#364d43` / `#273a32` | Verde institucional |
| `--sage` | `#d6ddd2` | Acentos suaves |
| `--rose` | `#d7a99a` (+ hover `#a76e5d`, focus `#b36852`) | Rosa/acento |

Tipografías existentes: `--serif` Playfair Display y `--sans` DM Sans (Google Fonts). Se pueden afinar pesos/escalas, no cambiar las familias sin confirmación.

## Diseño objetivo

- **Estilo**: moderno, minimalista, limpio; mucho espacio en blanco, tipografía grande y jerárquica, tarjetas suaves.
- **Animaciones sutiles**: fade/slide suave al hacer scroll (CSS + `IntersectionObserver` si es necesario), transiciones de hover cortas (150–250 ms). Nada de efectos estridentes ni parallax agresivo.
- **Respetar siempre** el bloque existente `@media (prefers-reduced-motion: reduce)` de `style.css`: toda animación nueva debe desactivarse ahí.

## Responsive (obligatorio en todas las páginas)

Probar en cuatro anchos como mínimo:

1. Móvil ≤ 480 px — menú hamburgable (`js/script.js`), navegación y CTA apiladas, imágenes a ancho completo con `aspect-ratio`.
2. Tablet ≤ 768/900 px — grillas de 2 columnas o colapsada.
3. Escritura ~1000–1500 px — layout completo tipo desktop actual.
4. Pantallas grandes ≥ 1500 px — sin desproporciones (ya existe `@media (min-width: 1500px)`).

Usa breakpoints existentes como base (`980`, `1000`, `900`, `760`, `480` en `style.css`) y mantén el orden cascada correcto. Verifica con DevTools o Playwright antes de dar por hecho un cambio responsive.

## Fotografías de alta calidad

- Hoy las imágenes vienen del dominio externo `https://www.tactissimo.es/media/...`; están fuera de control local. **Descargarlas a `images/` y enlazar locales** con rutas relativas (`images/nombre.jpg`).
- Si se necesitan fotos nuevas, usar fotografías profesionales libres de derechos con licencia escrita en el documento (p. ej. Unsplash Pexels) o material propio del centro; evitar imágenes con copyright.
- Reglas obligatorias para todas las `<img>`: `alt` descriptivo real, atributos `loading="lazy"` (excepto la primera plática visible), `width`/`height` o CSS que evite layout shift, y mantener el patrón `.image-fallback` existente si se usa.
- No cambiar el logo existente (`images/logo_tactissimo.png`).

## Funcionalidad que no debe romperse

Mantener intactos estos elementos durante cualquier refactor:

- Menú móvil accesible (hamburguesa con `aria-expanded`, cierre con Escape y clic exterior, en `js/script.js`).
- SEO: `<title>`, meta description, Open Graph, `rel="canonical"`, robots.txt y sitemap.xml actualizados si cambia la URL canónica.
- Schema.org JSON-LD (`BeautySalon` con datos reales de contacto/dirección) intacto o actualizado sin perder campos.
- Accesibilidad: skip-link, focus visible (outline rosa), contraste mínimo AA, jerarquía de encabezados correcta.
- CTA de WhatsApp/teléfono como acción principal en header y footer (tel `+34910114861`).

## Comandos útiles

```powershell
# Servir en local con navegador (puerto 4173):
python -m http.server 4173 --bind 127.0.0.1
# Validar HTML rápido y sin dependencias:
npx html-validate *.html    # solo si se instala previo aviso al usuario
```

No hay `npm install`, build ni tests en este proyecto; el check de calidad es visual y responsive mediante servidor local + DevTools/Playwright (capturas en 375 px, 768 px y 1280 px como mínimo).

## Antes de terminar cada cambio

1. Repasar `index.html` y al menos una página interior (p. ej. `depilacion-laser.html`) para confirmar que comparten estilo sin romper nada.
2. Comprobar enlaces rotos internos entre las 15 páginas (`href` deben seguir existiendo).
3. Verificar prefers-reduced-motion y foco visible.
4. Si se cambia la estructura de nombres de archivo, actualizar sitemap.xml y robots.txt en el mismo commit.

## Límites

- No hacer commits automáticos sin pedirlo.
- Nunca commitear secretos ni datos personales nuevos.
- Preguntar antes de cambiar dominios externos, instalar dependencias o sustituir las tipografías actuales.