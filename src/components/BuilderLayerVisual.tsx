import { useEffect, useState } from 'react';
import { BuilderLayerVisualId, BuilderSauceId } from '../types/order';

interface BuilderLayerVisualProps {
  visualId: BuilderLayerVisualId;
  imageUrl: string;
  alt: string;
  className?: string;
}

/**
 * Renders the real 800x600 transparent PNG layer when present in public/assets/builder/...,
 * and falls back automatically on onError to a perspective 3/4 SVG illustration in the exact
 * same 800x600 (4:3) coordinate system so GSAP stacking works identically.
 */
export function BuilderLayerVisual({
  visualId,
  imageUrl,
  alt,
  className = 'w-full h-full',
}: BuilderLayerVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (!imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        draggable={false}
        onError={() => setImgFailed(true)}
        className={`${className} object-contain select-none pointer-events-none drop-shadow-[0_10px_14px_rgba(0,0,0,0.48)]`}
      />
    );
  }

  return (
    <div
      className={`${className} flex items-center justify-center select-none pointer-events-none`}
      aria-hidden="true"
    >
      <PerspectiveLayerSvg visualId={visualId} />
    </div>
  );
}

interface BuilderSauceVisualProps {
  sauceId: BuilderSauceId;
  imageUrl: string;
  label: string;
  accentColor: string;
}

export function BuilderSauceVisual({
  sauceId,
  imageUrl,
  label,
  accentColor,
}: BuilderSauceVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (!imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={`Envase de salsa ${label}`}
        draggable={false}
        onError={() => setImgFailed(true)}
        className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_8px_12px_rgba(0,0,0,0.65)]"
      />
    );
  }

  const garnishColor =
    sauceId === 'ajo'
      ? '#65A30D'
      : sauceId === 'guasacaca'
        ? '#DCFCE7'
        : sauceId === 'tartara'
          ? '#4D7C0F'
          : sauceId === 'maiz'
            ? '#F59E0B'
            : '#FEF3C7';

  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      className="w-full h-full drop-shadow-[0_8px_10px_rgba(0,0,0,0.65)]"
      aria-hidden="true"
    >
      {/* Contact shadow */}
      <ellipse cx="60" cy="79" rx="34" ry="8" fill="#000000" opacity="0.58" />
      {/* Matte black ceramic ramekin body */}
      <path
        d="M24 44C24 44 29 73 36 77C43 81 77 81 84 77C91 73 96 44 96 44H24Z"
        fill="#1B1816"
        stroke="#3A332D"
        strokeWidth="2"
      />
      {/* Ceramic rim highlight */}
      <ellipse
        cx="60"
        cy="44"
        rx="36"
        ry="13"
        fill="#27221E"
        stroke="#574E45"
        strokeWidth="2"
      />
      {/* Sauce fill */}
      <ellipse cx="60" cy="44" rx="31" ry="10.2" fill={accentColor} />
      {/* Swirl sheen */}
      <path
        d="M42 44C47 39 58 38 66 41C73 43.5 67 48.5 57 48C50 47.6 46 45.2 52 43"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Garnish flecks */}
      <circle cx="51" cy="42" r="1.7" fill={garnishColor} />
      <circle cx="64" cy="46" r="1.9" fill={garnishColor} />
      <circle cx="71" cy="42" r="1.5" fill={garnishColor} />
      <circle cx="58" cy="44" r="1.4" fill={garnishColor} />
    </svg>
  );
}

function PerspectiveLayerSvg({ visualId }: { visualId: BuilderLayerVisualId }) {
  switch (visualId) {
    case 'tray-dark':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Ambient ground shadow */}
          <ellipse cx="400" cy="472" rx="330" ry="72" fill="#000000" opacity="0.72" />
          {/* Forged iron tray outer rim */}
          <ellipse
            cx="400"
            cy="452"
            rx="322"
            ry="68"
            fill="#1A1715"
            stroke="#3B332C"
            strokeWidth="5"
          />
          {/* Inner recessed iron bed */}
          <ellipse
            cx="400"
            cy="446"
            rx="286"
            ry="54"
            fill="#100E0D"
            stroke="#F59E0B"
            strokeOpacity="0.18"
            strokeWidth="2.5"
          />
          {/* Subtle warm top-left rim sheen */}
          <path
            d="M140 434C195 398 310 388 430 392"
            stroke="#FEF3C7"
            strokeOpacity="0.16"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Contact shadow directly under burger */}
          <ellipse cx="400" cy="448" rx="196" ry="38" fill="#000000" opacity="0.65" />
        </svg>
      );

    case 'bun-brioche-bottom':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="briocheBottomSide" x1="210" y1="360" x2="590" y2="455" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="0.55" stopColor="#B45309" />
              <stop offset="1" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <path
            d="M214 388H586V416C586 446 508 466 400 466C292 466 214 446 214 416V388Z"
            fill="url(#briocheBottomSide)"
            stroke="#92400E"
            strokeWidth="4"
          />
          {/* Butter-toasted cut surface */}
          <ellipse
            cx="400"
            cy="388"
            rx="186"
            ry="44"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="4"
          />
          <ellipse cx="400" cy="388" rx="158" ry="32" fill="#F59E0B" opacity="0.32" />
        </svg>
      );

    case 'bun-brioche-top':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <defs>
            <radialGradient id="briocheDome" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(340 278) rotate(24) scale(235 160)">
              <stop stopColor="#FBBF24" />
              <stop offset="0.48" stopColor="#D97706" />
              <stop offset="1" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <path
            d="M206 382C206 278 292 222 400 222C508 222 594 278 594 382C594 410 508 428 400 428C292 428 206 410 206 382Z"
            fill="url(#briocheDome)"
            stroke="#92400E"
            strokeWidth="4"
          />
          {/* Glossy butter highlight */}
          <path
            d="M276 296C312 254 374 242 436 250"
            stroke="#FEF3C7"
            strokeOpacity="0.45"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Sesame seeds */}
          <ellipse cx="320" cy="285" rx="9" ry="4.5" transform="rotate(-18 320 285)" fill="#FEF3C7" />
          <ellipse cx="378" cy="260" rx="9" ry="4.5" transform="rotate(-6 378 260)" fill="#FEF3C7" />
          <ellipse cx="440" cy="266" rx="9" ry="4.5" transform="rotate(14 440 266)" fill="#FEF3C7" />
          <ellipse cx="496" cy="296" rx="9" ry="4.5" transform="rotate(24 496 296)" fill="#FEF3C7" />
          <ellipse cx="352" cy="316" rx="8.5" ry="4" transform="rotate(-10 352 316)" fill="#FEF3C7" />
          <ellipse cx="422" cy="308" rx="8.5" ry="4" transform="rotate(8 422 308)" fill="#FEF3C7" />
          <ellipse cx="476" cy="336" rx="8" ry="4" transform="rotate(18 476 336)" fill="#FEF3C7" />
          <ellipse cx="294" cy="336" rx="8" ry="4" transform="rotate(-22 294 336)" fill="#FEF3C7" />
        </svg>
      );

    case 'bun-oregano-bottom':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <path
            d="M214 388H586V416C586 446 508 466 400 466C292 466 214 446 214 416V388Z"
            fill="#A16207"
            stroke="#713F12"
            strokeWidth="4"
          />
          <ellipse cx="400" cy="388" rx="186" ry="44" fill="#FEF08A" stroke="#CA8A04" strokeWidth="4" />
          {/* Oregano flecks along crust */}
          <circle cx="268" cy="430" r="3.5" fill="#3F6212" />
          <circle cx="332" cy="446" r="4" fill="#3F6212" />
          <circle cx="448" cy="448" r="3.5" fill="#3F6212" />
          <circle cx="520" cy="434" r="4" fill="#3F6212" />
        </svg>
      );

    case 'bun-oregano-top':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <defs>
            <radialGradient id="oreganoDome" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(340 278) rotate(24) scale(235 160)">
              <stop stopColor="#EAB308" />
              <stop offset="0.52" stopColor="#A16207" />
              <stop offset="1" stopColor="#713F12" />
            </radialGradient>
          </defs>
          <path
            d="M206 382C206 278 292 222 400 222C508 222 594 278 594 382C594 410 508 428 400 428C292 428 206 410 206 382Z"
            fill="url(#oreganoDome)"
            stroke="#713F12"
            strokeWidth="4"
          />
          {/* Parmesan crust patches */}
          <path
            d="M294 288C344 252 444 250 502 288"
            stroke="#FEF08A"
            strokeOpacity="0.4"
            strokeWidth="18"
            strokeDasharray="16 14"
            strokeLinecap="round"
          />
          {/* Dried oregano herbs */}
          {[
            [308, 294], [354, 268], [396, 256], [446, 270], [492, 302],
            [334, 326], [388, 304], [434, 322], [472, 344], [286, 344],
            [412, 282], [362, 348],
          ].map(([cx, cy], idx) => (
            <ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="6.5"
              ry="3.2"
              transform={`rotate(${(idx * 37) % 180} ${cx} ${cy})`}
              fill="#365314"
            />
          ))}
        </svg>
      );

    case 'bun-lechuga-bottom':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <path
            d="M188 394C198 362 252 346 312 356C346 340 444 340 486 356C548 346 604 364 612 396C618 424 552 464 400 464C248 464 182 426 188 394Z"
            fill="#4D7C0F"
            stroke="#84CC16"
            strokeWidth="5"
          />
          <path
            d="M226 392C274 374 334 384 400 376C466 384 526 374 574 392C540 424 472 440 400 440C328 440 260 424 226 392Z"
            fill="#65A30D"
          />
          <path d="M270 402L400 426L530 402" stroke="#D9F99D" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'bun-lechuga-top':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <path
            d="M192 384C198 296 276 244 400 244C524 244 602 296 608 384C578 416 516 408 476 420C436 404 364 404 324 420C284 408 222 416 192 384Z"
            fill="#65A30D"
            stroke="#A3E635"
            strokeWidth="5"
          />
          <path
            d="M254 318C302 278 362 268 418 274M400 266C456 278 510 302 548 342"
            stroke="#ECFCCB"
            strokeOpacity="0.42"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'patty-carne-180g':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="beefSide" x1="200" y1="350" x2="600" y2="435" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5C2611" />
              <stop offset="0.5" stopColor="#3B170A" />
              <stop offset="1" stopColor="#260E06" />
            </linearGradient>
          </defs>
          <path
            d="M200 368H600V408C600 440 510 460 400 460C290 460 200 440 200 408V368Z"
            fill="url(#beefSide)"
            stroke="#220C05"
            strokeWidth="4"
          />
          <ellipse cx="400" cy="368" rx="200" ry="48" fill="#4A1E0D" stroke="#6E3016" strokeWidth="4" />
          {/* Cast-iron sear marks */}
          <path
            d="M266 368L322 338M338 386L424 334M426 392L512 344M502 384L552 356"
            stroke="#1C0904"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Juicy sheen */}
          <path d="M276 350C328 334 398 332 456 340" stroke="#F59E0B" strokeOpacity="0.22" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'patty-smash':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Irregular lacy crispy smashed patty */}
          <path
            d="M174 392C180 356 248 334 332 332C402 326 488 330 562 348C618 360 632 384 622 406C610 434 532 452 414 452C290 454 168 430 174 392Z"
            fill="#3B170B"
            stroke="#220A04"
            strokeWidth="4"
          />
          <path
            d="M196 382C220 348 308 334 402 334C504 334 584 352 604 382C584 414 504 430 402 430C302 430 220 412 196 382Z"
            fill="#55220F"
          />
          {/* Crisp dark caramelized crust speckles */}
          <path
            d="M236 376C282 362 348 358 416 364M460 368C512 372 552 382 574 392"
            stroke="#1F0A04"
            strokeWidth="8"
            strokeDasharray="18 14"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'patty-pollo-crispy':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="chickenCrisp" x1="204" y1="340" x2="596" y2="450" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="0.55" stopColor="#D97706" />
              <stop offset="1" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <path
            d="M198 388C200 348 278 326 402 328C524 330 600 352 602 390C604 432 522 458 400 458C276 458 196 430 198 388Z"
            fill="url(#chickenCrisp)"
            stroke="#78350F"
            strokeWidth="5"
          />
          {/* Crunchy breading texture ridges */}
          <path
            d="M248 372C272 356 298 370 326 356C354 342 382 364 414 352C446 340 478 366 512 356C538 348 556 364 568 378"
            stroke="#FEF3C7"
            strokeOpacity="0.45"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M264 408C302 394 346 412 392 400C438 388 484 412 532 400"
            stroke="#78350F"
            strokeOpacity="0.55"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cheese-cheddar':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <path
            d="M198 364L400 330L602 364L568 416C554 436 534 422 508 416L412 448C398 454 384 446 368 430L286 414C256 426 232 426 220 404L198 364Z"
            fill="#F59E0B"
            stroke="#D97706"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M250 364L400 344L546 366"
            stroke="#FEF3C7"
            strokeOpacity="0.45"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cheese-queso-mano':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Thick soft white Venezuelan queso de mano disc */}
          <path
            d="M204 382C204 348 292 328 400 328C508 328 596 348 596 382C596 416 510 442 400 442C290 442 204 416 204 382Z"
            fill="#FEFCE8"
            stroke="#E7E0D5"
            strokeWidth="4"
          />
          <path
            d="M236 378C276 356 342 350 416 352C488 354 544 366 566 384"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M258 404C316 422 486 422 544 402"
            stroke="#D6CFC4"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cheese-queso-amarillo':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          <path
            d="M206 364L400 332L594 364L560 412L420 442L242 412L206 364Z"
            fill="#FACC15"
            stroke="#CA8A04"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M266 366L400 348L532 368" stroke="#FEF9C3" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'topping-tocineta':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Three wavy crispy smoked bacon strips */}
          <path
            d="M212 372C264 348 320 384 378 360C436 336 496 374 562 350L578 378C510 404 446 368 386 392C326 416 268 380 222 400L212 372Z"
            fill="#9A3412"
            stroke="#431407"
            strokeWidth="3.5"
          />
          <path
            d="M224 384C272 364 324 396 382 374C440 352 496 386 558 364"
            stroke="#FDBA74"
            strokeOpacity="0.72"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M236 406C296 384 358 420 426 396C488 374 540 404 592 388L600 414C542 432 486 402 426 424C358 448 292 414 238 430L236 406Z"
            fill="#7C2D12"
            stroke="#431407"
            strokeWidth="3.5"
          />
          <path
            d="M250 416C306 398 364 430 428 408C486 388 538 416 584 402"
            stroke="#FED7AA"
            strokeOpacity="0.65"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'topping-huevo':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Egg white with crispy golden-brown lace edges */}
          <path
            d="M218 394C214 356 276 334 356 336C414 326 498 332 552 356C596 376 592 414 540 428C478 444 374 446 292 434C240 426 220 414 218 394Z"
            fill="#FFFBEB"
            stroke="#D97706"
            strokeWidth="4.5"
          />
          {/* Glossy golden yolk */}
          <ellipse cx="418" cy="378" rx="68" ry="34" fill="#F59E0B" stroke="#D97706" strokeWidth="3.5" />
          <ellipse cx="402" cy="368" rx="22" ry="9" fill="#FEF3C7" opacity="0.65" />
        </svg>
      );

    case 'topping-papitas':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Crisp nest of golden Venezuelan shoestring potato sticks */}
          <ellipse cx="400" cy="390" rx="184" ry="36" fill="#B45309" opacity="0.45" />
          {[
            [224, 396, 304, 356], [248, 412, 344, 360], [278, 368, 382, 414],
            [302, 418, 416, 354], [336, 356, 446, 416], [368, 420, 480, 356],
            [404, 358, 514, 414], [442, 418, 546, 358], [480, 364, 574, 404],
            [236, 382, 336, 398], [318, 388, 434, 378], [418, 382, 544, 394],
            [268, 402, 372, 382], [386, 404, 498, 380], [462, 402, 566, 378],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={idx % 3 === 0 ? '#FEF08A' : idx % 2 === 0 ? '#FBBF24' : '#F59E0B'}
              strokeWidth="8.5"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );

    case 'topping-aguacate':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Fanned ripe avocado slices */}
          {[
            { cx: 286, cy: 386, rot: -18 },
            { cx: 344, cy: 374, rot: -8 },
            { cx: 404, cy: 372, rot: 2 },
            { cx: 462, cy: 376, rot: 12 },
            { cx: 516, cy: 388, rot: 22 },
          ].map((s, idx) => (
            <g key={idx} transform={`rotate(${s.rot} ${s.cx} ${s.cy})`}>
              <ellipse
                cx={s.cx}
                cy={s.cy}
                rx="66"
                ry="26"
                fill="#84CC16"
                stroke="#365314"
                strokeWidth="5"
              />
              <ellipse cx={s.cx} cy={s.cy - 2} rx="46" ry="15" fill="#BEF264" />
            </g>
          ))}
        </svg>
      );

    case 'topping-tomate':
      return (
        <svg viewBox="0 0 800 600" fill="none" className="w-full h-full">
          {/* Two overlapping thick ripe tomato slices */}
          <g>
            <ellipse cx="332" cy="388" rx="116" ry="38" fill="#DC2626" stroke="#991B1B" strokeWidth="5" />
            <ellipse cx="332" cy="385" rx="92" ry="26" fill="#EF4444" />
            <ellipse cx="300" cy="385" rx="22" ry="9" fill="#FCA5A5" opacity="0.55" />
            <ellipse cx="364" cy="385" rx="22" ry="9" fill="#FCA5A5" opacity="0.55" />
          </g>
          <g>
            <ellipse cx="468" cy="384" rx="116" ry="38" fill="#DC2626" stroke="#991B1B" strokeWidth="5" />
            <ellipse cx="468" cy="381" rx="92" ry="26" fill="#EF4444" />
            <ellipse cx="436" cy="381" rx="22" ry="9" fill="#FCA5A5" opacity="0.55" />
            <ellipse cx="500" cy="381" rx="22" ry="9" fill="#FCA5A5" opacity="0.55" />
          </g>
        </svg>
      );

    default:
      return null;
  }
}
