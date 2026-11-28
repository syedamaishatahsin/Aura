import type { MetalOption, VisualMotif } from '@/src/types/commerce';

interface AtelierVisualProps {
  motif: VisualMotif | 'hero-campaign' | 'atelier-story';
  metalTone?: MetalOption;
  view?: 'studio' | 'editorial' | 'detail';
  altText: string;
  className?: string;
}

function getMetalPalette(metal: MetalOption = '18k Gold Vermeil') {
  switch (metal) {
    case '14k Solid Gold':
      return {
        hi: '#F6E7BE',
        mid: '#D5B36E',
        shadow: '#947236',
        rim: '#FFF6DC',
        stoneTint: '#EBE3D5',
      };
    case '925 Sterling Silver':
      return {
        hi: '#FFFFFF',
        mid: '#CFCBC4',
        shadow: '#837F78',
        rim: '#FAFAFA',
        stoneTint: '#EAE7E0',
      };
    case 'Rose Gold Vermeil':
      return {
        hi: '#F5DDD4',
        mid: '#CE9B88',
        shadow: '#8E5F4E',
        rim: '#FDF0EB',
        stoneTint: '#EFE6E0',
      };
    case '18k Gold Vermeil':
    default:
      return {
        hi: '#F3DFB2',
        mid: '#C6A56B',
        shadow: '#846735',
        rim: '#FBF2DC',
        stoneTint: '#EDE6DA',
      };
  }
}

export function AtelierVisual({
  motif,
  metalTone = '18k Gold Vermeil',
  view = 'studio',
  altText,
  className = 'w-full h-full',
}: AtelierVisualProps) {
  const pal = getMetalPalette(metalTone);
  const uid = `${motif}-${metalTone.replace(/\s+/g, '')}-${view}`;
  const isEditorial = view === 'editorial';

  if (motif === 'hero-campaign') {
    return (
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={altText}
        className={className}
      >
        <defs>
          <linearGradient id="hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F0E6" />
            <stop offset="52%" stopColor="#EAE1D3" />
            <stop offset="100%" stopColor="#DFD3C0" />
          </linearGradient>
          <linearGradient id="hero-gold" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#F7E8C3" />
            <stop offset="45%" stopColor="#C6A56B" />
            <stop offset="100%" stopColor="#7C5F2C" />
          </linearGradient>
          <radialGradient id="hero-pearl" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F4EFE6" />
            <stop offset="100%" stopColor="#CFC5B4" />
          </radialGradient>
          <linearGradient id="hero-plinth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF7F1" />
            <stop offset="100%" stopColor="#E1D6C5" />
          </linearGradient>
        </defs>

        <rect width="1440" height="810" fill="url(#hero-bg)" />

        {/* Soft architectural daylight diagonal shadow */}
        <polygon points="0,0 740,0 520,810 0,810" fill="#FAF8F3" opacity="0.58" />
        <polygon points="880,0 1440,0 1440,810 680,810" fill="#D9CCB8" opacity="0.34" />

        {/* Stepped Travertine Pedestals on right half */}
        <rect x="760" y="470" width="520" height="340" fill="url(#hero-plinth)" />
        <line x1="760" y1="470" x2="1280" y2="470" stroke="#D5C8B5" strokeWidth="1.5" />
        <rect x="920" y="310" width="290" height="160" fill="#EFE7DA" />
        <line x1="920" y1="310" x2="1210" y2="310" stroke="#D5C8B5" strokeWidth="1.5" />

        {/* Draped silk/linen ribbon curve */}
        <path
          d="M 650 670 C 780 610, 910 690, 1080 620 C 1220 562, 1340 600, 1440 570 L 1440 810 L 650 810 Z"
          fill="#EAE2D4"
          opacity="0.72"
        />

        {/* Sculptural Hero Hoop */}
        <g transform="translate(1065, 225)">
          <ellipse cx="0" cy="96" rx="52" ry="11" fill="#B5A68E" opacity="0.24" />
          <path
            d="M -62 0 A 62 76 0 1 1 62 0 A 62 76 0 1 1 -62 0 Z"
            fill="none"
            stroke="url(#hero-gold)"
            strokeWidth="18"
          />
          <path
            d="M -50 -26 A 56 70 0 0 1 28 -68"
            fill="none"
            stroke="#FFF6DF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>

        {/* Draped Herringbone Chain */}
        <path
          d="M 790 470 C 825 565, 920 620, 1020 595 C 1105 574, 1140 510, 1165 470"
          fill="none"
          stroke="url(#hero-gold)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 796 472 C 830 561, 920 613, 1018 589"
          fill="none"
          stroke="#FFF6DF"
          strokeWidth="1.8"
          opacity="0.7"
        />

        {/* Signet Ring & Baroque Pearl */}
        <g transform="translate(880, 432)">
          <ellipse cx="0" cy="36" rx="34" ry="7" fill="#B5A68E" opacity="0.28" />
          <ellipse cx="0" cy="6" rx="30" ry="26" fill="none" stroke="url(#hero-gold)" strokeWidth="10" />
          <ellipse cx="0" cy="-16" rx="18" ry="11" fill="url(#hero-gold)" />
          <circle cx="0" cy="-16" r="3" fill="#FFFFFF" opacity="0.9" />
        </g>

        <circle cx="1175" cy="442" r="24" fill="url(#hero-pearl)" />
        <ellipse cx="1175" cy="468" rx="22" ry="5" fill="#B5A68E" opacity="0.22" />
      </svg>
    );
  }

  if (motif === 'atelier-story') {
    return (
      <svg
        viewBox="0 0 800 960"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={altText}
        className={className}
      >
        <defs>
          <linearGradient id="story-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFE9DF" />
            <stop offset="100%" stopColor="#DFD5C5" />
          </linearGradient>
          <linearGradient id="story-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E4BC" />
            <stop offset="50%" stopColor="#C6A56B" />
            <stop offset="100%" stopColor="#7C5F2C" />
          </linearGradient>
        </defs>
        <rect width="800" height="960" fill="url(#story-bg)" />
        <polygon points="0,0 520,0 260,960 0,960" fill="#F8F4EC" opacity="0.6" />
        {/* Architectural arch window shadow */}
        <path d="M 140 960 L 140 360 A 260 260 0 0 1 660 360 L 660 960 Z" fill="#E8DFD1" opacity="0.7" />
        {/* Stone tray */}
        <rect x="160" y="540" width="480" height="22" fill="#FAF7F1" />
        <rect x="190" y="562" width="420" height="190" fill="#E3D9C8" />
        {/* Caliper & Cuff Study */}
        <g transform="translate(400, 440)">
          <ellipse cx="0" cy="96" rx="110" ry="14" fill="#A69984" opacity="0.22" />
          <path
            d="M -115 20 A 118 82 0 1 1 115 20"
            fill="none"
            stroke="url(#story-gold)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M -92 -28 A 104 72 0 0 1 56 -56"
            fill="none"
            stroke="#FFF8E6"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
        {/* Two carved ring forms */}
        <circle cx="290" cy="510" r="34" fill="none" stroke="url(#story-gold)" strokeWidth="11" />
        <circle cx="515" cy="512" r="28" fill="none" stroke="#8C8376" strokeWidth="9" opacity="0.65" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={altText}
      className={className}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isEditorial ? '#EDE5D7' : '#F4EFE6'} />
          <stop offset="100%" stopColor={isEditorial ? '#DDD2C0' : pal.stoneTint} />
        </linearGradient>
        <linearGradient id={`metal-${uid}`} x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor={pal.hi} />
          <stop offset="48%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.shadow} />
        </linearGradient>
        <radialGradient id={`pearl-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F5F0E8" />
          <stop offset="100%" stopColor="#C8BEB0" />
        </radialGradient>
      </defs>

      <rect width="400" height="500" fill={`url(#bg-${uid})`} />

      {/* Subtle architectural stone plane / daylight cast */}
      {isEditorial ? (
        <>
          <polygon points="0,0 240,0 130,500 0,500" fill="#FAF7F1" opacity="0.45" />
          <rect x="44" y="340" width="312" height="160" fill="#E3D9C9" opacity="0.65" />
          <line x1="44" y1="340" x2="356" y2="340" stroke="#D1C5B5" strokeWidth="1" />
        </>
      ) : (
        <>
          <polygon points="220,0 400,0 400,500 300,500" fill="#E6DDD0" opacity="0.42" />
          <ellipse cx="200" cy="368" rx="92" ry="14" fill="#B5A690" opacity="0.2" />
        </>
      )}

      {/* Motif Artworks */}
      {(motif === 'sculpted-hoop' || motif === 'huggie-pave') && (
        <g transform={isEditorial ? 'translate(205, 238) rotate(-14)' : 'translate(200, 232)'}>
          <ellipse
            cx={isEditorial ? -14 : -34}
            cy="8"
            rx={motif === 'huggie-pave' ? 38 : 48}
            ry={motif === 'huggie-pave' ? 42 : 62}
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth={motif === 'huggie-pave' ? 12 : 15}
          />
          <ellipse
            cx={isEditorial ? 26 : 36}
            cy="-4"
            rx={motif === 'huggie-pave' ? 38 : 48}
            ry={motif === 'huggie-pave' ? 42 : 62}
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth={motif === 'huggie-pave' ? 12 : 15}
          />
          {motif === 'huggie-pave' &&
            [-24, -10, 4, 18].map((dy, idx) => (
              <circle key={idx} cx={isEditorial ? 64 : 84} cy={dy} r="2.2" fill="#FFFFFF" opacity="0.95" />
            ))}
          <path
            d="M -68 -24 A 42 54 0 0 1 -20 -52"
            fill="none"
            stroke={pal.rim}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      )}

      {motif === 'pearl-drop' && (
        <g transform={isEditorial ? 'translate(200, 225) rotate(6)' : 'translate(200, 222)'}>
          {[-38, 38].map((dx, i) => (
            <g key={i} transform={`translate(${dx}, ${i === 1 ? 14 : -8})`}>
              <path
                d="M 0 -55 C 12 -55, 14 -38, 0 -20"
                fill="none"
                stroke={`url(#metal-${uid})`}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-16" r="4.5" fill={`url(#metal-${uid})`} />
              <ellipse cx="0" cy="18" rx="21" ry="26" fill={`url(#pearl-${uid})`} />
              <ellipse cx="-6" cy="9" rx="5" ry="7" fill="#FFFFFF" opacity="0.85" />
            </g>
          ))}
        </g>
      )}

      {motif === 'bar-stud' && (
        <g transform={isEditorial ? 'translate(200, 240) rotate(-25)' : 'translate(200, 240)'}>
          <rect x="-56" y="-22" width="68" height="10" fill={`url(#metal-${uid})`} />
          <line x1="-54" y1="-19" x2="10" y2="-19" stroke={pal.rim} strokeWidth="1.5" />
          <rect x="-12" y="20" width="68" height="10" fill={`url(#metal-${uid})`} />
          <line x1="-10" y1="23" x2="54" y2="23" stroke={pal.rim} strokeWidth="1.5" />
        </g>
      )}

      {(motif === 'herringbone-chain' || motif === 'fine-cable') && (
        <g transform={isEditorial ? 'translate(200, 220) scale(1.12)' : 'translate(200, 215)'}>
          <path
            d="M -95 -95 C -82 35, -35 92, 0 92 C 35 92, 82 35, 95 -95"
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth={motif === 'herringbone-chain' ? 12 : 4.5}
            strokeLinecap="round"
          />
          <path
            d="M -86 -72 C -70 30, -28 84, 0 84"
            fill="none"
            stroke={pal.rim}
            strokeWidth={motif === 'herringbone-chain' ? 2.2 : 1.2}
            opacity="0.82"
          />
          {motif === 'fine-cable' && (
            <path
              d="M -68 -95 C -55 15, -22 58, 0 58 C 22 58, 55 15, 68 -95"
              fill="none"
              stroke={`url(#metal-${uid})`}
              strokeWidth="2.5"
              opacity="0.6"
            />
          )}
        </g>
      )}

      {(motif === 'locket-pendant' || motif === 'pearl-choker') && (
        <g transform="translate(200, 222)">
          <path
            d="M -78 -110 C -58 -12, -26 24, 0 24 C 26 24, 58 -12, 78 -110"
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth={motif === 'pearl-choker' ? 2.5 : 3.2}
          />
          {motif === 'locket-pendant' ? (
            <g transform="translate(0, 56)">
              <circle cx="0" cy="-31" r="6" fill="none" stroke={`url(#metal-${uid})`} strokeWidth="2.5" />
              <ellipse cx="0" cy="0" rx="28" ry="34" fill={`url(#metal-${uid})`} />
              <ellipse
                cx="0"
                cy="0"
                rx="22"
                ry="28"
                fill="none"
                stroke={pal.rim}
                strokeWidth="1.2"
                opacity="0.7"
              />
            </g>
          ) : (
            [-54, -40, -26, -13, 0, 13, 26, 40, 54].map((x, idx) => {
              const y = 26 - Math.abs(x) * 0.65;
              return <circle key={idx} cx={x} cy={y} r="6.5" fill={`url(#pearl-${uid})`} />;
            })
          )}
        </g>
      )}

      {(motif === 'signet-ring' || motif === 'dome-band' || motif === 'solitaire-ring' || motif === 'twisted-band') && (
        <g transform={isEditorial ? 'translate(200, 250) rotate(14)' : 'translate(200, 245)'}>
          <ellipse
            cx="0"
            cy="12"
            rx="62"
            ry="54"
            fill="none"
            stroke={`url(#metal-${uid})`}
            strokeWidth={motif === 'dome-band' ? 22 : motif === 'twisted-band' ? 9 : 14}
          />
          <path
            d="M -48 -18 A 56 48 0 0 1 28 -36"
            fill="none"
            stroke={pal.rim}
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.85"
          />
          {motif === 'signet-ring' && (
            <>
              <ellipse cx="0" cy="-42" rx="28" ry="15" fill={`url(#metal-${uid})`} />
              <ellipse cx="0" cy="-43" rx="22" ry="10" fill="none" stroke={pal.rim} strokeWidth="1" opacity="0.7" />
              <circle cx="0" cy="-42" r="4" fill="#FFFFFF" />
            </>
          )}
          {motif === 'solitaire-ring' && (
            <g transform="translate(0, -44)">
              <rect x="-18" y="-10" width="36" height="20" fill={`url(#metal-${uid})`} />
              <rect x="-14" y="-7" width="28" height="14" fill="#FFFFFF" opacity="0.95" />
              <line x1="-14" y1="-7" x2="14" y2="7" stroke="#D8D2C6" strokeWidth="1" />
              <line x1="14" y1="-7" x2="-14" y2="7" stroke="#D8D2C6" strokeWidth="1" />
            </g>
          )}
        </g>
      )}

      {(motif === 'cuff-bracelet' || motif === 'bangle-minimal' || motif === 'tennis-bracelet' || motif === 'chain-bracelet') && (
        <g transform={isEditorial ? 'translate(200, 245) rotate(-18)' : 'translate(200, 245)'}>
          {motif === 'cuff-bracelet' ? (
            <>
              <path
                d="M -78 36 A 92 64 0 1 1 78 36"
                fill="none"
                stroke={`url(#metal-${uid})`}
                strokeWidth="22"
                strokeLinecap="round"
              />
              <path
                d="M -68 -24 A 82 54 0 0 1 48 -46"
                fill="none"
                stroke={pal.rim}
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.85"
              />
            </>
          ) : (
            <>
              <ellipse
                cx="0"
                cy="0"
                rx="88"
                ry="58"
                fill="none"
                stroke={`url(#metal-${uid})`}
                strokeWidth={motif === 'tennis-bracelet' ? 11 : motif === 'chain-bracelet' ? 9 : 13}
              />
              {motif === 'tennis-bracelet' &&
                Array.from({ length: 14 }).map((_, idx) => {
                  const angle = (idx / 14) * Math.PI * 2;
                  const sx = Math.cos(angle) * 88;
                  const sy = Math.sin(angle) * 58;
                  return <circle key={idx} cx={sx} cy={sy} r="3.4" fill="#FFFFFF" opacity="0.95" />;
                })}
              <path
                d="M -70 -30 A 84 54 0 0 1 42 -50"
                fill="none"
                stroke={pal.rim}
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.8"
              />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
