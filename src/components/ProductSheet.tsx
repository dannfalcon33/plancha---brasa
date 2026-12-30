import { useEffect, useState } from 'react';
import { Check, Layers, Minus, Plus, X } from 'lucide-react';
import {
  DRINK_PREFERENCES,
  INCLUDED_SAUCES,
  PAID_EXTRAS,
  formatUSD,
} from '../data/menu';
import { CartItem, ExtraOption, MenuItem } from '../types/order';
import { DishVisual } from './DishVisual';

interface ProductSheetProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  onOpenBuilderForItem: (item: MenuItem) => void;
}

export function ProductSheet({
  item,
  onClose,
  onAddToCart,
  onOpenBuilderForItem,
}: ProductSheetProps) {
  const [selectedSauces, setSelectedSauces] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [drinkPref, setDrinkPref] = useState<string>(DRINK_PREFERENCES[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    setSelectedSauces(item.defaultSauces);
    setSelectedExtras([]);
    setDrinkPref(DRINK_PREFERENCES[0]);
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const toggleSauce = (sauce: string) => {
    setSelectedSauces((prev) =>
      prev.includes(sauce) ? prev.filter((s) => s !== sauce) : [...prev, sauce]
    );
  };

  const toggleExtra = (extra: ExtraOption) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const unitTotal = item.price + extrasTotal;
  const grandTotal = unitTotal * quantity;

  const handleConfirm = () => {
    const sauceKey = [...selectedSauces].sort().join(',');
    const extraKey = selectedExtras
      .map((e) => e.id)
      .sort()
      .join(',');
    const drinkKey = item.isCustomizableFood ? '' : drinkPref;
    const cartId = `${item.id}::${sauceKey}::${extraKey}::${drinkKey}`;

    onAddToCart({
      cartId,
      item,
      quantity,
      sauces: item.isCustomizableFood ? selectedSauces : [],
      extras: item.isCustomizableFood ? selectedExtras : [],
      drinkNotes: item.isCustomizableFood ? undefined : drinkPref,
      unitTotal,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[430px] max-h-[90dvh] bg-[#161412] rounded-t-3xl border-t border-x border-[#FEF3C7]/12 flex flex-col overflow-hidden animate-sheet-up shadow-[0_-16px_48px_rgba(0,0,0,0.85)]">
        {/* Top close button over image */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar personalización"
          className="absolute top-3 right-3 z-20 min-h-[44px] min-w-[44px] rounded-full bg-[#0A0908]/80 backdrop-blur-md border border-[#FEF3C7]/15 text-[#FEF3C7] flex items-center justify-center hover:bg-[#0A0908] cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto no-scrollbar flex-1">
          <div className="relative">
            <DishVisual item={item} size="sheet" />
            <div className="pointer-events-none absolute top-2.5 inset-x-0 flex justify-center">
              <span className="h-1 w-10 rounded-full bg-[#FEF3C7]/45" aria-hidden="true" />
            </div>
          </div>

          <div className="p-5 pb-6 space-y-6">
            <div>
              {item.meta && (
                <p className="text-xs font-medium text-[#D97706] mb-1">
                  {item.meta}
                </p>
              )}
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="sheet-title"
                  className="font-display text-3xl font-extrabold uppercase tracking-[0.02em] leading-[0.98] text-[#FEF3C7]"
                >
                  {item.name}
                </h2>
                <span className="text-lg font-bold text-[#F59E0B] tabular-nums shrink-0">
                  {formatUSD(item.price)}
                </span>
              </div>
              <p className="text-sm text-[#B8AFA2] leading-relaxed mt-2">
                {item.description}
              </p>

              {item.category === 'hamburguesas' && (
                <button
                  type="button"
                  onClick={() => onOpenBuilderForItem(item)}
                  className="mt-4 w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0A0908] border border-[#F59E0B]/45 hover:border-[#F59E0B] text-left flex items-center justify-between gap-3 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-[#F59E0B]/15 text-[#F59E0B] flex items-center justify-center shrink-0">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-[#FEF3C7] leading-tight">
                        Personalizar en 2.5D · Arma tu Brasa
                      </span>
                      <span className="block text-[11px] text-[#B8AFA2] leading-tight mt-0.5 truncate">
                        Cambia pan, carne, quesos y toppings capa por capa
                      </span>
                    </span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F59E0B] text-[#0A0908] text-[10px] font-extrabold uppercase tracking-wide shrink-0">
                    2.5D
                  </span>
                </button>
              )}
            </div>

            {item.isCustomizableFood ? (
              <>
                {/* Salsas incluidas */}
                <div className="pt-4 border-t border-[#FEF3C7]/10">
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7]">
                      Salsas incluidas
                    </h3>
                    <span className="text-xs text-[#B8AFA2]">Sin costo</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {INCLUDED_SAUCES.map((sauce) => {
                      const checked = selectedSauces.includes(sauce);
                      return (
                        <button
                          key={sauce}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleSauce(sauce)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            checked
                              ? 'bg-[#F59E0B]/12 border-[#F59E0B]/70 text-[#FEF3C7]'
                              : 'bg-[#0A0908]/60 border-[#FEF3C7]/10 text-[#B8AFA2] hover:border-[#FEF3C7]/25'
                          }`}
                        >
                          <span className="text-xs font-medium">{sauce}</span>
                          <span
                            className={`w-4 h-4 rounded-[5px] flex items-center justify-center border shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0A0908]'
                                : 'border-[#FEF3C7]/30'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Extras pagos */}
                <div className="pt-4 border-t border-[#FEF3C7]/10">
                  <div className="flex items-baseline justify-between mb-3">
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7]">
                      Extras de la plancha
                    </h3>
                    <span className="text-xs text-[#B8AFA2]">Opcional</span>
                  </div>

                  <div className="space-y-2">
                    {PAID_EXTRAS.map((extra) => {
                      const checked = selectedExtras.some((e) => e.id === extra.id);
                      return (
                        <button
                          key={extra.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleExtra(extra)}
                          className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            checked
                              ? 'bg-[#F59E0B]/12 border-[#F59E0B]/70 text-[#FEF3C7]'
                              : 'bg-[#0A0908]/60 border-[#FEF3C7]/10 text-[#FEF3C7] hover:border-[#FEF3C7]/25'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`w-4 h-4 rounded-[5px] flex items-center justify-center border shrink-0 transition-colors ${
                                checked
                                  ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0A0908]'
                                  : 'border-[#FEF3C7]/30'
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                            </span>
                            <span className="text-sm font-medium">+{extra.label}</span>
                          </span>
                          <span className="text-xs font-semibold text-[#F59E0B] tabular-nums">
                            +{formatUSD(extra.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="pt-4 border-t border-[#FEF3C7]/10">
                <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-[#FEF3C7] mb-3">
                  ¿Cómo la prefieres?
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {DRINK_PREFERENCES.map((pref) => {
                    const selected = drinkPref === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setDrinkPref(pref)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#F59E0B]/15 border-[#F59E0B]/70 text-[#FEF3C7]'
                            : 'bg-[#0A0908]/60 border-[#FEF3C7]/10 text-[#B8AFA2] hover:text-[#FEF3C7]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Fixed bottom action footer */}
        <div className="p-4 pb-safe bg-[#0A0908] border-t border-[#FEF3C7]/12 flex items-center gap-3">
          <div className="flex items-center rounded-xl bg-[#161412] border border-[#FEF3C7]/12 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Disminuir cantidad"
              className="min-h-[44px] min-w-[40px] flex items-center justify-center text-[#FEF3C7] hover:text-[#F59E0B] cursor-pointer transition-colors"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-[#FEF3C7] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar cantidad"
              className="min-h-[44px] min-w-[40px] flex items-center justify-center text-[#FEF3C7] hover:text-[#F59E0B] cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold flex items-center justify-between gap-2 hover:bg-[#FBBF24] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Agregar</span>
            <span className="tabular-nums">{formatUSD(grandTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
