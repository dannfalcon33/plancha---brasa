# ASSETS_PROMPTS.md — Guía de Producción Visual (Nano Banana 3)

Checklist maestro y catálogo de prompts de producción para **Plancha & Brasa**. Todas las rutas coinciden 1:1 con `src/data/menu.ts`, `src/components/MenuSection.tsx` y `src/components/BurgerBuilder.tsx`.

---

## Reglas de Consistencia para Nano Banana 3

Aplica estas directrices en **todas** las generaciones para mantener una fotografía de estudio coherente en toda la aplicación:

- **Ángulo de cámara:** Vista 3/4 ligeramente elevada (**15°–20°** por encima de la línea horizontal). Nunca cenital (top-down) ni perfil completamente plano.
- **Óptica:** Lente **50mm** profesional (`f/4` para capas del constructor con bordes nítidos; `f/2.8` para fotos de menú con bokeh sutil en el fondo).
- **Iluminación:** Luz cálida direccional de cocina/plancha desde **arriba a la izquierda** (key light ~3800K ámbar dorado) + luz de recorte (rim light) cálida sutil en el borde derecho para separar el sujeto del fondo oscuro `#0A0908`.
- **Fondo para capas 2.5D (constructor):** Generar sobre fondo **verde chroma uniforme `#00FF00`** (preferido para ingredientes oscuros como carne, bandeja o malta) o **negro puro uniforme `#000000`** (útil para ingredientes verdes como aguacate, lechuga o guasacaca), para facilitar la remoción de fondo a **PNG transparente** sin halos de color.
- **Sombras:** **Sin sombras largas proyectadas en el suelo** (`no cast shadows on floor`, `floating isolated object`) en todas las capas del constructor. La sombra de contacto la renderiza la interfaz en CSS.
- **Estética culinaria:** Street food venezolana gourmet a la plancha — brillo natural de grasa/mantequilla, marcas reales de plancha de hierro, texturas crocantes, colores saturados pero realistas (dorado cheddar `#F59E0B`, ámbar `#D97706`, crema ajo `#FEF3C7`).

> **Nota técnica sobre el recorte (Padding y Lienzo 800×600px):**
> Todas las capas del constructor en `public/assets/builder/**` deben exportarse en **PNG-24 con canal alfa transparente**, centradas horizontal y verticalmente dentro de un lienzo fijo de **`800 × 600 px`**, dejando un margen (padding) seguro de aproximadamente **12–15%** alrededor del ingrediente (ancho visual efectivo de la hamburguesa ~520–580 px). Esto garantiza que al apilar capas absolutas en CSS con `translateY` progresivo y animaciones GSAP (`y: -120 -> finalY`), cada pan, carne, queso y topping encaje exactamente sobre el eje central sin desplazamientos ni recortes.

---

## Tabla Maestra de Assets

### 1. Fotos del Menú (`public/assets/menu/`)

| Estado | Ruta exacta del archivo | Producto | Tipo | Dimensiones sugeridas |
| :---: | :--- | :--- | :--- | :--- |
| `[x]` | `public/assets/menu/full-equipo.webp` | La Full Equipo | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/doble-plancha.webp` | Doble Plancha | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/callejera-clasica.webp` | Callejera Clásica | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/pepito-mixto.webp` | Pepito Mixto 30cm | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/pepito-lomito.webp` | Pepito de Lomito 30cm | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/tequenos-x6.webp` | Tequeños Artesanales x6 | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/papas-brasa.webp` | Papas Brasa y Tocineta | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/papelon-limon.webp` | Papelón con Limón Bien Frío | Foto menú 4:3 | `1200x900px` (WebP) |
| `[x]` | `public/assets/menu/malta-fria.webp` | Malta Bien Fría | Foto menú 4:3 | `1200x900px` (WebP) |

### 2. Capas 2.5D del Constructor "Arma tu Brasa" (`public/assets/builder/`)

| Estado | Ruta exacta del archivo | Elemento / Capa | Tipo | Dimensiones sugeridas |
| :---: | :--- | :--- | :--- | :--- |
| `[x]` | `public/assets/builder/base/tray-dark.webp` | Bandeja oscura de hierro/pizarra | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-brioche-bottom.webp` | Pan Brioche (base) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-brioche-top.webp` | Pan Brioche (tapa superior) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-oregano-bottom.webp` | Pan de Orégano (base) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-oregano-top.webp` | Pan de Orégano (tapa superior) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-lettuce-bottom.webp` | Hoja de Lechuga (base) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/buns/bun-lettuce-top.webp` | Hoja de Lechuga (tapa superior) | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/patties/patty-beef.webp` | Carne 180g a la plancha | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/patties/patty-smash.webp` | Carne Smash crocante | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/patties/patty-chicken.webp` | Pollo Crispy | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/cheeses/cheese-cheddar.webp` | Queso Cheddar fundido | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/cheeses/cheese-mano.webp` | Queso de Mano venezolano | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/cheeses/cheese-amarillo.webp` | Queso Amarillo criollo | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/toppings/topping-bacon.webp` | Tocineta ahumada crocante | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/toppings/topping-egg.webp` | Huevo frito a la plancha | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/toppings/topping-papitas.webp` | Papitas hilo extra crujientes | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/toppings/topping-avocado.webp` | Aguacate en láminas | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/toppings/topping-tomato.webp` | Tomate maduro en rodajas | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/sauces/sauce-ajo.webp` | Envase Salsa de Ajo | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/sauces/sauce-guasacaca.webp` | Envase Guasacaca | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/sauces/sauce-tartara.webp` | Envase Salsa Tártara | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/sauces/sauce-maiz.webp` | Envase Salsa de Maíz | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |
| `[x]` | `public/assets/builder/sauces/sauce-picante.webp` | Envase Salsa Picante | Capa 2.5D sin fondo | `800x600px` (PNG transparente) |

---

## Prompts para Nano Banana 3 — Fotos del Menú (4:3, `1200x900px`)

### `public/assets/menu/full-equipo.webp` — La Full Equipo
```text
Editorial dark food photography of a loaded Venezuelan-style gourmet burger "La Full Equipo" on a matte dark cast-iron tray over a dark charcoal #0A0908 surface. Glossy butter-toasted brioche bun, thick 180g flat-top seared beef patty with melted golden cheddar, fried egg with runny golden yolk and crispy edges, crispy smoked bacon strips, golden shoestring potato sticks (papitas hilo), sliced ripe avocado, fresh tomato, and creamy Venezuelan garlic sauce dripping slightly. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm dramatic grill lighting from top-left, subtle amber rim light, shallow depth of field, rich dark moody atmosphere, 4:3 aspect ratio, ultra-sharp food textures, no text, no watermark.
```

### `public/assets/menu/doble-plancha.webp` — Doble Plancha
```text
Editorial dark food photography of an indulgent double flat-top seared smash burger "Doble Plancha" served on dark matte slate over a charcoal #0A0908 background. Two juicy caramelized beef patties with lacy seared edges, double layers of gooey melted cheddar cheese cascading down the sides, thick smoky crispy bacon, creamy garlic sauce drizzle, butter-toasted brioche bun. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm grill key light from top-left, amber edge highlight, dark moody Venezuelan street-food gourmet aesthetic, 4:3 aspect ratio, appetizing glossy textures, no text, no watermark.
```

### `public/assets/menu/callejera-clasica.webp` — Callejera Clásica
```text
Editorial dark food photography of an authentic Venezuelan street-cart style burger "Callejera Clásica" resting on dark butcher paper on a matte black iron surface (#0A0908). Soft golden toasted burger bun, seasoned flat-top beef patty, melted yellow cheese, seared sliced ham, crisp finely shredded cabbage salad, generous mound of golden shoestring potato sticks (papitas hilo), zigzag drizzle of creamy garlic sauce and pink salsa rosada. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm directional overhead-left grill lighting, dark moody background, 4:3 aspect ratio, ultra-detailed realistic food photography, no text, no watermark.
```

### `public/assets/menu/pepito-mixto.webp` — Pepito Mixto 30cm
```text
Editorial dark food photography of a classic 30cm Venezuelan "Pepito Mixto" loaded submarine sandwich cut slightly at an angle on a dark cast-iron tray over a charcoal #0A0908 background. Crusty golden artisan baguette generously stuffed with chopped flat-top grilled beef and juicy seasoned chicken strips, crispy bacon bits, melted yellow cheese, heavy shower of crispy golden shoestring potato sticks (papitas hilo), topped with zigzags of creamy white garlic sauce and vibrant green guasacaca. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm grill lighting from top-left, moody dark studio background, 4:3 aspect ratio, no text, no watermark.
```

### `public/assets/menu/pepito-lomito.webp` — Pepito de Lomito 30cm
```text
Editorial dark food photography of a premium 30cm Venezuelan "Pepito de Lomito" on a matte black iron plate over a #0A0908 dark background. Toasted golden French-style baguette overflowing with tender flat-top seared beef tenderloin strips (lomito), gooey melted yellow cheese, sweet golden corn kernels, crispy shoestring potato sticks (papitas hilo), and glossy streaks of house garlic sauce and tartar sauce. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm directional lighting from top-left, warm amber rim highlight, dark moody atmosphere, 4:3 aspect ratio, no text, no watermark.
```

### `public/assets/menu/tequenos-x6.webp` — Tequeños Artesanales x6
```text
Editorial dark food photography of six crispy golden Venezuelan artisan tequeños (fried white cheese pastry sticks) stacked neatly on a matte dark charcoal plate (#0A0908), with one tequeño broken open in the foreground showing a stretchy melted Venezuelan queso blanco cheese pull. Two small black ceramic ramekins beside them filled with vibrant green guasacaca and creamy garlic sauce. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm directional lighting from top-left, amber rim glow, crisp bubbly golden dough texture, dark moody backdrop, 4:3 aspect ratio, no text, no watermark.
```

### `public/assets/menu/papas-brasa.webp` — Papas Brasa y Tocineta
```text
Editorial dark food photography of a cast-iron skillet overflowing with crispy golden skin-on French fries drenched in rich melted cheddar cheese sauce, generously topped with smoky diced crispy bacon and finely chopped fresh green scallions, resting on a dark #0A0908 charcoal surface. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm grill key light from top-left, glistening melted cheese highlights, dark moody gourmet street-food atmosphere, 4:3 aspect ratio, no text, no watermark.
```

### `public/assets/menu/papelon-limon.webp` — Papelón con Limón Bien Frío
```text
Editorial dark beverage photography of an ice-cold Venezuelan "Papelón con Limón" (unrefined sugarcane iced limeade) in a tall clear glass covered in fresh cold condensation droplets, deep amber-caramel liquid glowing warmly, packed with crystal-clear ice cubes and a fresh green lime wheel perched on the rim, placed on a dark matte charcoal #0A0908 counter. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm directional light from top-left catching the amber liquid and frost droplets, dark moody background, 4:3 aspect ratio, no text, no watermark.
```

### `public/assets/menu/malta-fria.webp` — Malta Bien Fría
```text
Editorial dark beverage photography of an ice-cold dark brown glass bottle of Venezuelan-style malta soda (generic unbranded vintage amber label with no readable text or trademarks) glistening with heavy frost condensation droplets, next to a chilled glass half-filled with dark mahogany malta topped with thick creamy tan foam, on a dark charcoal #0A0908 surface. 3/4 camera angle elevated 18 degrees, 50mm lens, f/2.8, warm directional light from top-left, amber rim light outlining the frosty bottle, dark moody atmosphere, 4:3 aspect ratio, no brand logos, no text, no watermark.
```

---

## Prompts para Nano Banana 3 — Capas 2.5D del Constructor (`800x600px`, PNG transparente)

> **Recordatorio:** Exportar todas las capas siguientes con fondo removido a **PNG transparente** y centradas en un lienzo de `800x600px` para garantizar alineación perfecta en `BurgerBuilder.tsx`.

### Base / Bandeja (`public/assets/builder/base/`)

#### `public/assets/builder/base/tray-dark.webp`
```text
Isolated studio product photography of an empty matte dark cast-iron oval burger serving tray with subtle forged metal grain and low raised rim, viewed from a 3/4 slightly elevated camera angle (18 degrees), 50mm lens, f/4, warm directional grill lighting from top-left with subtle amber metallic edge reflection. Centered with generous margin, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp outer edges ready for transparent PNG cutout, 4:3 frame.
```

### Panes — Base y Tapa por separado (`public/assets/builder/buns/`)

#### `public/assets/builder/buns/bun-brioche-bottom.webp`
```text
Isolated studio food photography of ONLY the bottom heel half of a glossy butter-toasted golden brioche burger bun, golden-brown toasted flat cut top surface, soft pillowy sides, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/buns/bun-brioche-top.webp`
```text
Isolated studio food photography of ONLY the top dome crown half of a glossy golden-amber artisan brioche burger bun brushed with melted butter and lightly dusted with toasted sesame seeds, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/buns/bun-oregano-bottom.webp`
```text
Isolated studio food photography of ONLY the bottom heel half of a rustic Venezuelan artisan oregano-parmesan burger bun, lightly butter-toasted cut top surface, warm golden crust with subtle flecks of dried oregano, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean edges ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/buns/bun-oregano-top.webp`
```text
Isolated studio food photography of ONLY the top dome crown half of a rustic golden artisan oregano-parmesan burger bun topped with baked golden parmesan crust and aromatic dried oregano herbs, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean edges ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/buns/bun-lettuce-bottom.webp`
```text
Isolated studio food photography of a thick cup-shaped bottom base made of layered crisp fresh green iceberg lettuce leaves formed to hold a burger, natural dewdrops and ruffled edges, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm directional lighting from top-left, completely isolated on a solid pure pitch-black #000000 background for clean alpha cutout of green foliage, no cast shadows, sharp edges, 4:3 frame.
```

#### `public/assets/builder/buns/bun-lettuce-top.webp`
```text
Isolated studio food photography of a domed top cap made of fresh crisp curled green iceberg and butterhead lettuce leaves shaped to cap a lettuce-wrap burger, natural texture and crisp ribs, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm directional lighting from top-left, completely isolated on a solid pure pitch-black #000000 background for clean alpha cutout of green foliage, no cast shadows, sharp edges, 4:3 frame.
```

### Carnes (`public/assets/builder/patties/`)

#### `public/assets/builder/patties/patty-beef.webp`
```text
Isolated studio food photography of a single thick 180g juicy flat-top seared gourmet beef burger patty, rich dark caramelized crust from cast-iron griddle, glistening natural juices, cracked black pepper flecks, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill key light from top-left, subtle warm rim light, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/patties/patty-smash.webp`
```text
Isolated studio food photography of a thin wide flat-top smashed beef burger patty with deeply caramelized crispy lacy edges, intense Maillard crust and savory griddle sear, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/patties/patty-chicken.webp`
```text
Isolated studio food photography of a single thick golden-brown extra-crispy fried chicken burger fillet with craggy crunchy buttermilk breading and subtle spiced flecks, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp edges ready for transparent PNG cutout, 4:3 frame.
```

### Quesos (`public/assets/builder/cheeses/`)

#### `public/assets/builder/cheeses/cheese-cheddar.webp`
```text
Isolated studio food photography of a single glossy melted square slice of rich orange-gold cheddar cheese gently draped as if hugging a burger patty, soft melted drooping corners, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/cheeses/cheese-mano.webp`
```text
Isolated studio food photography of a thick soft round disc of authentic Venezuelan "queso de mano" fresh white layered artisan cheese, slightly warm and glossy on the griddle with delicate soft folded edges, milky ivory color, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp clean edges ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/cheeses/cheese-amarillo.webp`
```text
Isolated studio food photography of a melted slice of classic Venezuelan "queso amarillo" (creamy mild pale-amber gouda/edam style yellow cheese) gently melted with soft draped corners and subtle sheen, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp edges ready for transparent PNG cutout, 4:3 frame.
```

### Toppings Venezolanos (`public/assets/builder/toppings/`)

#### `public/assets/builder/toppings/topping-bacon.webp`
```text
Isolated studio food photography of three overlapping crispy smoky flat-top seared thick-cut bacon strips arranged in a flat burger-sized criss-cross layer, deep mahogany-amber glaze and crisp rendered edges, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp edges ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/toppings/topping-egg.webp`
```text
Isolated studio food photography of a single sunny-side-up fried egg cooked on a hot flat-top griddle, crisp lacy golden-brown edges on the white, glossy vibrant golden-orange intact yolk slightly off-center, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp edges ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/toppings/topping-papitas.webp`
```text
Isolated studio food photography of a compact round nest layer of ultra-crispy golden Venezuelan shoestring potato sticks (papitas hilo / matchstick potatoes) shaped to sit neatly inside a burger, crunchy glistening golden strands, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, sharp detailed silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/toppings/topping-avocado.webp`
```text
Isolated studio food photography of five fanned ripe creamy green avocado slices arranged in a flat burger-sized circle, rich buttery texture and subtle glossy sheen, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm directional lighting from top-left, completely isolated on a solid pure pitch-black #000000 background for clean alpha cutout of green avocado, no cast shadows, sharp edges, 4:3 frame.
```

#### `public/assets/builder/toppings/topping-tomato.webp`
```text
Isolated studio food photography of two overlapping thick ripe crimson-red heirloom tomato slices glistening with fresh juice, arranged horizontally as a burger layer, floating centered with generous margin. 3/4 camera angle slightly elevated 18 degrees, 50mm lens, f/4, warm directional lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp edges ready for transparent PNG cutout, 4:3 frame.
```

### Envases Pequeños de Salsas (`public/assets/builder/sauces/`)

#### `public/assets/builder/sauces/sauce-ajo.webp`
```text
Isolated studio food photography of a small matte black ceramic dipping ramekin cup filled to the brim with creamy off-white Venezuelan garlic sauce (salsa de ajo) with a smooth glossy swirl and tiny specks of finely minced parsley on top, floating centered with generous margin. 3/4 camera angle slightly elevated 20 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/sauces/sauce-guasacaca.webp`
```text
Isolated studio food photography of a small matte black ceramic dipping ramekin cup filled with vibrant creamy green Venezuelan guasacaca (avocado cilantro herb sauce) with a glossy swirl and tiny fresh green herb flecks, floating centered with generous margin. 3/4 camera angle slightly elevated 20 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid pure pitch-black #000000 background for clean alpha cutout of green sauce, no cast shadows, sharp clean edges, 4:3 frame.
```

#### `public/assets/builder/sauces/sauce-tartara.webp`
```text
Isolated studio food photography of a small matte black ceramic dipping ramekin cup filled with rich creamy ivory Venezuelan tartar sauce (salsa tártara) speckled with finely diced pickles and green herbs, glossy peak in the center, floating centered with generous margin. 3/4 camera angle slightly elevated 20 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/sauces/sauce-maiz.webp`
```text
Isolated studio food photography of a small matte black ceramic dipping ramekin cup filled with velvety pale-golden Venezuelan sweet corn sauce (salsa de maíz) with a glossy swirl and a couple of tiny roasted golden corn kernels on top, floating centered with generous margin. 3/4 camera angle slightly elevated 20 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```

#### `public/assets/builder/sauces/sauce-picante.webp`
```text
Isolated studio food photography of a small matte black ceramic dipping ramekin cup filled with glossy smoky fiery orange-red Venezuelan artisan hot sauce (salsa picante) with tiny red chili flakes suspended on top, floating centered with generous margin. 3/4 camera angle slightly elevated 20 degrees, 50mm lens, f/4, warm grill lighting from top-left, completely isolated on a solid uniform #00FF00 chroma green background, no cast shadows on floor, clean sharp silhouette ready for transparent PNG cutout, 4:3 frame.
```
