export type MenuCategoryId = 'hamburguesas' | 'pepitos' | 'papicar' | 'bebidas';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface ExtraOption {
  id: string;
  label: string;
  price: number;
}

export type DishCustomVisual =
  | 'burger'
  | 'pepito'
  | 'tequenos'
  | 'papelon'
  | 'papas'
  | 'malta'
  | 'pepito-lomito';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  meta?: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  imageFocus?: string;
  customVisual?: DishCustomVisual;
  isCustomizableFood: boolean;
  defaultSauces: string[];
}

export interface DeliveryZone {
  id: string;
  name: string;
  eta: string;
  fee: number;
}

export type DeliveryMode = 'delivery' | 'pickup';
export type PaymentMethod = 'pago-movil' | 'zelle' | 'efectivo';

export interface CartItem {
  cartId: string;
  item: MenuItem;
  quantity: number;
  sauces: string[];
  extras: ExtraOption[];
  drinkNotes?: string;
  customSummary?: string;
  unitTotal: number;
}

export interface ConfirmedOrder {
  orderNumber: string;
  eta: string;
  deliveryMode: DeliveryMode;
  zone: DeliveryZone | null;
  paymentMethod: PaymentMethod;
  address: string;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface HeroCallout {
  id: string;
  threshold: number;
  label: string;
  detail: string;
  topPercent: number;
  side: 'left' | 'right';
}

/* ---------- 2.5D Burger Builder ("Arma tu Brasa") ---------- */

export type BuilderTabId = 'pan' | 'carne' | 'queso' | 'toppings' | 'salsas';

export type BuilderBunId = 'brioche' | 'oregano' | 'lechuga';
export type BuilderPattyId = 'carne-180g' | 'smash' | 'pollo-crispy';
export type BuilderCheeseId = 'cheddar' | 'queso-mano' | 'queso-amarillo';
export type BuilderToppingId =
  | 'tocineta'
  | 'huevo'
  | 'papitas'
  | 'aguacate'
  | 'tomate';
export type BuilderSauceId =
  | 'ajo'
  | 'guasacaca'
  | 'tartara'
  | 'maiz'
  | 'picante';

export interface BuilderTab {
  id: BuilderTabId;
  label: string;
}

export interface BuilderBunOption {
  id: BuilderBunId;
  label: string;
  detail: string;
  price: number;
  bottomImageUrl: string;
  topImageUrl: string;
}

export interface BuilderIngredientOption<T extends string = string> {
  id: T;
  label: string;
  detail: string;
  price: number;
  imageUrl: string;
  layerHeight: number;
}

export interface BuilderSauceOption {
  id: BuilderSauceId;
  label: string;
  detail: string;
  price: number;
  imageUrl: string;
  accentColor: string;
}

export interface BuilderSelection {
  bun: BuilderBunId;
  patties: BuilderPattyId[];
  cheeses: BuilderCheeseId[];
  toppings: BuilderToppingId[];
  sauces: BuilderSauceId[];
}

export interface BuilderPreset extends BuilderSelection {
  sourceName?: string;
}

export type BuilderLayerVisualId =
  | 'tray-dark'
  | `bun-${BuilderBunId}-bottom`
  | `bun-${BuilderBunId}-top`
  | `patty-${BuilderPattyId}`
  | `cheese-${BuilderCheeseId}`
  | `topping-${BuilderToppingId}`;

export interface BuilderStackLayer {
  uid: string;
  visualId: BuilderLayerVisualId;
  label: string;
  imageUrl: string;
  zIndex: number;
  targetY: number;
}
