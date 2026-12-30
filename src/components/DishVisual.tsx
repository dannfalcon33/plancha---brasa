import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { MenuItem } from '../types/order';

interface DishVisualProps {
  item: MenuItem;
  size?: 'card' | 'sheet' | 'thumb';
  /** Skip attempting item.imageUrl (used when parent already handled primary onError) */
  useFallbackOnly?: boolean;
}

export function DishVisual({
  item,
  size = 'card',
  useFallbackOnly = false,
}: DishVisualProps) {
  const [primaryFailed, setPrimaryFailed] = useState(useFallbackOnly);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  useEffect(() => {
    setPrimaryFailed(useFallbackOnly);
    setFallbackFailed(false);
  }, [item.id, item.imageUrl, useFallbackOnly]);

  const dims =
    size === 'thumb'
      ? 'w-12 h-12 shrink-0 rounded-lg'
      : size === 'card'
        ? 'w-24 h-24 shrink-0 rounded-xl'
        : 'w-full h-44 rounded-t-2xl';

  const activeSrc = !primaryFailed
    ? item.imageUrl
    : !fallbackFailed && item.fallbackImageUrl
      ? item.fallbackImageUrl
      : null;

  if (activeSrc) {
    const isFallbackPhoto = primaryFailed && activeSrc === item.fallbackImageUrl;
    const zoomClass = isFallbackPhoto
      ? item.id === 'doble-plancha'
        ? 'scale-[1.45]'
        : item.id === 'callejera-clasica'
          ? 'scale-[1.75]'
          : 'scale-[1.42]'
      : '';

    return (
      <div
        className={`relative overflow-hidden bg-[#0A0908] border border-white/[0.08] ${dims}`}
      >
        <img
          src={activeSrc}
          alt={item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onError={() => {
            if (!primaryFailed) {
              setPrimaryFailed(true);
            } else {
              setFallbackFailed(true);
            }
          }}
          className={`w-full h-full object-cover ${item.imageFocus ?? 'object-center'} ${zoomClass} transition-transform duration-300 select-none`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/75 via-[#0A0908]/15 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#1F1A15] via-[#161412] to-[#0A0908] border border-white/[0.08] flex items-center justify-center ${dims}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 65%, rgba(245, 158, 11, 0.24), transparent 65%)',
        }}
      />
      <CustomDishArt kind={item.customVisual} size={size} />
    </div>
  );
}

function CustomDishArt({
  kind,
  size,
}: {
  kind?: MenuItem['customVisual'];
  size: 'card' | 'sheet' | 'thumb';
}) {
  const svgClass =
    size === 'thumb' ? 'w-9 h-9' : size === 'card' ? 'w-16 h-16' : 'w-28 h-28';

  switch (kind) {
    case 'burger':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="74" rx="32" ry="7" fill="#0A0908" opacity="0.72" />
          <path
            d="M20 62H76V65C76 69.5 71 72 64 72H32C25 72 20 69.5 20 65V62Z"
            fill="#92400E"
            stroke="#D97706"
            strokeWidth="1.6"
          />
          <rect x="17" y="51" width="62" height="11" rx="5.5" fill="#451A03" stroke="#92400E" strokeWidth="1.5" />
          <path
            d="M17 51H79L70 57L60 52L48 59L36 52L26 57L17 51Z"
            fill="#F59E0B"
          />
          <path
            d="M21 48C28 45 36 49 44 46C52 43 60 49 68 46C71 45 74 46 76 48"
            stroke="#65A30D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M19 44C19 29 31 21 48 21C65 21 77 29 77 44H19Z"
            fill="#B45309"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
          <ellipse cx="36" cy="31" rx="2.4" ry="1.3" transform="rotate(-18 36 31)" fill="#FEF3C7" />
          <ellipse cx="49" cy="27" rx="2.4" ry="1.3" fill="#FEF3C7" />
          <ellipse cx="61" cy="32" rx="2.4" ry="1.3" transform="rotate(16 61 32)" fill="#FEF3C7" />
        </svg>
      );

    case 'pepito':
    case 'pepito-lomito':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="70" rx="34" ry="8" fill="#0A0908" opacity="0.7" />
          <path
            d="M12 52C12 40 24 33 48 33C72 33 84 40 84 52V56C84 62 78 66 70 66H26C18 66 12 62 12 56V52Z"
            fill="#854D0E"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
          <path
            d="M15 51H81"
            stroke="#FEF3C7"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M19 49C26 42 35 47 43 43C51 39 59 47 67 43C72 41 76 44 79 49"
            stroke="#F59E0B"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M24 44L30 37M35 43L40 35M46 42L51 34M57 42L62 35M66 44L72 38"
            stroke="#FDE68A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 39C26 27 70 27 78 39"
            stroke="#D97706"
            strokeWidth="1.6"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'tequenos':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="74" rx="30" ry="7" fill="#0A0908" opacity="0.65" />
          <g transform="rotate(-18 34 52)">
            <rect x="22" y="24" width="16" height="44" rx="7" fill="#B45309" stroke="#FCD34D" strokeWidth="1.6" />
            <path d="M24 34L36 40M24 46L36 52M24 58L36 62" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="rotate(6 50 50)">
            <rect x="42" y="20" width="16" height="46" rx="7" fill="#D97706" stroke="#FEF3C7" strokeWidth="1.6" />
            <path d="M44 30L56 36M44 42L56 48M44 54L56 59" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="rotate(24 66 54)">
            <rect x="57" y="28" width="15" height="40" rx="7" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
            <path d="M59 38L70 43M59 49L70 54" stroke="#FBBF24" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <ellipse cx="69" cy="68" rx="13" ry="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
          <ellipse cx="69" cy="67" rx="8" ry="3" fill="#A3E635" opacity="0.6" />
        </svg>
      );

    case 'papas':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="74" rx="28" ry="6.5" fill="#0A0908" opacity="0.7" />
          <path d="M28 45L21 24M37 42L33 18M47 41L48 16M57 42L62 19M67 45L74 25" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M31 44L27 28M42 42L41 24M53 42L56 24M63 44L68 28" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <path d="M18 46H78L70 70C69 73 66 75 63 75H33C30 75 27 73 26 70L18 46Z" fill="#26211C" stroke="#D97706" strokeWidth="1.8" />
          <path d="M23 48C32 58 41 49 48 58C55 48 64 56 73 48" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <circle cx="38" cy="54" r="2.2" fill="#991B1B" />
          <circle cx="56" cy="52" r="2.2" fill="#991B1B" />
        </svg>
      );

    case 'papelon':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="78" rx="20" ry="5" fill="#0A0908" opacity="0.7" />
          <path d="M53 20L63 10" stroke="#FEF3C7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M30 24H66L60 72C59.5 75 56.5 77 53.5 77H42.5C39.5 77 36.5 75 36 72L30 24Z" fill="#78350F" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M32.5 34H63.5L59 71C58.6 73.5 56.5 75 54 75H42C39.5 75 37.4 73.5 37 71L32.5 34Z" fill="url(#papelonGrad)" />
          <rect x="39" y="38" width="9" height="9" rx="2" transform="rotate(14 39 38)" fill="#FEF3C7" opacity="0.35" />
          <rect x="51" y="47" width="9" height="9" rx="2" transform="rotate(-12 51 47)" fill="#FEF3C7" opacity="0.32" />
          <circle cx="64" cy="24" r="9" fill="#84CC16" stroke="#FEF3C7" strokeWidth="1.6" />
          <circle cx="64" cy="24" r="5" fill="#ECFCCB" opacity="0.65" />
          <defs>
            <linearGradient id="papelonGrad" x1="48" y1="34" x2="48" y2="75" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="1" stopColor="#451A03" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'malta':
      return (
        <svg viewBox="0 0 96 96" fill="none" className={`relative z-10 ${svgClass}`} aria-hidden="true">
          <ellipse cx="48" cy="79" rx="16" ry="4.5" fill="#0A0908" opacity="0.7" />
          <path
            d="M42 15H54V27C54 31 61 36 61 45V71C61 75 58 78 54 78H42C38 78 35 75 35 71V45C35 36 42 31 42 27V15Z"
            fill="#27180F"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
          <rect x="40" y="13" width="16" height="4" rx="1.5" fill="#F59E0B" />
          <rect x="37" y="46" width="22" height="17" rx="2" fill="#D97706" />
          <path d="M40 52H56M43 57H53" stroke="#0A0908" strokeWidth="2" strokeLinecap="round" />
          <path d="M41 37V44" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </svg>
      );

    default:
      return <Flame className="w-8 h-8 text-[#F59E0B]/70 relative z-10" aria-hidden="true" />;
  }
}
