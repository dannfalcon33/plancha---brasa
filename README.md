# Plancha & Brasa — Hamburguesas Estilo Venezolano

Landing page interactiva **Mobile-First** diseñada para pedir órdenes de comida rápida en un puesto de comida callejera estilo venezolano: hamburguesas a la plancha (*La Full Equipo*, *Doble Plancha*, *Callejera Clásica*), pepitos de 30cm, tequeños artesanales, papas con cheddar/tocineta y bebidas bien frías.

<div align="center">
  <table>
    <tr>
      <td align="center" valign="top">
        <img src="./screenshot.png" alt="Hero cinemático de La Full Equipo en Plancha &amp; Brasa" width="320" />
        <br />
        <sub><strong>Hero cinemático</strong> — Anatomía interactiva de <em>La Full Equipo</em></sub>
      </td>
      <td align="center" valign="top">
        <img src="./screenshot-landing-page.png" alt="Vista completa de la landing page Plancha &amp; Brasa" width="320" />
        <br />
        <sub><strong>Recorrido completo</strong> — Hero, Menú, About y Footer</sub>
      </td>
    </tr>
  </table>
</div>

---

## ¿Para qué se usa?

Este proyecto sirve como **vitrina digital y sistema de pedidos rápido orientado al teléfono móvil** (390px–430px de ancho efectivo, centrado en escritorio con estética de estudio oscuro) para un puesto o carrito de comida callejera venezolana. Su propósito es:

- **Despertar el apetito desde el primer segundo** mostrando el producto estrella capa por capa mediante scroll interactivo.
- **Agilizar el armado de órdenes personalizadas** (salsas criollas incluidas, extras pagos, bebidas frías y un constructor 2.5D de hamburguesas) sin llamadas ni mensajes confusos.
- **Simular el ciclo completo de compra** (selección → carrito → modalidad Delivery/Pick-up → método de pago → seguimiento en cocina) como proyecto demostrable de portafolio.

---

## ¿Cómo funciona?

1. **Hero Cinemático por Scroll (`HeroCanvas.tsx`)**
   Al deslizar hacia abajo, una secuencia de **72 frames WebP** (`public/frames/`) controlada con **GSAP ScrollTrigger** desarma *La Full Equipo* capa por capa y revela etiquetas progresivas (pan brioche, huevo a la plancha, tocineta ahumada, papitas hilo, carne 180g con cheddar y base de aguacate/tomate/salsa de ajo).

2. **Menú Categorizado (`MenuSection.tsx` y `ProductSheet.tsx`)**
   Navegación por pestañas horizontales (`Hamburguesas`, `Pepitos`, `Pa' Picar`, `Bebidas`) con fotografías `.webp` y fallback visual automático (`DishVisual.tsx`). Al tocar cualquier plato se abre un bottom sheet para elegir salsas criollas incluidas, extras de la plancha o abrir directamente el constructor 2.5D en el caso de las hamburguesas.

3. **Constructor Interactivo 2.5D — "Arma tu Brasa" (`BurgerBuilder.tsx`)**
   Modal a pantalla completa (`100dvh`) dividido en escenario superior (45%), selector por tabs (40%) y barra de acción (15%):
   - Permite elegir **Pan** (Brioche, Orégano, Hoja de Lechuga), **Carne** (180g, Smash, Pollo Crispy), **Queso** (Cheddar, Queso de Mano, Queso Amarillo), **Toppings** (Tocineta, Huevo frito, Papitas hilo, Aguacate, Tomate) y hasta **2 Salsas** visibles en envases laterales (Ajo, Guasacaca, Tártara, Maíz, Picante).
   - Cada ingrediente cae sobre la bandeja de hierro con **GSAP** (`ease: "back.out(1.4)"`), sale hacia arriba al retirarlo y actualiza el precio con un micro-badge animado (`+$X.XX`).
   - Al confirmar, la tapa superior del pan cae sobre toda la pila (`ease: "bounce.out"`), pasa de *"Saliendo de la plancha..."* a *"¡Lista y caliente!"* y añade la creación al carrito.

4. **Carrito, Bebidas y Checkout Simulado (`CheckoutDrawer.tsx`)**
   Muestra el detalle de cada producto (incluyendo la receta armada en *Arma tu Brasa*), permite **sumar bebidas frías del menú** en un toque (*Papelón con Limón*, *Malta Bien Fría*), elegir entre **Delivery por zona** o **Pick-up ($0)** y seleccionar métodos de pago locales simulados (**Pago Móvil**, **Zelle** o **Efectivo USD**).

5. **Seguimiento de Orden en Vivo (`OrderTracking.tsx`)**
   Al confirmar, se genera la orden simulada `#PB-409` con barra de progreso animada y cambio de etapas interactivas: **Recibido → En la plancha → En camino / Listo para retirar**.

6. **Sección About y Protección de Medios (`AboutSection.tsx` y `assetProtection.ts`)**
   Antes del footer se presenta la historia y pilares de la hamburguesa callejera venezolana sobre tarjetas fotográficas, además de medidas cliente y cabeceras HTTP para disuadir la descarga casual de imágenes y frames del canvas.

---

## Stack Tecnológico

- **React 19** + **TypeScript** (modo estricto)
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP 3** + **ScrollTrigger** (animaciones por scroll y coreografía 2.5D sin librerías 3D pesadas)
- **Lucide React** (iconografía UI)

---

## Estructura del Proyecto

```text
plancha-&-brasa/
├── public/
│   ├── assets/
│   │   ├── builder/          # Capas .webp transparentes del constructor 2.5D
│   │   ├── images/           # Favicon (icon.webp) y fondos de la sección About
│   │   └── menu/             # Fotografías 4:3 .webp de cada producto del menú
│   └── frames/               # Secuencia de 72 frames .webp para HeroCanvas
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── BuilderLayerVisual.tsx
│   │   ├── BurgerBuilder.tsx
│   │   ├── CheckoutDrawer.tsx
│   │   ├── DishVisual.tsx
│   │   ├── HeroCanvas.tsx
│   │   ├── MenuSection.tsx
│   │   ├── OrderTracking.tsx
│   │   └── ProductSheet.tsx
│   ├── data/menu.ts          # Catálogo, precios, presets y rutas de assets
│   ├── types/order.ts        # Tipos TypeScript centralizados
│   ├── utils/assetProtection.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── ASSETS_PROMPTS.md         # Guía y checklist de prompts para assets
├── index.html
├── package.json
└── vite.config.ts
```

---

## Instalación y Ejecución Local

### Requisitos

- **Node.js 18+** y **npm**

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

### Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el servidor local de desarrollo en `http://localhost:5173` |
| `npm run build` | Genera el bundle optimizado de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run typecheck` | Ejecuta validación estricta de TypeScript (`tsc --noEmit`) |

---

> **Nota:** Este proyecto es una **demo de portafolio**. Los precios, horarios, zonas de delivery, datos de pago y seguimiento de órdenes son completamente simulados.
