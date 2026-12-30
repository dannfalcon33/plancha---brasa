import { useState } from 'react';

interface AboutHighlight {
  id: string;
  title: string;
  text: string;
  imageUrl: string;
}

const HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'plancha',
    title: 'Hierro bien caliente',
    text: 'Carne sellada al momento sobre plancha de hierro y pan brioche tostado en mantequilla.',
    imageUrl: '/assets/images/plancha.webp',
  },
  {
    id: 'presentacion',
    title: 'Toque de carrito',
    text: 'Lluvia generosa de papitas hilo extra crujientes, huevo a la plancha y queso de mano o cheddar.',
    imageUrl: '/assets/images/presentacion.webp',
  },
  {
    id: 'salsas',
    title: 'Salsas de la casa',
    text: 'Ajo cremosa, guasacaca fresca, tártara y maíz preparadas a diario como manda la tradición.',
    imageUrl: '/assets/images/salsas.webp',
  },
];

function AboutCard({ item }: { item: AboutHighlight }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      data-protected-media
      className="relative min-h-[168px] p-4 rounded-2xl overflow-hidden bg-[#161412] border border-white/[0.08] flex flex-col justify-end"
    >
      {!imgFailed && (
        <img
          src={item.imageUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/95 via-[#0A0908]/62 to-[#0A0908]/18"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.03em] leading-tight text-[#FEF3C7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          {item.title}
        </h3>
        <p className="mt-1 text-xs text-[#E7E0D5] leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
          {item.text}
        </p>
      </div>
    </article>
  );
}

export function AboutSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="about-heading"
      className="px-4 py-10 border-t border-white/[0.08] bg-[#0A0908]"
    >
      <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F59E0B] mb-1">
        Tradición callejera
      </p>
      <h2
        id="about-heading"
        className="font-display text-4xl font-extrabold uppercase tracking-[0.02em] leading-[0.95] text-[#FEF3C7]"
      >
        Estilo <span className="text-[#F59E0B]">Venezolano</span>
      </h2>

      <p className="mt-3 text-sm text-[#E7E0D5] leading-relaxed">
        En Venezuela, una buena hamburguesa no es minimalista: es abundante,
        caliente y hecha frente a ti en la plancha. En{' '}
        <span className="text-[#FEF3C7] font-semibold">Plancha &amp; Brasa</span>{' '}
        tomamos el alma de los clásicos carritos callejeros y la llevamos a otro
        nivel con ingredientes frescos, tocineta ahumada y salsas criollas sin
        escatimar.
      </p>

      <div className="mt-5 space-y-3">
        {HIGHLIGHTS.map((item) => (
          <AboutCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
