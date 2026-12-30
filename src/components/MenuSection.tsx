import { useState } from 'react';
import { ChevronRight, Flame, Layers, Plus } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, formatUSD } from '../data/menu';
import { MenuCategoryId, MenuItem } from '../types/order';
import { DishVisual } from './DishVisual';

interface MenuSectionProps {
  activeCategory: MenuCategoryId;
  onCategoryChange: (category: MenuCategoryId) => void;
  onSelectProduct: (item: MenuItem) => void;
  onOpenBuilder: () => void;
  itemQuantities: Record<string, number>;
}

function MenuCardThumb({ item }: { item: MenuItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return <DishVisual item={item} size="card" useFallbackOnly />;
  }

  return (
    <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-[#0A0908] border border-white/[0.08]">
      <img
        src={item.imageUrl}
        alt={item.name}
        loading="lazy"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'} transition-transform duration-300 group-hover:scale-105 select-none`}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-[#0A0908]/20 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
  onOpenBuilder,
  itemQuantities,
}: MenuSectionProps) {
  const visibleItems = MENU_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="relative bg-[#0A0908] pt-10 pb-8 scroll-mt-14"
    >
      <div className="px-4 mb-5">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F59E0B] mb-1">
          Directo del hierro
        </p>
        <div className="flex items-end justify-between gap-3">
          <h2
            id="menu-heading"
            className="font-display text-4xl font-extrabold uppercase tracking-[0.02em] leading-[0.95] text-[#FEF3C7]"
          >
            El Menú
          </h2>
          <p className="text-xs text-[#B8AFA2] pb-0.5 tabular-nums whitespace-nowrap shrink-0">
            Precios en USD
          </p>
        </div>
      </div>

      {/* Featured interactive 2.5D burger builder CTA */}
      <div className="px-4 mb-5">
        <button
          type="button"
          onClick={onOpenBuilder}
          className="group relative w-full min-h-[76px] p-3.5 rounded-2xl overflow-hidden text-left bg-gradient-to-r from-[#1E1812] via-[#161412] to-[#1A1510] border border-[#F59E0B]/40 hover:border-[#F59E0B]/80 active:scale-[0.99] transition-all cursor-pointer shadow-[0_10px_28px_rgba(245,158,11,0.12)] focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
        >
          <div
            className="pointer-events-none absolute -right-6 -top-8 w-28 h-28 rounded-full opacity-35 blur-2xl bg-[#F59E0B]"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/45 flex items-center justify-center text-[#F59E0B] shrink-0 group-hover:bg-[#F59E0B] group-hover:text-[#0A0908] transition-colors">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display text-2xl font-extrabold uppercase tracking-[0.03em] leading-none text-[#FEF3C7]">
                  Arma tu Brasa
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B] text-[#0A0908]">
                  <Flame className="w-2.5 h-2.5" aria-hidden="true" />
                  Interactivo
                </span>
              </div>
              <p className="text-xs text-[#B8AFA2] mt-1 leading-snug">
                Elige pan, carne, queso venezolano, toppings y salsas capa por capa.
              </p>
            </div>

            <span className="w-9 h-9 rounded-xl bg-[#0A0908]/75 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B] shrink-0 group-hover:translate-x-0.5 transition-transform">
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </button>
      </div>

      {/* Horizontal scrollable category tabs */}
      <div className="sticky top-14 z-30 bg-[#0A0908]/95 backdrop-blur-md border-y border-white/[0.08]">
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-2.5"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#F59E0B] text-[#0A0908]'
                    : 'bg-[#161412] text-[#B8AFA2] hover:text-[#FEF3C7] border border-white/[0.08]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact delivery-app product cards */}
      <div className="px-4 pt-5 space-y-3">
        {visibleItems.map((item) => {
          const qtyInCart = itemQuantities[item.id] ?? 0;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProduct(item)}
              className="group w-full text-left flex items-stretch gap-3.5 p-3 rounded-2xl bg-[#161412] border border-white/[0.08] hover:border-[#F59E0B]/40 active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
            >
              <MenuCardThumb item={item} />

              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div>
                  {item.meta && (
                    <p className="text-[11px] font-medium text-[#D97706] leading-tight mb-0.5 truncate">
                      {item.meta}
                    </p>
                  )}
                  <h3 className="font-display text-[1.35rem] font-bold uppercase tracking-[0.02em] leading-[1.05] text-[#FEF3C7] truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#B8AFA2] leading-snug mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-2.5">
                  <span className="text-sm font-bold text-[#FEF3C7] tabular-nums">
                    {formatUSD(item.price)}
                  </span>

                  <span
                    className={`inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2.5 rounded-lg text-xs font-bold transition-colors ${
                      qtyInCart > 0
                        ? 'bg-[#F59E0B] text-[#0A0908]'
                        : 'bg-[#1E1B18] text-[#F59E0B] border border-[#F59E0B]/35 group-hover:bg-[#F59E0B] group-hover:text-[#0A0908]'
                    }`}
                  >
                    {qtyInCart > 0 ? (
                      <span className="tabular-nums">{qtyInCart}</span>
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span className="sr-only">Personalizar y agregar {item.name}</span>
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle house sauces footnote */}
      <div className="mx-4 mt-6 pt-5 border-t border-white/[0.08]">
        <p className="text-xs text-[#B8AFA2] leading-relaxed">
          Todas las hamburguesas, pepitos y raciones incluyen salsas criollas de la casa:
          <span className="text-[#FEF3C7]"> ajo, tártara, maíz, rosada, guasacaca y picante.</span>
        </p>
      </div>
    </section>
  );
}
