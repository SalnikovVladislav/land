/**
 * DecorativeLayer — строительная тематика по бокам страницы.
 * absolute z-0, выглядывает из-за краёв main (z-[1]).
 */

/* ═══════════════ SVG-формы ═══════════════ */

function HardHat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* купол */}
      <path d="M12 62 Q8 18 60 10 Q112 18 108 62Z" fill="currentColor" />
      {/* козырёк */}
      <rect x="2" y="58" width="116" height="14" rx="7" fill="currentColor" />
      {/* полоса */}
      <path d="M14 44 Q60 36 106 44" stroke="white" strokeWidth="4" strokeOpacity="0.35" fill="none" strokeLinecap="round" />
      {/* вентиляция */}
      <rect x="52" y="14" width="16" height="6" rx="3" fill="white" opacity="0.25" />
    </svg>
  );
}

function Hammer({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 160" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* рукоять */}
      <rect x="32" y="60" width="16" height="96" rx="7" fill="currentColor" />
      {/* бойок */}
      <rect x="10" y="10" width="60" height="54" rx="8" fill="currentColor" />
      {/* фаска */}
      <rect x="10" y="10" width="60" height="14" rx="8" fill="white" opacity="0.2" />
      {/* скос бойка */}
      <path d="M52 64 L70 64 L70 50Z" fill="currentColor" />
    </svg>
  );
}

function Gear({ className }: { className?: string }) {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {teeth.map((angle) => (
        <rect
          key={angle}
          x="42" y="2" width="16" height="20" rx="3"
          fill="currentColor"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="32" fill="currentColor" />
      <circle cx="50" cy="50" r="14" fill="white" opacity="0.3" />
      <circle cx="50" cy="50" r="6"  fill="white" opacity="0.5" />
    </svg>
  );
}

function BrickWall({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* ряд 1 */}
      <rect x="2"  y="2"  width="62" height="26" rx="3" fill="currentColor" />
      <rect x="70" y="2"  width="68" height="26" rx="3" fill="currentColor" />
      {/* ряд 2 */}
      <rect x="2"  y="34" width="32" height="26" rx="3" fill="currentColor" />
      <rect x="40" y="34" width="60" height="26" rx="3" fill="currentColor" />
      <rect x="106" y="34" width="32" height="26" rx="3" fill="currentColor" />
      {/* ряд 3 */}
      <rect x="2"  y="66" width="66" height="26" rx="3" fill="currentColor" />
      <rect x="74" y="66" width="64" height="26" rx="3" fill="currentColor" />
      {/* растворные швы */}
      <line x1="2" y1="30"  x2="138" y2="30"  stroke="white" strokeWidth="2" strokeOpacity="0.2" />
      <line x1="2" y1="62"  x2="138" y2="62"  stroke="white" strokeWidth="2" strokeOpacity="0.2" />
    </svg>
  );
}

function Trowel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* лезвие */}
      <path d="M35 90 L6 22 Q6 6 20 6 L50 6 Q64 6 64 22 L35 90Z" fill="currentColor" />
      {/* блеск лезвия */}
      <path d="M35 90 L22 40 Q22 18 30 12" stroke="white" strokeWidth="2.5" strokeOpacity="0.25" fill="none" strokeLinecap="round" />
      {/* рукоять */}
      <rect x="28" y="88" width="14" height="44" rx="6" fill="currentColor" />
      {/* упор */}
      <rect x="22" y="84" width="26" height="10" rx="4" fill="currentColor" />
    </svg>
  );
}

function Wrench({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* рукоять */}
      <rect x="22" y="60" width="16" height="118" rx="7" fill="currentColor" />
      {/* головка — внешний контур */}
      <path d="M8 12 Q8 0 30 0 Q52 0 52 12 L52 50 L40 50 L40 24 Q40 16 30 16 Q20 16 20 24 L20 50 L8 50Z"
        fill="currentColor" />
      {/* паз головки */}
      <rect x="24" y="16" width="12" height="34" rx="3" fill="white" opacity="0.25" />
    </svg>
  );
}

function Ruler({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 44" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* тело */}
      <rect x="2" y="2" width="176" height="40" rx="6" fill="currentColor" />
      {/* деления */}
      {Array.from({ length: 18 }, (_, i) => i).map((i) => (
        <line
          key={i}
          x1={14 + i * 10} y1="26"
          x2={14 + i * 10} y2={i % 5 === 0 ? 10 : 18}
          stroke="white" strokeWidth="2" strokeOpacity="0.4"
        />
      ))}
      {/* отверстие */}
      <circle cx="20" cy="14" r="5" fill="white" opacity="0.25" />
    </svg>
  );
}

function Cone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* конус */}
      <path d="M45 4 L80 90 Q80 98 45 98 Q10 98 10 90 Z" fill="currentColor" />
      {/* полосы */}
      <path d="M23 56 Q45 50 67 56" stroke="white" strokeWidth="5" strokeOpacity="0.35" fill="none" strokeLinecap="round" />
      <path d="M16 76 Q45 68 74 76" stroke="white" strokeWidth="5" strokeOpacity="0.35" fill="none" strokeLinecap="round" />
      {/* основание */}
      <rect x="2" y="94" width="86" height="12" rx="6" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

/* ═══════════════ Компонент ═══════════════ */

export default function DecorativeLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[-1]" aria-hidden="true">

      {/* ══════ ЛЕВЫЙ БОРТ ══════ */}

        {/*<div className="animate-tilt-rock absolute -left-24 top-[3%]"*/}
        {/*     style={{ color: '#ff9f1a', opacity: 0.26, animationDuration: '6s' }}>*/}
        {/*    <Hammer className="h-44 w-24" />*/}
        {/*</div>*/}

      <div className="animate-spin-slow absolute -left-10 top-[5.7%]"
        style={{ color: '#ff8c00', opacity: 0.22, animationDuration: '20s' }}>
        <Gear className="h-44 w-44" />
      </div>

      {/*<div className="animate-pulse-scale absolute -left-10 top-[36%]"*/}
      {/*  style={{ color: '#ffb84d', opacity: 0.22, animationDuration: '6s', animationDelay: '1s' }}>*/}
      {/*  <BrickWall className="h-28 w-48" />*/}
      {/*</div>*/}

      <div className="animate-tilt-rock absolute -left-10 top-[54%]"
        style={{ color: '#ff9f1a', opacity: 0.26, animationDuration: '7s', animationDelay: '2s' }}>
        <Trowel className="h-48 w-24" />
      </div>

      <div className="animate-bob absolute -left-10 top-[73.45%]"
        style={{ color: '#ff8c00', opacity: 0.24, transform: 'rotate(-12deg)', animationDuration: '6s', animationDelay: '0.5s' }}>
        <Ruler className="h-14 w-52" />
      </div>



      {/* ══════ ПРАВЫЙ БОРТ ══════ */}

      <div className="animate-bob absolute -right-32 top-[0%]"
           style={{ color: '#ff9f1a', opacity: 0.28, animationDuration: '5s' }}>
          <BrickWall className="h-40 w-48" />
      </div>

      {/*<div className="animate-bob absolute -right-20 top-[20%]"*/}
      {/*  style={{ color: '#ff8c00', opacity: 0.25, animationDuration: '5.5s', animationDelay: '1s' }}>*/}
      {/*  <Cone className="h-40 w-36" />*/}
      {/*</div>*/}

      {/*<div className="animate-tilt-rock absolute -right-20 top-[38%]"*/}
      {/*  style={{ color: '#ffb84d', opacity: 0.24, animationDuration: '8s', animationDelay: '2s' }}>*/}
      {/*  <Wrench className="h-52 w-20" />*/}
      {/*</div>*/}
      <div className="animate-spin-slow absolute -right-12 top-[84.5%]"
           style={{ color: '#ffb84d', opacity: 0.24, animationDuration: '14s', animationDelay: '3s' }}>
          <Gear className="h-32 w-32" />
      </div>

      <div className="animate-pulse-scale absolute -right-32 top-[63%]"
        style={{ color: '#ff9f1a', opacity: 0.22, animationDuration: '7s', animationDelay: '3s' }}>
        <BrickWall className="h-28 w-48" />
      </div>

      {/*<div className="animate-bob absolute -right-20 top-[83.7%]"*/}
      {/*  style={{ color: '#ff8c00', opacity: 0.27, animationDuration: '4.5s', animationDelay: '1.5s' }}>*/}
      {/*  <HardHat className="h-36 w-44" />*/}
      {/*</div>*/}

      {/*<div className="animate-leaf-float absolute -right-20 top-[89%]"*/}
      {/*  style={{ color: '#ffb84d', opacity: 0.22, transform: 'rotate(10deg)', animationDuration: '9s' }}>*/}
      {/*  <Ruler className="h-12 w-48" />*/}
      {/*</div>*/}

    </div>
  );
}
