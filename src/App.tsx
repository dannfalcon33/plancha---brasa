import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { BURGER_BUILDER_PRESETS, formatUSD } from './data/menu';
import {
  BuilderPreset,
  CartItem,
  ConfirmedOrder,
  MenuCategoryId,
  MenuItem,
} from './types/order';
import { HeroCanvas } from './components/HeroCanvas';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ProductSheet } from './components/ProductSheet';
import { BurgerBuilder } from './components/BurgerBuilder';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { OrderTracking } from './components/OrderTracking';
import { installAssetProtection } from './utils/assetProtection';

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>('hamburguesas');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderPreset, setBuilderPreset] = useState<BuilderPreset | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  useEffect(() => {
    return installAssetProtection();
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, ci) => sum + ci.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, ci) => sum + ci.unitTotal * ci.quantity, 0),
    [cart]
  );

  const itemQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ci of cart) {
      map[ci.item.id] = (map[ci.item.id] ?? 0) + ci.quantity;
    }
    return map;
  }, [cart]);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenBuilderFromMenu = () => {
    setBuilderPreset(null);
    setBuilderOpen(true);
  };

  const handleOpenBuilderForItem = (item: MenuItem) => {
    setSelectedProduct(null);
    setBuilderPreset(BURGER_BUILDER_PRESETS[item.id] ?? null);
    setBuilderOpen(true);
  };

  const handleViewOrderFromBuilder = () => {
    setBuilderOpen(false);
    setCheckoutOpen(true);
  };

  const handleAddToCart = (incoming: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.cartId === incoming.cartId);
      if (existing) {
        return prev.map((ci) =>
          ci.cartId === incoming.cartId
            ? { ...ci, quantity: ci.quantity + incoming.quantity }
            : ci
        );
      }
      return [...prev, incoming];
    });
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) =>
          ci.cartId === cartId
            ? { ...ci, quantity: ci.quantity + delta }
            : ci
        )
        .filter((ci) => ci.quantity > 0)
    );
  };

  const handleConfirmOrder = (order: ConfirmedOrder) => {
    setCheckoutOpen(false);
    setConfirmedOrder(order);
    setCart([]);
  };

  const handleNewOrder = () => {
    setConfirmedOrder(null);
    scrollToMenu();
  };

  const itemLabel = totalItems === 1 ? '1 ítem' : `${totalItems} ítems`;
  const showFloatingCart =
    totalItems > 0 &&
    !selectedProduct &&
    !builderOpen &&
    !checkoutOpen &&
    !confirmedOrder;

  return (
    <div className="min-h-screen w-full bg-[#0A0908] md:bg-[#050504] relative">
      {/* Subtle dark ambient studio backdrop on desktop */}
      <div
        className="pointer-events-none fixed inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(217, 119, 6, 0.08), transparent 55%)',
        }}
        aria-hidden="true"
      />

      {/* Centered mobile-first app shell (390px–430px) */}
      <div className="relative mx-auto w-full max-w-[430px] min-h-screen bg-[#0A0908] md:border-x md:border-white/[0.08] md:shadow-[0_0_80px_rgba(0,0,0,0.92)]">
        {/* Compact sticky header (56px) */}
        <header className="sticky top-0 z-40 h-14 px-4 flex items-center justify-between gap-4 bg-[#0A0908]/88 backdrop-blur-md border-b border-white/[0.08]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#FEF3C7] whitespace-nowrap shrink-0"
          >
            Plancha <span className="text-[#F59E0B]">&amp;</span> Brasa
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToMenu}
              className="min-h-[44px] px-2 text-xs font-semibold text-[#E7E0D5] hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menú
            </button>
            {totalItems > 0 && (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                aria-label={`Abrir carrito (${itemLabel})`}
                className="min-h-[40px] px-2.5 rounded-lg bg-[#161412] border border-[#F59E0B]/45 text-[#F59E0B] inline-flex items-center gap-1.5 text-xs font-bold tabular-nums hover:bg-[#F59E0B] hover:text-[#0A0908] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{totalItems}</span>
              </button>
            )}
          </div>
        </header>

        <main id="top" className={totalItems > 0 ? 'pb-24' : 'pb-6'}>
          <HeroCanvas onOrderClick={scrollToMenu} hasCartItems={showFloatingCart} />

          <MenuSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProduct={setSelectedProduct}
            onOpenBuilder={handleOpenBuilderFromMenu}
            itemQuantities={itemQuantities}
          />

          <AboutSection />
        </main>

        {/* Quiet minimal footer */}
        <footer
          className={`px-4 pt-6 border-t border-white/[0.08] bg-[#0A0908] text-xs text-[#B8AFA2] ${
            totalItems > 0 ? 'pb-28' : 'pb-10'
          }`}
        >
          <p className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#FEF3C7]">
            Plancha <span className="text-[#F59E0B]">&amp;</span> Brasa
          </p>
          <p className="mt-1 leading-relaxed">
            Hamburguesas, pepitos y salsas criollas hechas al momento.
          </p>
          <p className="mt-2 text-[#B8AFA2]">
            Mar–Dom · 6:00 pm – 12:30 am · Local ficticio
          </p>

          {/* Non-navigating decorative social icons */}
          <div
            className="mt-4 flex items-center gap-2.5"
            aria-label="Redes sociales de demostración"
          >
            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              aria-label="Instagram"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-[#161412] border border-white/[0.08] text-[#B8AFA2] hover:text-[#F59E0B] hover:border-[#F59E0B]/45 flex items-center justify-center transition-colors cursor-default"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
              </svg>
            </button>

            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              aria-label="TikTok"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-[#161412] border border-white/[0.08] text-[#B8AFA2] hover:text-[#F59E0B] hover:border-[#F59E0B]/45 flex items-center justify-center transition-colors cursor-default"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              aria-label="WhatsApp"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-[#161412] border border-white/[0.08] text-[#B8AFA2] hover:text-[#F59E0B] hover:border-[#F59E0B]/45 flex items-center justify-center transition-colors cursor-default"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.5-5.1A8.5 8.5 0 1 1 21 11.5Z" />
                <path d="M9.5 9.2c.3-.6.7-.6 1-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5-.1.7l-.5.6c.5.9 1.3 1.7 2.2 2.2l.6-.5c.2-.2.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .7-.6 1-.6.3-1.9.5-3.9-.5-2-1-3.3-2.9-3.6-4.4-.2-1.1 0-1.9.4-2.2Z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              aria-label="X"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-[#161412] border border-white/[0.08] text-[#B8AFA2] hover:text-[#F59E0B] hover:border-[#F59E0B]/45 flex items-center justify-center transition-colors cursor-default"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </button>
          </div>

          <p className="mt-4 text-[11px] text-[#78716C]">
            Demo de portafolio — Precios y pedidos simulados.
          </p>
        </footer>
      </div>

      {/* Fixed bottom floating cart bar */}
      {showFloatingCart && (
        <div className="fixed inset-x-0 bottom-safe z-40 px-4 flex justify-center pointer-events-none">
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="pointer-events-auto w-full max-w-[398px] min-h-[50px] px-5 py-3 rounded-2xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(245,158,11,0.32)] hover:bg-[#FBBF24] active:scale-[0.98] transition-all cursor-pointer tabular-nums"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">
              Ver pedido • {itemLabel} • {formatUSD(cartSubtotal)}
            </span>
          </button>
        </div>
      )}

      {/* Product customization bottom sheet */}
      <ProductSheet
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenBuilderForItem={handleOpenBuilderForItem}
      />

      {/* Interactive 2.5D Burger Builder ("Arma tu Brasa") */}
      <BurgerBuilder
        open={builderOpen}
        preset={builderPreset}
        onClose={() => setBuilderOpen(false)}
        onAddToCart={handleAddToCart}
        onViewOrder={handleViewOrderFromBuilder}
      />

      {/* Simulated checkout drawer */}
      <CheckoutDrawer
        open={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onUpdateQty={handleUpdateQty}
        onAddToCart={handleAddToCart}
        onConfirmOrder={handleConfirmOrder}
      />

      {/* Live simulated order tracking */}
      {confirmedOrder && (
        <OrderTracking
          order={confirmedOrder}
          onNewOrder={handleNewOrder}
          onClose={() => setConfirmedOrder(null)}
        />
      )}
    </div>
  );
}
