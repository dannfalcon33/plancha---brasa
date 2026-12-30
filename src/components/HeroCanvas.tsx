import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import {
  HERO_BURGER_ASSEMBLED,
  HERO_BURGER_EXPLODED,
  HERO_CALLOUTS,
  TOTAL_HERO_FRAMES,
} from '../data/menu';

gsap.registerPlugin(ScrollTrigger);

interface HeroCanvasProps {
  onOrderClick: () => void;
  hasCartItems?: boolean;
}

function padFrame(index: number): string {
  return String(index).padStart(3, '0');
}

function drawSafeCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  offsetY = 0,
  alpha = 1
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;

  const coverScale = Math.max(cw / iw, ch / ih);
  // Keep the entire burger (approx central 44% of 16:9 frame) comfortably inside narrow 9:16 screens
  const isPortrait = cw / ch < 0.78;
  const maxSafeBurgerWidthScale = cw / (iw * 0.48);
  const scale = isPortrait
    ? Math.min(coverScale, maxSafeBurgerWidthScale)
    : coverScale;

  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) / 2;
  const dy = (ch - dh) / 2 + offsetY;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();

  // Seamless dark blend on top & bottom edges when portrait safe-fit leaves headroom
  if (dy > 0) {
    const topFade = ctx.createLinearGradient(0, dy - 2, 0, dy + dh * 0.22);
    topFade.addColorStop(0, '#0A0908');
    topFade.addColorStop(1, 'rgba(10, 9, 8, 0)');
    ctx.fillStyle = topFade;
    ctx.fillRect(0, 0, cw, dy + dh * 0.22);
  }
  if (dy + dh < ch) {
    const bottomStart = dy + dh * 0.82;
    const bottomFade = ctx.createLinearGradient(0, bottomStart, 0, dy + dh + 2);
    bottomFade.addColorStop(0, 'rgba(10, 9, 8, 0)');
    bottomFade.addColorStop(1, '#0A0908');
    ctx.fillStyle = bottomFade;
    ctx.fillRect(0, bottomStart, cw, ch - bottomStart);
  }
}

export function HeroCanvas({ onOrderClick, hasCartItems = false }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [sequenceReady, setSequenceReady] = useState(false);

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_HERO_FRAMES).fill(null)
  );
  const fallbackRef = useRef<{
    assembled: HTMLImageElement | null;
    exploded: HTMLImageElement | null;
  }>({ assembled: null, exploded: null });
  const loadedCountRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(currentProgressRef.current);
    };

    const render = (progress: number) => {
      const rect = canvas.getBoundingClientRect();
      const cw = rect.width;
      const ch = rect.height;
      if (cw <= 0 || ch <= 0) return;

      ctx.fillStyle = '#0A0908';
      ctx.fillRect(0, 0, cw, ch);

      const p = Math.max(0, Math.min(1, progress));
      const frameIndex = Math.round(p * (TOTAL_HERO_FRAMES - 1));
      const frameImg = framesRef.current[frameIndex];

      // Find nearest loaded frame so scrubbing never flashes black
      let usableFrame: HTMLImageElement | null =
        frameImg && frameImg.complete && frameImg.naturalWidth > 0
          ? frameImg
          : null;

      if (!usableFrame && loadedCountRef.current > 0) {
        for (let offset = 1; offset < TOTAL_HERO_FRAMES; offset++) {
          const prev = framesRef.current[frameIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            usableFrame = prev;
            break;
          }
          const next = framesRef.current[frameIndex + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            usableFrame = next;
            break;
          }
        }
      }

      if (usableFrame && loadedCountRef.current >= 12) {
        // Gentle subtle downward parallax as layers expand upward
        drawSafeCover(ctx, usableFrame, cw, ch, p * -8, 1);
      } else {
        // Immediate high-res fallback using burger-1 and burger-2 crossfade + slight vertical shift
        const { assembled, exploded } = fallbackRef.current;
        const shiftY = (0.5 - p) * 14;
        if (assembled && assembled.complete && assembled.naturalWidth > 0) {
          drawSafeCover(ctx, assembled, cw, ch, shiftY, 1);
        }
        if (exploded && exploded.complete && exploded.naturalWidth > 0) {
          const mix = Math.max(0, Math.min(1, (p - 0.08) / 0.52));
          drawSafeCover(ctx, exploded, cw, ch, -shiftY * 0.65, mix);
        }
      }

      // Subtle atmospheric bottom/top vignette for text contrast (4.5:1+)
      const topScrim = ctx.createLinearGradient(0, 0, 0, ch * 0.24);
      topScrim.addColorStop(0, 'rgba(10, 9, 8, 0.78)');
      topScrim.addColorStop(1, 'rgba(10, 9, 8, 0)');
      ctx.fillStyle = topScrim;
      ctx.fillRect(0, 0, cw, ch * 0.24);

      const bottomScrim = ctx.createLinearGradient(0, ch * 0.72, 0, ch);
      bottomScrim.addColorStop(0, 'rgba(10, 9, 8, 0)');
      bottomScrim.addColorStop(1, 'rgba(10, 9, 8, 0.92)');
      ctx.fillStyle = bottomScrim;
      ctx.fillRect(0, ch * 0.72, cw, ch * 0.28);
    };

    const scheduleRender = (progress: number) => {
      currentProgressRef.current = progress;
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        render(currentProgressRef.current);
      });
    };

    // Load high-res fallback images immediately
    const img1 = new Image();
    img1.src = HERO_BURGER_ASSEMBLED;
    img1.onload = () => scheduleRender(currentProgressRef.current);
    fallbackRef.current.assembled = img1;

    const img2 = new Image();
    img2.src = HERO_BURGER_EXPLODED;
    img2.onload = () => scheduleRender(currentProgressRef.current);
    fallbackRef.current.exploded = img2;

    // Preload 72 WebP frames from /frames/frame_001.webp to frame_072.webp
    let cancelled = false;
    const loadFrame = (idx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `/frames/frame_${padFrame(idx + 1)}.webp`;
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        loadedCountRef.current += 1;
        if (loadedCountRef.current === 12) {
          setSequenceReady(true);
        }
        if (loadedCountRef.current <= 14 || Math.abs(idx - Math.round(currentProgressRef.current * (TOTAL_HERO_FRAMES - 1))) < 3) {
          scheduleRender(currentProgressRef.current);
        }
      };
      img.onerror = () => {
        // Fallback images automatically remain active if frames are absent
      };
    };

    // Prioritize keyframe anchors first for instant responsiveness, then fill the rest
    const priorityIndices = [0, 71, 35, 17, 53];
    priorityIndices.forEach(loadFrame);
    for (let i = 0; i < TOTAL_HERO_FRAMES; i++) {
      if (!priorityIndices.includes(i)) loadFrame(i);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctxGsap = gsap.context(() => {
      const triggerEl = containerRef.current;
      if (!triggerEl) return;

      const state = { progress: 0 };
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: prefersReduced ? true : 0.5,
          onUpdate: (self) => {
            scheduleRender(self.progress);
            setScrollProgress(self.progress);
          },
        },
      });
    }, containerRef);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', resizeCanvas);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      ctxGsap.revert();
    };
  }, []);

  const introOpacity = Math.max(0, 1 - scrollProgress / 0.14);

  return (
    <section
      ref={containerRef}
      aria-label="Anatomía de La Full Equipo"
      className="relative h-[300vh] w-full bg-[#0A0908]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#0A0908]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block"
          aria-label="Hamburguesa La Full Equipo desarmándose capa por capa en la plancha"
        />

        {/* Opening hero title block (fades smoothly once user begins scrolling) */}
        <div
          className="pointer-events-none absolute inset-x-0 top-16 z-20 px-5 text-center transition-opacity duration-200"
          style={{
            opacity: introOpacity,
            transform: `translateY(${-scrollProgress * 60}px)`,
          }}
        >
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#F59E0B] mb-1.5">
            Hecha a la plancha
          </p>
          <h1 className="font-display text-[3.1rem] leading-[0.88] font-extrabold uppercase tracking-[0.02em] text-[#FEF3C7] text-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            La Full Equipo
          </h1>
          <p className="mt-2 text-xs text-[#E7E0D5]/90 flex items-center justify-center gap-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            <span>Desliza para abrir cada capa</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
          </p>
        </div>

        {/* Minimal right-edge scroll depth indicator */}
        <div
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 z-20 h-32 w-[2px] rounded-full bg-[#FEF3C7]/15 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="w-full rounded-full bg-[#F59E0B] origin-top"
            style={{
              height: '100%',
              transform: `scaleY(${Math.max(0.06, scrollProgress)})`,
            }}
          />
        </div>

        {/* Progressive ingredient callouts in exact top-to-bottom order (15% to 90%) */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {HERO_CALLOUTS.map((callout, index) => {
            const visible = scrollProgress >= callout.threshold - 0.04;
            const localProgress = Math.max(
              0,
              Math.min(1, (scrollProgress - (callout.threshold - 0.05)) / 0.1)
            );
            const isActive =
              scrollProgress >= callout.threshold - 0.04 &&
              (index === HERO_CALLOUTS.length - 1 ||
                scrollProgress < HERO_CALLOUTS[index + 1].threshold - 0.04);

            return (
              <div
                key={callout.id}
                className={`absolute flex items-center transition-opacity duration-200 ${
                  callout.side === 'left'
                    ? 'left-3.5 flex-row'
                    : 'right-5 flex-row-reverse'
                }`}
                style={{
                  top: `${callout.topPercent}%`,
                  opacity: visible ? localProgress * (isActive ? 1 : 0.72) : 0,
                  transform: `translateY(${(1 - localProgress) * 10}px)`,
                }}
              >
                <div
                  className={`max-w-[175px] rounded-lg px-2.5 py-1.5 backdrop-blur-md border transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#161412]/90 border-[#F59E0B]/60 shadow-[0_8px_24px_rgba(0,0,0,0.65)]'
                      : 'bg-[#0A0908]/72 border-[#FEF3C7]/14'
                  }`}
                >
                  <p className="text-[11px] font-semibold leading-tight text-[#FEF3C7]">
                    {callout.label}
                  </p>
                  <p className="text-[10px] leading-tight text-[#B8AFA2] mt-0.5">
                    {callout.detail}
                  </p>
                </div>
                <div
                  className={`h-px w-5 transition-colors ${
                    isActive ? 'bg-[#F59E0B]' : 'bg-[#FEF3C7]/35'
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`h-1.5 w-1.5 rounded-full shrink-0 transition-colors ${
                    isActive ? 'bg-[#F59E0B]' : 'bg-[#FEF3C7]/55'
                  }`}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

        {/* Bottom hero bar: subtle scroll hint + primary CTA "Pedir ahora" */}
        <div
          className={`absolute inset-x-0 bottom-0 z-30 px-5 flex items-end justify-between gap-3 transition-transform duration-200 ${
            hasCartItems ? 'pb-24' : 'pb-safe'
          }`}
        >
          <div className="min-w-0">
            <p className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#FEF3C7] leading-none">
              La Full Equipo
            </p>
            <p className="text-xs text-[#B8AFA2] mt-1 tabular-nums">
              $9.50 · {sequenceReady ? 'Explora las capas' : 'Vista previa'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOrderClick}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F59E0B] text-[#0A0908] text-sm font-bold tracking-tight hover:bg-[#FBBF24] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-[0_8px_24px_rgba(245,158,11,0.28)]"
          >
            Pedir ahora
          </button>
        </div>
      </div>
    </section>
  );
}
