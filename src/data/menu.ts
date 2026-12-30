import {
  BuilderBunOption,
  BuilderCheeseId,
  BuilderIngredientOption,
  BuilderPattyId,
  BuilderPreset,
  BuilderSauceOption,
  BuilderTab,
  BuilderToppingId,
  DeliveryZone,
  ExtraOption,
  HeroCallout,
  MenuCategory,
  MenuItem,
} from '../types/order';

export const HERO_BURGER_ASSEMBLED = '/assets/aistudio/burger-1_c137ce05.jpg';
export const HERO_BURGER_EXPLODED = '/assets/aistudio/burger-2_f54f5b32.jpg';
export const TOTAL_HERO_FRAMES = 72;

export const HERO_CALLOUTS: HeroCallout[] = [
  {
    id: 'brioche',
    threshold: 0.15,
    label: 'Pan Brioche Artesanal',
    detail: 'Sellado en mantequilla',
    topPercent: 16,
    side: 'right',
  },
  {
    id: 'huevo',
    threshold: 0.30,
    label: 'Huevo a la Plancha',
    detail: 'Yema tibia y bordecito crocante',
    topPercent: 28,
    side: 'left',
  },
  {
    id: 'tocineta',
    threshold: 0.45,
    label: 'Tocineta Ahumada Crocante',
    detail: 'Tostada al punto en hierro',
    topPercent: 40,
    side: 'right',
  },
  {
    id: 'papitas',
    threshold: 0.60,
    label: 'Papitas Hilo Extra Crujientes',
    detail: 'Lluvia dorada recién hecha',
    topPercent: 52,
    side: 'left',
  },
  {
    id: 'carne',
    threshold: 0.75,
    label: 'Carne 180g + Cheddar Fundido',
    detail: 'Sellada a fuego alto',
    topPercent: 64,
    side: 'right',
  },
  {
    id: 'base',
    threshold: 0.90,
    label: 'Aguacate, Tomate y Salsa de Ajo',
    detail: 'Cremosa de la casa',
    topPercent: 76,
    side: 'left',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'hamburguesas', label: 'Hamburguesas' },
  { id: 'pepitos', label: 'Pepitos' },
  { id: 'papicar', label: "Pa' Picar" },
  { id: 'bebidas', label: 'Bebidas' },
];

export const INCLUDED_SAUCES: string[] = [
  'Ajo',
  'Tártara',
  'Maíz',
  'Rosada',
  'Guasacaca',
  'Picante',
];

export const PAID_EXTRAS: ExtraOption[] = [
  { id: 'tocineta', label: 'Tocineta', price: 1.5 },
  { id: 'huevo', label: 'Huevo', price: 1.0 },
  { id: 'queso-mano', label: 'Queso de mano', price: 2.0 },
  { id: 'papas', label: 'Porción de papas', price: 2.5 },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'full-equipo',
    name: 'La Full Equipo',
    description:
      'La protagonista del Hero. Carne 180g, cheddar fundido, huevo a la plancha, tocineta, papitas hilo, aguacate, tomate y salsa de ajo en brioche.',
    price: 9.5,
    category: 'hamburguesas',
    meta: 'Protagonista · 180g',
    imageUrl: '/assets/menu/full-equipo.webp',
    fallbackImageUrl: HERO_BURGER_ASSEMBLED,
    imageFocus: 'object-center',
    customVisual: 'burger',
    isCustomizableFood: true,
    defaultSauces: ['Ajo'],
  },
  {
    id: 'doble-plancha',
    name: 'Doble Plancha',
    description: 'Doble carne, doble cheddar, tocineta y salsa de ajo.',
    price: 11.5,
    category: 'hamburguesas',
    meta: 'Doble carne · 360g',
    imageUrl: '/assets/menu/doble-plancha.webp',
    fallbackImageUrl: HERO_BURGER_EXPLODED,
    imageFocus: 'object-center',
    customVisual: 'burger',
    isCustomizableFood: true,
    defaultSauces: ['Ajo', 'Tártara'],
  },
  {
    id: 'callejera-clasica',
    name: 'Callejera Clásica',
    description: 'Carne, queso amarillo, jamón, papitas y repollo.',
    price: 7.5,
    category: 'hamburguesas',
    meta: 'Estilo carrito',
    imageUrl: '/assets/menu/callejera-clasica.webp',
    fallbackImageUrl: HERO_BURGER_ASSEMBLED,
    imageFocus: 'object-center',
    customVisual: 'burger',
    isCustomizableFood: true,
    defaultSauces: ['Ajo', 'Maíz', 'Rosada'],
  },
  {
    id: 'pepito-mixto',
    name: 'Pepito Mixto 30cm',
    description: 'Carne, pollo, tocineta, queso y lluvia de papitas.',
    price: 10.0,
    category: 'pepitos',
    meta: '30cm · Para compartir o no',
    imageUrl: '/assets/menu/pepito-mixto.webp',
    customVisual: 'pepito',
    isCustomizableFood: true,
    defaultSauces: ['Ajo', 'Guasacaca'],
  },
  {
    id: 'pepito-lomito',
    name: 'Pepito de Lomito 30cm',
    description:
      'Tiras de lomito salteado en plancha, queso amarillo fundido, maíz dulce y papitas hilo.',
    price: 11.5,
    category: 'pepitos',
    meta: '30cm · Carne de primera',
    imageUrl: '/assets/menu/pepito-lomito.webp',
    customVisual: 'pepito-lomito',
    isCustomizableFood: true,
    defaultSauces: ['Ajo', 'Tártara'],
  },
  {
    id: 'tequenos-x6',
    name: 'Tequeños Artesanales x6',
    description: 'Con salsa de ajo o guasacaca.',
    price: 5.0,
    category: 'papicar',
    meta: '6 unidades · Queso blanco',
    imageUrl: '/assets/menu/tequenos-x6.webp',
    customVisual: 'tequenos',
    isCustomizableFood: true,
    defaultSauces: ['Ajo', 'Guasacaca'],
  },
  {
    id: 'papas-brasa',
    name: 'Papas Brasa y Tocineta',
    description:
      'Papas crujientes bañadas en cheddar derretido, tocineta picada y cebollín.',
    price: 6.0,
    category: 'papicar',
    meta: 'Para el centro',
    imageUrl: '/assets/menu/papas-brasa.webp',
    customVisual: 'papas',
    isCustomizableFood: true,
    defaultSauces: ['Ajo'],
  },
  {
    id: 'papelon-limon',
    name: 'Papelón con Limón Bien Frío',
    description:
      'Preparado al día con panela artesanal, limón fresco y bastante hielo.',
    price: 2.5,
    category: 'bebidas',
    meta: '500ml · Helado',
    imageUrl: '/assets/menu/papelon-limon.webp',
    customVisual: 'papelon',
    isCustomizableFood: false,
    defaultSauces: [],
  },
  {
    id: 'malta-fria',
    name: 'Malta Bien Fría',
    description: 'La clásica de siempre servida bien fría para bajar la plancha.',
    price: 2.5,
    category: 'bebidas',
    meta: 'Botella 250ml',
    imageUrl: '/assets/menu/malta-fria.webp',
    customVisual: 'malta',
    isCustomizableFood: false,
    defaultSauces: [],
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'chacao', name: 'Chacao', eta: '25–35 min', fee: 1.5 },
  { id: 'altamira', name: 'Altamira', eta: '25–35 min', fee: 2.0 },
  { id: 'las-mercedes', name: 'Las Mercedes', eta: '25–35 min', fee: 2.0 },
  { id: 'la-castellana', name: 'La Castellana', eta: '30–40 min', fee: 2.5 },
  { id: 'el-hatillo', name: 'El Hatillo', eta: '35–45 min', fee: 3.0 },
];

export const DRINK_PREFERENCES = [
  'Con bastante hielo',
  'Poco hielo',
  'Sin hielo',
  'Toque extra de limón',
];

/* ---------- Constructor Interactivo 2.5D "Arma tu Brasa" ---------- */

export const BUILDER_TRAY_IMAGE_URL = '/assets/builder/base/tray-dark.webp';
export const MAX_BUILDER_SAUCES = 2;

export const BUILDER_TABS: BuilderTab[] = [
  { id: 'pan', label: 'Pan' },
  { id: 'carne', label: 'Carne' },
  { id: 'queso', label: 'Queso' },
  { id: 'toppings', label: 'Toppings' },
  { id: 'salsas', label: 'Salsas' },
];

export const BUILDER_BUNS: BuilderBunOption[] = [
  {
    id: 'brioche',
    label: 'Pan Brioche',
    detail: 'Sellado en mantequilla',
    price: 1.5,
    bottomImageUrl: '/assets/builder/buns/bun-brioche-bottom.webp',
    topImageUrl: '/assets/builder/buns/bun-brioche-top.webp',
  },
  {
    id: 'oregano',
    label: 'Pan de Orégano',
    detail: 'Artesanal con parmesano',
    price: 1.8,
    bottomImageUrl: '/assets/builder/buns/bun-oregano-bottom.webp',
    topImageUrl: '/assets/builder/buns/bun-oregano-top.webp',
  },
  {
    id: 'lechuga',
    label: 'Hoja de Lechuga',
    detail: 'Wrap crujiente ligero',
    price: 1.2,
    bottomImageUrl: '/assets/builder/buns/bun-lettuce-bottom.webp',
    topImageUrl: '/assets/builder/buns/bun-lettuce-top.webp',
  },
];

export const BUILDER_PATTIES: BuilderIngredientOption<BuilderPattyId>[] = [
  {
    id: 'carne-180g',
    label: 'Carne 180g',
    detail: 'Sellada a fuego alto',
    price: 4.5,
    imageUrl: '/assets/builder/patties/patty-beef.webp',
    layerHeight: 18,
  },
  {
    id: 'smash',
    label: 'Smash',
    detail: 'Bordes ultra crocantes',
    price: 3.8,
    imageUrl: '/assets/builder/patties/patty-smash.webp',
    layerHeight: 14,
  },
  {
    id: 'pollo-crispy',
    label: 'Pollo Crispy',
    detail: 'Pechuga apanada dorada',
    price: 4.0,
    imageUrl: '/assets/builder/patties/patty-chicken.webp',
    layerHeight: 18,
  },
];

export const BUILDER_CHEESES: BuilderIngredientOption<BuilderCheeseId>[] = [
  {
    id: 'cheddar',
    label: 'Cheddar',
    detail: 'Fundido en la plancha',
    price: 1.2,
    imageUrl: '/assets/builder/cheeses/cheese-cheddar.webp',
    layerHeight: 11,
  },
  {
    id: 'queso-mano',
    label: 'Queso de Mano',
    detail: 'Artesanal venezolano',
    price: 2.0,
    imageUrl: '/assets/builder/cheeses/cheese-mano.webp',
    layerHeight: 13,
  },
  {
    id: 'queso-amarillo',
    label: 'Queso Amarillo',
    detail: 'Clásico de carrito',
    price: 1.0,
    imageUrl: '/assets/builder/cheeses/cheese-amarillo.webp',
    layerHeight: 11,
  },
];

export const BUILDER_TOPPINGS: BuilderIngredientOption<BuilderToppingId>[] = [
  {
    id: 'tocineta',
    label: 'Tocineta',
    detail: 'Ahumada crocante',
    price: 1.5,
    imageUrl: '/assets/builder/toppings/topping-bacon.webp',
    layerHeight: 12,
  },
  {
    id: 'huevo',
    label: 'Huevo frito',
    detail: 'Yema tibia a la plancha',
    price: 1.0,
    imageUrl: '/assets/builder/toppings/topping-egg.webp',
    layerHeight: 13,
  },
  {
    id: 'papitas',
    label: 'Papitas hilo',
    detail: 'Lluvia extra crujiente',
    price: 0.8,
    imageUrl: '/assets/builder/toppings/topping-papitas.webp',
    layerHeight: 14,
  },
  {
    id: 'aguacate',
    label: 'Aguacate',
    detail: 'Láminas frescas',
    price: 1.2,
    imageUrl: '/assets/builder/toppings/topping-avocado.webp',
    layerHeight: 11,
  },
  {
    id: 'tomate',
    label: 'Tomate',
    detail: 'Rodajas maduras',
    price: 0.5,
    imageUrl: '/assets/builder/toppings/topping-tomato.webp',
    layerHeight: 11,
  },
];

export const BUILDER_SAUCES: BuilderSauceOption[] = [
  {
    id: 'ajo',
    label: 'Ajo',
    detail: 'Cremosa de la casa',
    price: 0,
    imageUrl: '/assets/builder/sauces/sauce-ajo.webp',
    accentColor: '#FEF3C7',
  },
  {
    id: 'guasacaca',
    label: 'Guasacaca',
    detail: 'Aguacate y cilantro',
    price: 0,
    imageUrl: '/assets/builder/sauces/sauce-guasacaca.webp',
    accentColor: '#84CC16',
  },
  {
    id: 'tartara',
    label: 'Tártara',
    detail: 'Clásica con pepinillos',
    price: 0,
    imageUrl: '/assets/builder/sauces/sauce-tartara.webp',
    accentColor: '#FDE68A',
  },
  {
    id: 'maiz',
    label: 'Maíz',
    detail: 'Dulce y cremosa',
    price: 0,
    imageUrl: '/assets/builder/sauces/sauce-maiz.webp',
    accentColor: '#FBBF24',
  },
  {
    id: 'picante',
    label: 'Picante',
    detail: 'Ahumada de ají',
    price: 0,
    imageUrl: '/assets/builder/sauces/sauce-picante.webp',
    accentColor: '#EA580C',
  },
];

export const DEFAULT_BUILDER_PRESET: BuilderPreset = {
  bun: 'brioche',
  patties: ['carne-180g'],
  cheeses: ['cheddar'],
  toppings: ['papitas'],
  sauces: ['ajo'],
};

export const BURGER_BUILDER_PRESETS: Record<string, BuilderPreset> = {
  'full-equipo': {
    sourceName: 'La Full Equipo Custom',
    bun: 'brioche',
    patties: ['carne-180g'],
    cheeses: ['cheddar'],
    toppings: ['tomate', 'aguacate', 'tocineta', 'huevo', 'papitas'],
    sauces: ['ajo'],
  },
  'doble-plancha': {
    sourceName: 'Doble Plancha Custom',
    bun: 'brioche',
    patties: ['carne-180g', 'smash'],
    cheeses: ['cheddar'],
    toppings: ['tocineta'],
    sauces: ['ajo', 'tartara'],
  },
  'callejera-clasica': {
    sourceName: 'Callejera Custom',
    bun: 'brioche',
    patties: ['carne-180g'],
    cheeses: ['queso-amarillo'],
    toppings: ['papitas'],
    sauces: ['ajo', 'maiz'],
  },
};

export function formatUSD(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
