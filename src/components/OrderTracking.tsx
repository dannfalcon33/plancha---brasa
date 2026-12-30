import { useEffect, useState } from 'react';
import { Bike, CheckCircle2, Clock, Flame, X } from 'lucide-react';
import { formatUSD } from '../data/menu';
import { ConfirmedOrder } from '../types/order';

interface OrderTrackingProps {
  order: ConfirmedOrder;
  onNewOrder: () => void;
  onClose: () => void;
}

const STAGES = [
  {
    id: 0,
    label: 'Recibido',
    description: 'Tu orden #PB-409 entró directo a la cocina.',
    icon: CheckCircle2,
  },
  {
    id: 1,
    label: 'En la plancha',
    description: 'Sellando la carne a fuego alto y fundiendo el cheddar.',
    icon: Flame,
  },
  {
    id: 2,
    label: 'En camino',
    description: 'Pedido empacado caliente y en ruta a tu zona.',
    icon: Bike,
  },
];

const PAYMENT_LABELS = {
  'pago-movil': 'Pago Móvil',
  zelle: 'Zelle',
  efectivo: 'Efectivo USD',
} as const;

export function OrderTracking({ order, onNewOrder, onClose }: OrderTrackingProps) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setStageIndex(1), 2400);
    const t2 = window.setTimeout(() => setStageIndex(2), 5400);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const progressPercent = stageIndex === 0 ? 18 : stageIndex === 1 ? 58 : 100;
  const activeStage = STAGES[stageIndex];
  const ActiveIcon = activeStage.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-title"
    >
      <div
        className="absolute inset-0 bg-[#0A0908]/90 backdrop-blur-md animate-fade-in"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[430px] max-h-[92dvh] bg-[#161412] rounded-t-3xl sm:rounded-3xl border border-[#FEF3C7]/12 flex flex-col overflow-hidden animate-sheet-up shadow-[0_24px_64px_rgba(0,0,0,0.9)]">
        {/* Top bar */}
        <div className="px-5 pt-4 pb-3 border-b border-[#FEF3C7]/10 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-[#D97706]">
              Demo de portafolio — Pedido ficticio
            </p>
            <h2
              id="tracking-title"
              className="font-display text-3xl font-extrabold uppercase tracking-[0.02em] leading-none text-[#FEF3C7] mt-1 tabular-nums"
            >
              Orden {order.orderNumber}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar seguimiento"
            className="min-h-[44px] min-w-[44px] rounded-full bg-[#0A0908] border border-[#FEF3C7]/12 text-[#FEF3C7] flex items-center justify-center hover:border-[#F59E0B]/50 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-6">
          {/* Active stage hero */}
          <div className="p-4 rounded-2xl bg-[#0A0908] border border-[#F59E0B]/30">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center text-[#F59E0B] shrink-0">
                  <ActiveIcon className="w-5 h-5 animate-ember-pulse" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#FEF3C7] leading-none">
                    {order.deliveryMode === 'pickup' && stageIndex === 2
                      ? 'Listo para retirar'
                      : activeStage.label}
                  </p>
                  <p className="text-xs text-[#B8AFA2] mt-1 leading-snug">
                    {order.deliveryMode === 'pickup' && stageIndex === 2
                      ? 'Tu orden te espera caliente en la barra.'
                      : activeStage.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#FEF3C7]/10 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#B8AFA2]">
                <Clock className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>Tiempo estimado</span>
              </span>
              <span className="font-bold text-[#FEF3C7] tabular-nums">
                {order.eta}
              </span>
            </div>
          </div>

          {/* Animated progress bar + interactive stages */}
          <div>
            <div className="h-2 w-full rounded-full bg-[#0A0908] overflow-hidden border border-[#FEF3C7]/10">
              <div
                className="h-full bg-gradient-to-r from-[#D97706] to-[#F59E0B] transition-all duration-700 ease-out rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 mt-3">
              {STAGES.map((stage, idx) => {
                const done = idx <= stageIndex;
                const label =
                  order.deliveryMode === 'pickup' && idx === 2
                    ? 'Listo'
                    : stage.label;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`min-h-[40px] px-1 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      idx === stageIndex
                        ? 'text-[#F59E0B] bg-[#F59E0B]/10'
                        : done
                          ? 'text-[#FEF3C7]'
                          : 'text-[#78716C] hover:text-[#B8AFA2]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#78716C] text-center mt-1.5">
              Toca cualquier etapa para previsualizar el progreso
            </p>
          </div>

          {/* Order summary */}
          <div className="pt-4 border-t border-[#FEF3C7]/10 space-y-2.5 text-xs">
            <h3 className="font-display text-lg font-bold uppercase tracking-[0.03em] text-[#FEF3C7]">
              Resumen del pedido
            </h3>
            <div className="space-y-1.5 text-[#B8AFA2]">
              <p>
                <span className="text-[#FEF3C7] font-medium">A nombre de:</span>{' '}
                {order.customerName}
              </p>
              <p>
                <span className="text-[#FEF3C7] font-medium">Entrega:</span>{' '}
                {order.address}
              </p>
              <p>
                <span className="text-[#FEF3C7] font-medium">Pago simulado:</span>{' '}
                {PAYMENT_LABELS[order.paymentMethod]}
              </p>
            </div>

            <div className="pt-2.5 border-t border-[#FEF3C7]/8 space-y-1.5">
              {order.items.map((ci) => (
                <div
                  key={ci.cartId}
                  className="flex justify-between gap-2 text-[#E7E0D5]"
                >
                  <span className="truncate">
                    {ci.quantity}x {ci.item.name}
                  </span>
                  <span className="tabular-nums shrink-0">
                    {formatUSD(ci.unitTotal * ci.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between gap-2 text-sm font-bold text-[#FEF3C7] pt-2 border-t border-[#FEF3C7]/10">
                <span>Total</span>
                <span className="text-[#F59E0B] tabular-nums">
                  {formatUSD(order.total)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 pb-safe bg-[#0A0908] border-t border-[#FEF3C7]/12">
          <button
            type="button"
            onClick={onNewOrder}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold hover:bg-[#FBBF24] active:scale-[0.98] transition-all cursor-pointer"
          >
            Hacer otro pedido
          </button>
        </div>
      </div>
    </div>
  );
}
