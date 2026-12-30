import {
  KeyboardEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import {
  Check,
  Flame,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BUILDER_BUNS,
  BUILDER_CHEESES,
  BUILDER_PATTIES,
  BUILDER_SAUCES,
  BUILDER_TABS,
  BUILDER_TOPPINGS,
  BUILDER_TRAY_IMAGE_URL,
  DEFAULT_BUILDER_PRESET,
  HERO_BURGER_ASSEMBLED,
  MAX_BUILDER_SAUCES,
  formatUSD,
} from '../data/menu';
import {
  BuilderBunId,
  BuilderCheeseId,
  BuilderPattyId,
  BuilderPreset,
  BuilderSauceId,
  BuilderSauceOption,
  BuilderSelection,
  BuilderStackLayer,
  BuilderTabId,
  BuilderToppingId,
  CartItem,
} from '../types/order';
import { BuilderLayerVisual, BuilderSauceVisual } from './BuilderLayerVisual';

interface BurgerBuilderProps {
  open: boolean;
  preset?: BuilderPreset | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  onViewOrder: () => void;
}

type BuilderPhase = 'building' | 'grilling' | 'ready';

interface ExitingLayer extends BuilderStackLayer {
  exitKey: string;
}

const TOPPING_STACK_ORDER: BuilderToppingId[] = [
  'tomate',
  'aguacate',
  'tocineta',
  'huevo',
  'papitas',
];

const MAX_PATTIES = 2;
const MAX_STAGE_STACK_HEIGHT = 112;

function getInitialSelection(preset?: BuilderPreset | null): BuilderSelection {
  if (!preset) {
    return {
      bun: DEFAULT_BUILDER_PRESET.bun,
      patties: [...DEFAULT_BUILDER_PRESET.patties],
      cheeses: [...DEFAULT_BUILDER_PRESET.cheeses],
      toppings: [...DEFAULT_BUILDER_PRESET.toppings],
      sauces: [...DEFAULT_BUILDER_PRESET.sauces],
    };
  }
  return {
    bun: preset.bun,
    patties: [...preset.patties],
    cheeses: [...preset.cheeses],
    toppings: [...preset.toppings],
    sauces: preset.sauces.slice(0, MAX_BUILDER_SAUCES),
  };
}

export function BurgerBuilder({
  open,
  preset,
  onClose,
  onAddToCart,
  onViewOrder,
}: BurgerBuilderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const layerNodeMapRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const exitingNodeMapRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const sauceNodeMapRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const topBunRef = useRef<HTMLDivElement>(null);
  const deltaBadgeRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<BuilderTabId, HTMLButtonElement | null>>({
    pan: null,
    carne: null,
    queso: null,
    toppings: null,
    salsas: null,
  });

  const animatedUidsRef = useRef<Set<string>>(new Set());
  const animatedSaucesRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);

  const [activeTab, setActiveTab] = useState<BuilderTabId>('pan');
  const [selection, setSelection] = useState<BuilderSelection>(() =>
    getInitialSelection(preset)
  );
  const [exitingLayers, setExitingLayers] = useState<ExitingLayer[]>([]);
  const [phase, setPhase] = useState<BuilderPhase>('building');
  const [priceDelta, setPriceDelta] = useState<{
    id: number;
    amount: number;
  } | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  // Sync native <dialog> modal state & reset builder when opened
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      clearTimers();
      animatedUidsRef.current.clear();
      animatedSaucesRef.current.clear();
      setSelection(getInitialSelection(preset));
      setExitingLayers([]);
      setPhase('building');
      setActiveTab('pan');
      setPriceDelta(null);

      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      clearTimers();
      dialog.close();
    }
  }, [open, preset, clearTimers]);

  // Graceful light-dismiss fallback when <dialog closedby="any"> isn't supported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const selectedBun = useMemo(
    () =>
      BUILDER_BUNS.find((b) => b.id === selection.bun) ?? BUILDER_BUNS[0],
    [selection.bun]
  );

  // Build ordered bottom-to-top 2.5D stack with progressive translateY & z-index
  const { stackLayers, topBunTargetY } = useMemo(() => {
    const rawEntries: {
      uid: string;
      visualId: BuilderStackLayer['visualId'];
      label: string;
      imageUrl: string;
      zIndex: number;
      step: number;
    }[] = [
      {
        uid: `bun-bottom-${selectedBun.id}`,
        visualId: `bun-${selectedBun.id}-bottom`,
        label: selectedBun.label,
        imageUrl: selectedBun.bottomImageUrl,
        zIndex: 10,
        step: 15,
      },
    ];

    selection.patties.forEach((pattyId, idx) => {
      const opt = BUILDER_PATTIES.find((p) => p.id === pattyId);
      if (!opt) return;
      rawEntries.push({
        uid: `patty-${pattyId}-${idx}`,
        visualId: `patty-${pattyId}`,
        label: opt.label,
        imageUrl: opt.imageUrl,
        zIndex: 20 + idx,
        step: opt.layerHeight,
      });
    });

    selection.cheeses.forEach((cheeseId, idx) => {
      const opt = BUILDER_CHEESES.find((c) => c.id === cheeseId);
      if (!opt) return;
      rawEntries.push({
        uid: `cheese-${cheeseId}`,
        visualId: `cheese-${cheeseId}`,
        label: opt.label,
        imageUrl: opt.imageUrl,
        zIndex: 30 + idx,
        step: opt.layerHeight,
      });
    });

    const orderedToppings = TOPPING_STACK_ORDER.filter((t) =>
      selection.toppings.includes(t)
    );
    orderedToppings.forEach((toppingId, idx) => {
      const opt = BUILDER_TOPPINGS.find((t) => t.id === toppingId);
      if (!opt) return;
      rawEntries.push({
        uid: `topping-${toppingId}`,
        visualId: `topping-${toppingId}`,
        label: opt.label,
        imageUrl: opt.imageUrl,
        zIndex: 40 + idx,
        step: opt.layerHeight,
      });
    });

    const rawTotal = rawEntries.reduce((acc, entry) => acc + entry.step, 0);
    const scale =
      rawTotal > MAX_STAGE_STACK_HEIGHT ? MAX_STAGE_STACK_HEIGHT / rawTotal : 1;

    let cursorY = 0;
    const layers: BuilderStackLayer[] = rawEntries.map((entry, idx) => {
      const targetY = idx === 0 ? 0 : -Math.round(cursorY);
      cursorY += entry.step * scale;
      return {
        uid: entry.uid,
        visualId: entry.visualId,
        label: entry.label,
        imageUrl: entry.imageUrl,
        zIndex: entry.zIndex,
        targetY,
      };
    });

    return {
      stackLayers: layers,
      topBunTargetY: -Math.round(cursorY + 6 * scale),
    };
  }, [selectedBun, selection.patties, selection.cheeses, selection.toppings]);

  const visibleSauces: BuilderSauceOption[] = useMemo(
    () =>
      selection.sauces
        .slice(0, MAX_BUILDER_SAUCES)
        .map((id) => BUILDER_SAUCES.find((s) => s.id === id))
        .filter((s): s is BuilderSauceOption => Boolean(s)),
    [selection.sauces]
  );

  // Dynamic total price
  const totalPrice = useMemo(() => {
    const bunPrice = selectedBun.price;
    const pattiesPrice = selection.patties.reduce(
      (sum, id) =>
        sum + (BUILDER_PATTIES.find((p) => p.id === id)?.price ?? 0),
      0
    );
    const cheesesPrice = selection.cheeses.reduce(
      (sum, id) =>
        sum + (BUILDER_CHEESES.find((c) => c.id === id)?.price ?? 0),
      0
    );
    const toppingsPrice = selection.toppings.reduce(
      (sum, id) =>
        sum + (BUILDER_TOPPINGS.find((t) => t.id === id)?.price ?? 0),
      0
    );
    return bunPrice + pattiesPrice + cheesesPrice + toppingsPrice;
  }, [selectedBun, selection.patties, selection.cheeses, selection.toppings]);

  // Tab counters for orange badges
  const tabCounts: Record<BuilderTabId, number> = useMemo(
    () => ({
      pan: 1,
      carne: selection.patties.length,
      queso: selection.cheeses.length,
      toppings: selection.toppings.length,
      salsas: selection.sauces.length,
    }),
    [selection]
  );

  // Animate entering layers (drop from y: -120 with back.out(1.4)) & reposition shifted layers
  useLayoutEffect(() => {
    if (!open) return;

    const currentUids = new Set(stackLayers.map((l) => l.uid));
    for (const prevUid of Array.from(animatedUidsRef.current)) {
      if (!currentUids.has(prevUid)) {
        animatedUidsRef.current.delete(prevUid);
      }
    }

    const newLayersCount = stackLayers.filter(
      (l) => !animatedUidsRef.current.has(l.uid)
    ).length;

    stackLayers.forEach((layer, idx) => {
      const node = layerNodeMapRef.current.get(layer.uid);
      if (!node) return;

      const isNew = !animatedUidsRef.current.has(layer.uid);
      if (isNew) {
        animatedUidsRef.current.add(layer.uid);
        gsap.killTweensOf(node);
        gsap.fromTo(
          node,
          {
            y: layer.targetY - 120,
            opacity: 0,
            scale: 0.92,
          },
          {
            y: layer.targetY,
            opacity: 1,
            scale: 1,
            duration: 0.52,
            delay: newLayersCount > 1 ? idx * 0.045 : 0,
            ease: 'back.out(1.4)',
          }
        );
      } else {
        gsap.to(node, {
          y: layer.targetY,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    });
  }, [open, stackLayers]);

  // Animate exiting layers flying upward before unmounting
  useLayoutEffect(() => {
    if (exitingLayers.length === 0) return;

    exitingLayers.forEach((layer) => {
      const node = exitingNodeMapRef.current.get(layer.exitKey);
      if (!node || node.dataset.animatingExit === 'true') return;
      node.dataset.animatingExit = 'true';

      gsap.fromTo(
        node,
        { y: layer.targetY, opacity: 1, scale: 1 },
        {
          y: layer.targetY - 120,
          opacity: 0,
          scale: 0.9,
          duration: 0.28,
          ease: 'power2.in',
          onComplete: () => {
            setExitingLayers((prev) =>
              prev.filter((item) => item.exitKey !== layer.exitKey)
            );
          },
        }
      );
    });
  }, [exitingLayers]);

  // Animate side sauce ramekins scaling 0 -> 1
  useLayoutEffect(() => {
    if (!open) return;

    const currentIds = new Set(visibleSauces.map((s) => s.id));
    for (const prevId of Array.from(animatedSaucesRef.current)) {
      if (!currentIds.has(prevId as BuilderSauceId)) {
        animatedSaucesRef.current.delete(prevId);
      }
    }

    visibleSauces.forEach((sauce) => {
      const node = sauceNodeMapRef.current.get(sauce.id);
      if (!node) return;
      if (!animatedSaucesRef.current.has(sauce.id)) {
        animatedSaucesRef.current.add(sauce.id);
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0, y: 12 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'back.out(1.6)',
          }
        );
      }
    });
  }, [open, visibleSauces]);

  // Animate price delta micro-badge (+$X.XX / -$X.XX)
  useLayoutEffect(() => {
    if (!priceDelta || !deltaBadgeRef.current) return;
    const el = deltaBadgeRef.current;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { y: 10, opacity: 0, scale: 0.84 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.24,
        ease: 'back.out(1.8)',
        onComplete: () => {
          gsap.to(el, {
            y: -10,
            opacity: 0,
            duration: 0.35,
            delay: 0.75,
            ease: 'power2.in',
          });
        },
      }
    );
  }, [priceDelta]);

  // Drop top bun onto the stack when confirming order
  useLayoutEffect(() => {
    if (phase !== 'grilling' || !topBunRef.current) return;
    const bunEl = topBunRef.current;
    gsap.killTweensOf(bunEl);
    gsap.fromTo(
      bunEl,
      { y: topBunTargetY - 140, opacity: 0, scale: 1.05 },
      {
        y: topBunTargetY,
        opacity: 1,
        scale: 1,
        duration: 0.68,
        ease: 'bounce.out',
      }
    );

    if (stackContainerRef.current) {
      gsap.fromTo(
        stackContainerRef.current,
        { scaleY: 1 },
        {
          scaleY: 0.96,
          duration: 0.14,
          delay: 0.28,
          yoyo: true,
          repeat: 1,
          ease: 'power2.out',
          transformOrigin: '50% 90%',
        }
      );
    }
  }, [phase, topBunTargetY]);

  const flashDelta = (amount: number) => {
    if (Math.abs(amount) < 0.005) return;
    setPriceDelta({ id: Date.now() + Math.random(), amount });
  };

  const queueExitLayer = (uid: string) => {
    const existing = stackLayers.find((l) => l.uid === uid);
    if (!existing) return;
    setExitingLayers((prev) => [
      ...prev,
      { ...existing, exitKey: `${uid}-${Date.now()}-${Math.random()}` },
    ]);
  };

  const handleSelectBun = (bunId: BuilderBunId) => {
    if (phase !== 'building' || bunId === selection.bun) return;
    const nextBun = BUILDER_BUNS.find((b) => b.id === bunId);
    if (!nextBun) return;
    queueExitLayer(`bun-bottom-${selection.bun}`);
    flashDelta(nextBun.price - selectedBun.price);
    setSelection((prev) => ({ ...prev, bun: bunId }));
  };

  const handleTogglePatty = (pattyId: BuilderPattyId) => {
    if (phase !== 'building') return;
    const opt = BUILDER_PATTIES.find((p) => p.id === pattyId);
    if (!opt) return;

    const existingIdx = selection.patties.indexOf(pattyId);
    if (existingIdx !== -1) {
      queueExitLayer(`patty-${pattyId}-${existingIdx}`);
      flashDelta(-opt.price);
      setSelection((prev) => ({
        ...prev,
        patties: prev.patties.filter((id) => id !== pattyId),
      }));
    } else if (selection.patties.length < MAX_PATTIES) {
      flashDelta(opt.price);
      setSelection((prev) => ({
        ...prev,
        patties: [...prev.patties, pattyId],
      }));
    } else {
      // Replace the oldest patty when already at max (2)
      const replacedId = selection.patties[0];
      const replacedOpt = BUILDER_PATTIES.find((p) => p.id === replacedId);
      queueExitLayer(`patty-${replacedId}-0`);
      flashDelta(opt.price - (replacedOpt?.price ?? 0));
      setSelection((prev) => ({
        ...prev,
        patties: [...prev.patties.slice(1), pattyId],
      }));
    }
  };

  const handleToggleCheese = (cheeseId: BuilderCheeseId) => {
    if (phase !== 'building') return;
    const opt = BUILDER_CHEESES.find((c) => c.id === cheeseId);
    if (!opt) return;

    const active = selection.cheeses.includes(cheeseId);
    if (active) {
      queueExitLayer(`cheese-${cheeseId}`);
      flashDelta(-opt.price);
      setSelection((prev) => ({
        ...prev,
        cheeses: prev.cheeses.filter((id) => id !== cheeseId),
      }));
    } else {
      flashDelta(opt.price);
      setSelection((prev) => ({
        ...prev,
        cheeses: [...prev.cheeses, cheeseId],
      }));
    }
  };

  const handleToggleTopping = (toppingId: BuilderToppingId) => {
    if (phase !== 'building') return;
    const opt = BUILDER_TOPPINGS.find((t) => t.id === toppingId);
    if (!opt) return;

    const active = selection.toppings.includes(toppingId);
    if (active) {
      queueExitLayer(`topping-${toppingId}`);
      flashDelta(-opt.price);
      setSelection((prev) => ({
        ...prev,
        toppings: prev.toppings.filter((id) => id !== toppingId),
      }));
    } else {
      flashDelta(opt.price);
      setSelection((prev) => ({
        ...prev,
        toppings: [...prev.toppings, toppingId],
      }));
    }
  };

  const handleToggleSauce = (sauceId: BuilderSauceId) => {
    if (phase !== 'building') return;
    const active = selection.sauces.includes(sauceId);
    if (active) {
      setSelection((prev) => ({
        ...prev,
        sauces: prev.sauces.filter((id) => id !== sauceId),
      }));
    } else if (selection.sauces.length < MAX_BUILDER_SAUCES) {
      setSelection((prev) => ({
        ...prev,
        sauces: [...prev.sauces, sauceId],
      }));
    } else {
      // Keep max 2 sauces visible: swap oldest for the newly chosen sauce
      setSelection((prev) => ({
        ...prev,
        sauces: [...prev.sauces.slice(1), sauceId],
      }));
    }
  };

  const handleSelectTab = (tabId: BuilderTabId) => {
    setActiveTab(tabId);
    tabRefs.current[tabId]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = BUILDER_TABS.findIndex((t) => t.id === activeTab);
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % BUILDER_TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + BUILDER_TABS.length) % BUILDER_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = BUILDER_TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextId = BUILDER_TABS[nextIdx].id;
      handleSelectTab(nextId);
      tabRefs.current[nextId]?.focus();
    }
  };

  const handleConfirmBurger = () => {
    if (phase !== 'building' || selection.patties.length === 0) return;

    setPhase('grilling');

    const pattyLabels = selection.patties
      .map((id) => BUILDER_PATTIES.find((p) => p.id === id)?.label)
      .filter((v): v is string => Boolean(v));
    const cheeseLabels = selection.cheeses
      .map((id) => BUILDER_CHEESES.find((c) => c.id === id)?.label)
      .filter((v): v is string => Boolean(v));
    const toppingLabels = TOPPING_STACK_ORDER.filter((t) =>
      selection.toppings.includes(t)
    )
      .map((id) => BUILDER_TOPPINGS.find((t) => t.id === id)?.label)
      .filter((v): v is string => Boolean(v));
    const sauceLabels = visibleSauces.map((s) => s.label);

    const summaryParts = [
      selectedBun.label,
      pattyLabels.join(' + '),
      ...(cheeseLabels.length > 0 ? [cheeseLabels.join(', ')] : []),
      ...(toppingLabels.length > 0 ? [toppingLabels.join(', ')] : []),
    ];
    const customSummary = summaryParts.join(' · ');

    const cartKey = [
      selection.bun,
      [...selection.patties].sort().join(','),
      [...selection.cheeses].sort().join(','),
      [...selection.toppings].sort().join(','),
      [...selection.sauces].sort().join(','),
    ].join('|');

    const cartItem: CartItem = {
      cartId: `custom-brasa::${cartKey}`,
      item: {
        id: 'custom-brasa',
        name: preset?.sourceName ?? 'Tu Brasa Personalizada',
        description: customSummary,
        price: totalPrice,
        category: 'hamburguesas',
        meta: 'Arma tu Brasa · 2.5D',
        imageUrl: '/assets/menu/full-equipo.webp',
        fallbackImageUrl: HERO_BURGER_ASSEMBLED,
        customVisual: 'burger',
        isCustomizableFood: true,
        defaultSauces: sauceLabels,
      },
      quantity: 1,
      sauces: sauceLabels,
      extras: [],
      customSummary,
      unitTotal: totalPrice,
    };

    const timer = window.setTimeout(() => {
      onAddToCart(cartItem);
      setPhase('ready');
    }, 920);
    timersRef.current.push(timer);
  };

  const handleBuildAnother = () => {
    clearTimers();
    animatedUidsRef.current.clear();
    animatedSaucesRef.current.clear();
    setExitingLayers([]);
    setSelection(getInitialSelection(null));
    setPhase('building');
    setActiveTab('pan');
    setPriceDelta(null);
  };

  const canConfirm = selection.patties.length > 0;
  const statusLabel =
    phase === 'grilling'
      ? 'Saliendo de la plancha...'
      : phase === 'ready'
        ? '¡Lista y caliente!'
        : `${stackLayers.length} capas activas`;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="builder-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="builder-dialog m-0 p-0 max-w-none max-h-none w-full h-[100dvh] bg-transparent text-[#FEF3C7] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[430px] h-[100dvh] bg-[#0A0908] md:border-x md:border-white/[0.08] md:shadow-[0_0_80px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden">
        {/* A) ESCENARIO SUPERIOR — 45% alto */}
        <div className="relative h-[45%] shrink-0 overflow-hidden bg-[#0A0908] flex flex-col justify-between">
          {/* Warm grill radial ambience */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.16), rgba(217, 119, 6, 0.05) 42%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          {/* Compact floating top header */}
          <div className="relative z-30 px-4 pt-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h1
                id="builder-title"
                className="font-display text-[1.65rem] font-extrabold uppercase tracking-[0.04em] leading-none text-[#FEF3C7]"
              >
                Arma tu <span className="text-[#F59E0B]">Brasa</span>
              </h1>
              <div className="mt-1 inline-flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
                    phase === 'ready'
                      ? 'bg-[#F59E0B]/20 border-[#F59E0B]/60 text-[#FEF3C7]'
                      : phase === 'grilling'
                        ? 'bg-[#D97706]/25 border-[#F59E0B]/70 text-[#F59E0B]'
                        : 'bg-[#161412]/90 border-white/[0.08] text-[#B8AFA2]'
                  }`}
                >
                  {phase === 'grilling' && (
                    <Flame className="w-3 h-3 animate-ember-pulse" aria-hidden="true" />
                  )}
                  {phase === 'ready' && (
                    <Sparkles className="w-3 h-3 text-[#F59E0B]" aria-hidden="true" />
                  )}
                  <span>{statusLabel}</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar constructor Arma tu Brasa"
              className="min-h-[44px] min-w-[44px] rounded-full bg-[#161412]/90 border border-white/[0.1] text-[#FEF3C7] flex items-center justify-center hover:border-[#F59E0B]/60 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* 2.5D Burger Stage */}
          <div className="relative flex-1 w-full flex items-end justify-center pb-1">
            {/* Base dark tray in 3/4 perspective */}
            <div className="relative w-[340px] max-w-[94%] aspect-[4/3] flex items-center justify-center">
              <div className="absolute inset-0 z-0 translate-y-6 pointer-events-none">
                <BuilderLayerVisual
                  visualId="tray-dark"
                  imageUrl={BUILDER_TRAY_IMAGE_URL}
                  alt="Bandeja oscura de hierro"
                />
              </div>

              {/* Left & right dipping sauce ramekins (max 2 visible) */}
              {visibleSauces[0] && (
                <div
                  key={`sauce-left-${visibleSauces[0].id}`}
                  ref={(el) => {
                    if (el) sauceNodeMapRef.current.set(visibleSauces[0].id, el);
                    else sauceNodeMapRef.current.delete(visibleSauces[0].id);
                  }}
                  className="absolute left-1 bottom-2 z-50 w-[76px] flex flex-col items-center pointer-events-none"
                >
                  <div className="w-[72px] h-[54px]">
                    <BuilderSauceVisual
                      sauceId={visibleSauces[0].id}
                      imageUrl={visibleSauces[0].imageUrl}
                      label={visibleSauces[0].label}
                      accentColor={visibleSauces[0].accentColor}
                    />
                  </div>
                  <span className="-mt-1 px-1.5 py-0.5 rounded bg-[#0A0908]/88 border border-white/[0.1] text-[9px] font-semibold text-[#FEF3C7] leading-none">
                    {visibleSauces[0].label}
                  </span>
                </div>
              )}

              {visibleSauces[1] && (
                <div
                  key={`sauce-right-${visibleSauces[1].id}`}
                  ref={(el) => {
                    if (el) sauceNodeMapRef.current.set(visibleSauces[1].id, el);
                    else sauceNodeMapRef.current.delete(visibleSauces[1].id);
                  }}
                  className="absolute right-1 bottom-2 z-50 w-[76px] flex flex-col items-center pointer-events-none"
                >
                  <div className="w-[72px] h-[54px]">
                    <BuilderSauceVisual
                      sauceId={visibleSauces[1].id}
                      imageUrl={visibleSauces[1].imageUrl}
                      label={visibleSauces[1].label}
                      accentColor={visibleSauces[1].accentColor}
                    />
                  </div>
                  <span className="-mt-1 px-1.5 py-0.5 rounded bg-[#0A0908]/88 border border-white/[0.1] text-[9px] font-semibold text-[#FEF3C7] leading-none">
                    {visibleSauces[1].label}
                  </span>
                </div>
              )}

              {/* Stacked burger layers (4:3 centered frame resting inside the iron tray) */}
              <div
                ref={stackContainerRef}
                className="relative w-[196px] aspect-[4/3] translate-y-4 pointer-events-none"
              >
                {stackLayers.map((layer) => (
                  <div
                    key={layer.uid}
                    ref={(el) => {
                      if (el) layerNodeMapRef.current.set(layer.uid, el);
                      else layerNodeMapRef.current.delete(layer.uid);
                    }}
                    style={{ zIndex: layer.zIndex }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <BuilderLayerVisual
                      visualId={layer.visualId}
                      imageUrl={layer.imageUrl}
                      alt={layer.label}
                    />
                  </div>
                ))}

                {/* Exiting layers flying upward */}
                {exitingLayers.map((layer) => (
                  <div
                    key={layer.exitKey}
                    ref={(el) => {
                      if (el) exitingNodeMapRef.current.set(layer.exitKey, el);
                      else exitingNodeMapRef.current.delete(layer.exitKey);
                    }}
                    style={{ zIndex: layer.zIndex + 2 }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <BuilderLayerVisual
                      visualId={layer.visualId}
                      imageUrl={layer.imageUrl}
                      alt={layer.label}
                    />
                  </div>
                ))}

                {/* Top bun crown — drops automatically on confirm */}
                {phase !== 'building' && (
                  <div
                    ref={topBunRef}
                    style={{ zIndex: 90 }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <BuilderLayerVisual
                      visualId={`bun-${selectedBun.id}-top`}
                      imageUrl={selectedBun.topImageUrl}
                      alt={`Tapa superior de ${selectedBun.label}`}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* B) SELECTOR POR TABS — 40% alto */}
        <div className="h-[40%] min-h-0 flex flex-col bg-[#161412] border-t border-white/[0.08] rounded-t-3xl overflow-hidden shadow-[0_-12px_32px_rgba(0,0,0,0.65)]">
          {/* Horizontal scrollable tabs without visible scrollbar */}
          <div className="shrink-0 border-b border-white/[0.08] bg-[#161412]">
            <div
              role="tablist"
              aria-label="Categorías de ingredientes"
              onKeyDown={handleTabKeyDown}
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3 pt-2 pb-1.5 scroll-smooth [scroll-snap-type:x_proximity]"
            >
              {BUILDER_TABS.map((tab) => {
                const isSelected = tab.id === activeTab;
                const count = tabCounts[tab.id];
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    id={`builder-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`relative min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 [scroll-snap-align:start] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0A0908] text-[#FEF3C7] after:content-[""] after:absolute after:inset-x-2.5 after:bottom-0 after:border-b-[3px] after:border-[#F59E0B] after:rounded-full'
                        : 'text-[#B8AFA2] hover:text-[#FEF3C7] hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {count > 0 && (
                      <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#F59E0B] text-[#0A0908] text-[10px] font-extrabold inline-flex items-center justify-center tabular-nums">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active tab panel */}
          <div
            role="tabpanel"
            aria-labelledby={`builder-tab-${activeTab}`}
            className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3.5 py-3"
          >
            {activeTab === 'pan' && (
              <div>
                <p className="text-[11px] text-[#B8AFA2] mb-2">
                  Elige tu base · La tapa cae al confirmar tu pedido
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUILDER_BUNS.map((bun) => {
                    const selected = selection.bun === bun.id;
                    return (
                      <OptionTile
                        key={bun.id}
                        label={bun.label}
                        detail={bun.detail}
                        priceText={formatUSD(bun.price)}
                        selected={selected}
                        disabled={phase !== 'building'}
                        onClick={() => handleSelectBun(bun.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'carne' && (
              <div>
                <p className="text-[11px] text-[#B8AFA2] mb-2">
                  Elige hasta {MAX_PATTIES} proteínas a la plancha ({selection.patties.length}/{MAX_PATTIES})
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUILDER_PATTIES.map((patty) => {
                    const selected = selection.patties.includes(patty.id);
                    return (
                      <OptionTile
                        key={patty.id}
                        label={patty.label}
                        detail={patty.detail}
                        priceText={`+${formatUSD(patty.price)}`}
                        selected={selected}
                        disabled={phase !== 'building'}
                        onClick={() => handleTogglePatty(patty.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'queso' && (
              <div>
                <p className="text-[11px] text-[#B8AFA2] mb-2">
                  Combina quesos fundidos o artesanales venezolanos
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUILDER_CHEESES.map((cheese) => {
                    const selected = selection.cheeses.includes(cheese.id);
                    return (
                      <OptionTile
                        key={cheese.id}
                        label={cheese.label}
                        detail={cheese.detail}
                        priceText={`+${formatUSD(cheese.price)}`}
                        selected={selected}
                        disabled={phase !== 'building'}
                        onClick={() => handleToggleCheese(cheese.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'toppings' && (
              <div>
                <p className="text-[11px] text-[#B8AFA2] mb-2">
                  Toca para apilar o retirar ingredientes en vivo
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUILDER_TOPPINGS.map((topping) => {
                    const selected = selection.toppings.includes(topping.id);
                    return (
                      <OptionTile
                        key={topping.id}
                        label={topping.label}
                        detail={topping.detail}
                        priceText={`+${formatUSD(topping.price)}`}
                        selected={selected}
                        disabled={phase !== 'building'}
                        onClick={() => handleToggleTopping(topping.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'salsas' && (
              <div>
                <p className="text-[11px] text-[#B8AFA2] mb-2">
                  Salsas criollas incluidas · Máx. {MAX_BUILDER_SAUCES} en bandeja ({selection.sauces.length}/{MAX_BUILDER_SAUCES})
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BUILDER_SAUCES.map((sauce) => {
                    const selected = selection.sauces.includes(sauce.id);
                    return (
                      <OptionTile
                        key={sauce.id}
                        label={sauce.label}
                        detail={sauce.detail}
                        priceText="Incluida"
                        accentDot={sauce.accentColor}
                        selected={selected}
                        disabled={phase !== 'building'}
                        onClick={() => handleToggleSauce(sauce.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* C) BOTÓN DE ACCIÓN INFERIOR — 15% alto */}
        <div className="relative h-[15%] shrink-0 px-4 bg-[#0A0908] border-t border-white/[0.08] flex flex-col justify-center pb-safe">
          {/* Animated micro-badge (+$X.XX / -$X.XX) */}
          {priceDelta && (
            <span
              ref={deltaBadgeRef}
              key={priceDelta.id}
              aria-live="polite"
              className={`pointer-events-none absolute -top-3.5 right-6 z-40 px-2.5 py-0.5 rounded-full text-xs font-extrabold tabular-nums shadow-[0_6px_16px_rgba(0,0,0,0.6)] ${
                priceDelta.amount >= 0
                  ? 'bg-[#F59E0B] text-[#0A0908]'
                  : 'bg-[#161412] border border-[#F59E0B]/50 text-[#FEF3C7]'
              }`}
            >
              {priceDelta.amount >= 0
                ? `+${formatUSD(priceDelta.amount)}`
                : `-${formatUSD(Math.abs(priceDelta.amount))}`}
            </span>
          )}

          {phase === 'building' && (
            <div className="space-y-1">
              {!canConfirm && (
                <p className="text-[11px] text-[#F59E0B] text-center font-medium">
                  Selecciona al menos 1 carne en la pestaña Carne
                </p>
              )}
              <button
                type="button"
                disabled={!canConfirm}
                onClick={handleConfirmBurger}
                className="w-full min-h-[50px] px-5 py-2.5 rounded-2xl bg-[#F59E0B] text-[#0A0908] font-bold flex items-center justify-between gap-3 hover:bg-[#FBBF24] active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer shadow-[0_10px_28px_rgba(245,158,11,0.28)]"
              >
                <span className="text-sm font-extrabold tracking-tight">
                  Agregar al pedido
                </span>
                <span className="font-display text-2xl font-extrabold uppercase tracking-[0.03em] tabular-nums leading-none">
                  {formatUSD(totalPrice)}
                </span>
              </button>
            </div>
          )}

          {phase === 'grilling' && (
            <button
              type="button"
              disabled
              className="w-full min-h-[50px] px-5 py-2.5 rounded-2xl bg-[#D97706] text-[#0A0908] text-sm font-extrabold flex items-center justify-center gap-2 cursor-wait"
            >
              <Flame className="w-4 h-4 animate-ember-pulse" aria-hidden="true" />
              <span>Saliendo de la plancha...</span>
            </button>
          )}

          {phase === 'ready' && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleBuildAnother}
                className="min-h-[48px] px-3.5 py-2.5 rounded-2xl bg-[#161412] border border-white/[0.12] text-[#FEF3C7] text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:border-[#F59E0B]/50 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>Armar otra</span>
              </button>

              <button
                type="button"
                onClick={onViewOrder}
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#F59E0B] text-[#0A0908] text-sm font-extrabold inline-flex items-center justify-center gap-2 hover:bg-[#FBBF24] active:scale-[0.98] transition-all cursor-pointer shadow-[0_10px_28px_rgba(245,158,11,0.3)]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver pedido</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

interface OptionTileProps {
  label: string;
  detail: string;
  priceText: string;
  selected: boolean;
  disabled: boolean;
  accentDot?: string;
  onClick: () => void;
}

function OptionTile({
  label,
  detail,
  priceText,
  selected,
  disabled,
  accentDot,
  onClick,
}: OptionTileProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[60px] px-3 py-2 rounded-xl border text-left flex flex-col justify-between gap-1 transition-all cursor-pointer active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed ${
        selected
          ? 'bg-[#F59E0B]/14 border-[#F59E0B]/75 text-[#FEF3C7] shadow-[0_4px_14px_rgba(245,158,11,0.12)]'
          : 'bg-[#0A0908]/75 border-white/[0.08] text-[#FEF3C7] hover:border-white/[0.2]'
      }`}
    >
      <div className="flex items-start justify-between gap-2 w-full">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold leading-tight">
          {accentDot && (
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/30"
              style={{ backgroundColor: accentDot }}
              aria-hidden="true"
            />
          )}
          <span>{label}</span>
        </span>
        <span
          className={`w-4 h-4 rounded-[5px] flex items-center justify-center border shrink-0 transition-colors ${
            selected
              ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0A0908]'
              : 'border-[#FEF3C7]/25'
          }`}
        >
          {selected && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
        </span>
      </div>

      <div className="flex items-center justify-between gap-1.5 w-full">
        <span className="text-[10px] text-[#B8AFA2] leading-tight truncate">
          {detail}
        </span>
        <span className="text-[11px] font-bold text-[#F59E0B] tabular-nums shrink-0">
          {priceText}
        </span>
      </div>
    </button>
  );
}
