# AGENTS.md — Plancha & Brasa (Landing Mobile-First)

## Identidad Visual y Estética (NO MODIFICAR)
- **Layout:** Mobile-First estricto (390px–430px de ancho efectivo, centrado en escritorio con fondo `#050504` y marco limpio).
- **Paleta:**
  - Fondo principal: `#0A0908` (negro carbón)
  - Superficies / Cards / Sheets: `#161412` (gris hierro) con bordes sutiles `rgba(255,255,255,0.08)`
  - Acento primario: `#F59E0B` (amarillo cheddar/brasa) y `#D97706` (ámbar tostado)
  - Texto secundario / crema: `#FEF3C7`
- **Tipografía:** Display condensada en mayúsculas para títulos y precios destacados; sans-serif limpia para UI y controles.

## Reglas Técnicas y de Arquitectura
1. **No romper `HeroCanvas.tsx`:** La secuencia de 72 frames WebP en `public/frames/` y su GSAP ScrollTrigger deben permanecer intactos.
2. **Imágenes con Fallback:** Todo ítem del menú y capa del constructor debe soportar rutas reales en `public/assets/...`, pero mantener un fallback visual limpio (usando `DishVisual.tsx` o capas estilizadas) si el archivo aún no existe en disco, para evitar imágenes rotas.
3. **Animaciones 2.5D con GSAP:** Usar `gsap.fromTo()` con `ease: "back.out(1.4)"` o `"bounce.out"` para la caída de ingredientes en el constructor. No instalar librerías 3D pesadas (Three.js).
4. **TypeScript estricto:** Mantener los tipos centralizados en `src/types/order.ts` y los datos en `src/data/menu.ts`.
5. **Micro-interacciones móviles:** Botones táctiles mínimo de 44px, tabs horizontales con scroll suave sin scrollbar visible, y feedback inmediato en el botón de precio (`+$X.XX` animado).