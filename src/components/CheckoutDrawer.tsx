import { useEffect, useState } from 'react';
import {
  Banknote,
  Bike,
  CupSoda,
  Minus,
  Plus,
  Smartphone,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import {
  DELIVERY_ZONES,
  DRINK_PREFERENCES,
  MENU_ITEMS,
  formatUSD,
} from '../data/menu';
import {
  CartItem,
  ConfirmedOrder,
  DeliveryMode,
  MenuItem,
  PaymentMethod,
} from '../types/order';
import { DishVisual } from './DishVisual';

interface CheckoutDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onAddToCart: (cartItem: CartItem) => void;
  onConfirmOrder: (order: ConfirmedOrder) => void;
}

const MENU_DRINKS = MENU_ITEMS.filter((i) => i.category === 'bebidas');

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  hint: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: 'pago-movil',
    label: 'Pago Móvil',
    hint: 'Banco ficticio · 0414-000-0000 · J-00000000-0',
    icon: Smartphone,
  },
  {
    id: 'zelle',
    label: 'Zelle',
    hint: 'demo@planchaybrasa.example (simulado)',
    icon: Smartphone,
  },
  {
    id: 'efectivo',
    label: 'Efectivo USD',
    hint: 'Paga al recibir o al retirar en barra',
    icon: Banknote,
  },
];

export function CheckoutDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onAddToCart,
  onConfirmOrder,
}: CheckoutDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(DELIVERY_ZONES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pago-movil');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, ci) => sum + ci.unitTotal * ci.quantity, 0);
  const selectedZone =
    deliveryMode === 'delivery'
      ? DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0]
      : null;
  const deliveryFee = selectedZone ? selectedZone.fee : 0;
  const total = subtotal + deliveryFee;

  const handleQuickAddDrink = (drink: MenuItem) => {
    const defaultNote = DRINK_PREFERENCES[0];
    onAddToCart({
      cartId: `${drink.id}::::::${defaultNote}`,
      item: drink,
      quantity: 1,
      sauces: [],
      extras: [],
      drinkNotes: defaultNote,
      unitTotal: drink.price,
    });
  };

  const handleSubmit = () => {
    if (items.length === 0) return;
    onConfirmOrder({
      orderNumber: '#PB-409',
      eta: deliveryMode === 'delivery' ? '25–35 min' : '15–20 min',
      deliveryMode,
      zone: selectedZone,
      paymentMethod,
      customerName: customerName.trim() || 'Invitado',
      address:
        deliveryMode === 'delivery'
          ? address.trim() || `${selectedZone?.name ?? 'Zona demo'}, calle principal`
          : 'Pick-up en barra Plancha & Brasa',
      items,
      subtotal,
      deliveryFee,
      total,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[430px] max-h-[92dvh] bg-[#161412] rounded-t-3xl border-t border-x border-[#FEF3C7]/12 flex flex-col overflow-hidden animate-sheet-up shadow-[0_-16px_48px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="px-5 pt-3 pb-3.5 border-b border-[#FEF3C7]/10 bg-[#161412]">
          <div className="flex justify-center mb-2.5">
            <span className="h-1 w-10 rounded-full bg-[#FEF3C7]/30" aria-hidden="true" />
          </div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2
                id="checkout-title"
                className="font-display text-3xl font-extrabold uppercase tracking-[0.02em] leading-none text-[#FEF3C7]"
              >
                Tu Pedido
              </h2>
              <p className="mt-1.5 inline-block text-[11px] font-medium text-[#D97706] bg-[#F59E0B]/10 border border-[#F59E0B]/25 rounded-md px-2 py-0.5">
                Demo de portafolio — Pedido ficticio
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="min-h-[44px] min-w-[44px] rounded-full bg-[#0A0908] border border-[#FEF3C7]/12 text-[#FEF3C7] flex items-center justify-center hover:border-[#F59E0B]/50 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-2xl font-bold uppercase text-[#FEF3C7]">
                Tu pedido está vacío
              </p>
              <p className="text-sm text-[#B8AFA2] mt-1.5">
                Agrega una hamburguesa o unos tequeños para probar el flujo.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold cursor-pointer"
              >
                Ver el menú
              </button>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="space-y-3">
                {items.map((ci) => {
                  const details: string[] = [];
                  if (ci.customSummary) details.push(ci.customSummary);
                  if (ci.sauces.length > 0) details.push(`Salsas: ${ci.sauces.join(', ')}`);
                  if (ci.extras.length > 0)
                    details.push(`Extras: ${ci.extras.map((e) => `+${e.label}`).join(', ')}`);
                  if (ci.drinkNotes) details.push(ci.drinkNotes);

                  return (
                    <div
                      key={ci.cartId}
                      className="pb-3 border-b border-[#FEF3C7]/8 last:border-b-0 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#FEF3C7] leading-snug">
                          {ci.item.name}
                        </p>
                        {details.length > 0 && (
                          <p className="text-[11px] text-[#B8AFA2] mt-0.5 leading-snug">
                            {details.join(' · ')}
                          </p>
                        )}
                        <p className="text-xs font-bold text-[#F59E0B] mt-1.5 tabular-nums">
                          {formatUSD(ci.unitTotal * ci.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center rounded-lg bg-[#0A0908] border border-[#FEF3C7]/12 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(ci.cartId, -1)}
                          aria-label={`Quitar uno de ${ci.item.name}`}
                          className="min-h-[38px] min-w-[34px] flex items-center justify-center text-[#FEF3C7] hover:text-[#F59E0B] cursor-pointer"
                        >
                          {ci.quantity === 1 ? (
                            <Trash2 className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                          ) : (
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-[#FEF3C7] tabular-nums">
                          {ci.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(ci.cartId, 1)}
                          aria-label={`Sumar uno de ${ci.item.name}`}
                          className="min-h-[38px] min-w-[34px] flex items-center justify-center text-[#FEF3C7] hover:text-[#F59E0B] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick drink add-ons from the menu */}
              <div className="pt-3 border-t border-white/[0.08]">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7] inline-flex items-center gap-1.5">
                    <CupSoda className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>¿Sumas una bebida fría?</span>
                  </h3>
                  <span className="text-[11px] text-[#B8AFA2]">Del menú</span>
                </div>

                <div className="space-y-2">
                  {MENU_DRINKS.map((drink) => {
                    const qtyInOrder = items
                      .filter((ci) => ci.item.id === drink.id)
                      .reduce((sum, ci) => sum + ci.quantity, 0);

                    return (
                      <div
                        key={drink.id}
                        className="p-2.5 rounded-xl bg-[#0A0908]/80 border border-white/[0.08] flex items-center gap-3"
                      >
                        <DishVisual item={drink} size="thumb" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#FEF3C7] leading-snug truncate">
                            {drink.name}
                          </p>
                          <p className="text-[11px] text-[#B8AFA2] tabular-nums mt-0.5">
                            {drink.meta ? `${drink.meta} · ` : ''}
                            <span className="text-[#F59E0B] font-bold">
                              {formatUSD(drink.price)}
                            </span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuickAddDrink(drink)}
                          aria-label={`Agregar ${drink.name} al pedido`}
                          className="min-h-[44px] px-3 rounded-lg bg-[#161412] border border-[#F59E0B]/45 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#0A0908] active:scale-95 text-xs font-bold inline-flex items-center gap-1 transition-all cursor-pointer shrink-0 whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{qtyInOrder > 0 ? `Agregar (${qtyInOrder})` : 'Agregar'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery mode selector */}
              <div className="pt-2 border-t border-[#FEF3C7]/10">
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7] mb-3">
                  Entrega
                </h3>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0A0908] border border-[#FEF3C7]/10">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('delivery')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      deliveryMode === 'delivery'
                        ? 'bg-[#F59E0B] text-[#0A0908]'
                        : 'text-[#B8AFA2] hover:text-[#FEF3C7]'
                    }`}
                  >
                    <Bike className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Delivery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('pickup')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      deliveryMode === 'pickup'
                        ? 'bg-[#F59E0B] text-[#0A0908]'
                        : 'text-[#B8AFA2] hover:text-[#FEF3C7]'
                    }`}
                  >
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Pick-up ($0)</span>
                  </button>
                </div>

                {deliveryMode === 'delivery' ? (
                  <div className="mt-3 space-y-2.5">
                    <div>
                      <label
                        htmlFor="zone-select"
                        className="block text-[11px] font-medium text-[#B8AFA2] mb-1"
                      >
                        Zona de entrega (ficticia)
                      </label>
                      <select
                        id="zone-select"
                        value={selectedZoneId}
                        onChange={(e) => setSelectedZoneId(e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A0908] border border-[#FEF3C7]/15 text-sm text-[#FEF3C7] focus:outline-none focus:border-[#F59E0B]"
                      >
                        {DELIVERY_ZONES.map((zone) => (
                          <option key={zone.id} value={zone.id} className="bg-[#161412]">
                            {zone.name} · {formatUSD(zone.fee)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="address-input"
                        className="block text-[11px] font-medium text-[#B8AFA2] mb-1"
                      >
                        Referencia de dirección (opcional)
                      </label>
                      <input
                        id="address-input"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ej. Av. Principal, Edif. Sol, PB"
                        className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A0908] border border-[#FEF3C7]/15 text-sm text-[#FEF3C7] placeholder:text-[#78716C] focus:outline-none focus:border-[#F59E0B]"
                      />
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-[#B8AFA2] bg-[#0A0908]/60 border border-[#FEF3C7]/10 rounded-xl px-3.5 py-2.5">
                    Retiro en local ficticio: Av. La Brasa, Local 4 · Sin costo de envío.
                  </p>
                )}

                <div className="mt-2.5">
                  <label
                    htmlFor="name-input"
                    className="block text-[11px] font-medium text-[#B8AFA2] mb-1"
                  >
                    Nombre para el pedido (opcional)
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A0908] border border-[#FEF3C7]/15 text-sm text-[#FEF3C7] placeholder:text-[#78716C] focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              {/* Payment method */}
              <div className="pt-2 border-t border-[#FEF3C7]/10">
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7] mb-3">
                  Método de pago (simulado)
                </h3>
                <div className="space-y-2">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const active = paymentMethod === opt.id;
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F59E0B]/12 border-[#F59E0B]/70'
                            : 'bg-[#0A0908]/60 border-[#FEF3C7]/10 hover:border-[#FEF3C7]/25'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[#F59E0B]' : 'text-[#B8AFA2]'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#FEF3C7] leading-tight">
                            {opt.label}
                          </p>
                          <p className="text-[11px] text-[#B8AFA2] mt-0.5 truncate">
                            {opt.hint}
                          </p>
                        </div>
                        <span
                          className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                            active
                              ? 'border-[#F59E0B] bg-[#F59E0B] shadow-[inset_0_0_0_2.5px_#161412]'
                              : 'border-[#FEF3C7]/30'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Totals */}
              <div className="pt-3 border-t border-[#FEF3C7]/10 space-y-1.5 text-sm">
                <div className="flex justify-between text-[#B8AFA2]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatUSD(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#B8AFA2]">
                  <span>
                    {deliveryMode === 'delivery'
                      ? `Delivery (${selectedZone?.name})`
                      : 'Pick-up en local'}
                  </span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Gratis' : formatUSD(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#FEF3C7] pt-2 border-t border-[#FEF3C7]/10">
                  <span>Total</span>
                  <span className="text-[#F59E0B] tabular-nums">{formatUSD(total)}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sticky submit */}
        {items.length > 0 && (
          <div className="p-4 pb-safe bg-[#0A0908] border-t border-[#FEF3C7]/12">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold flex items-center justify-between gap-2 hover:bg-[#FBBF24] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Confirmar pedido simulado</span>
              <span className="tabular-nums">{formatUSD(total)}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
