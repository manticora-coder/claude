import '../../tokens/tokens.css';

export type LogoVariant = 'color' | 'white' | 'black' | 'icon-only';

export interface LogoProps {
  variant?: LogoVariant;
  width?: number | string;
  src?: string;
}

/* Mantícora creature SVG — simplified mythical creature (lion body + bat wing suggestion + upward element)
   Placeholder until official LOGO.ai assets are available from IDENTIDAD folder. */
function ManticoraSVG({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
      {/* Lion body */}
      <ellipse cx="24" cy="30" rx="14" ry="10" fill={color} />
      {/* Bat wings */}
      <path d="M10 26 C4 18 2 10 8 14 L14 22" stroke={color} strokeWidth="2" fill="none" />
      <path d="M38 26 C44 18 46 10 40 14 L34 22" stroke={color} strokeWidth="2" fill="none" />
      {/* Lion head */}
      <circle cx="24" cy="18" r="8" fill={color} />
      {/* Mane detail */}
      <circle cx="24" cy="18" r="11" fill="none" stroke={color} strokeWidth="1.5" strokeDasharray="2 2" />
      {/* Upward weapon (ascendente) */}
      <line x1="24" y1="7" x2="24" y2="1" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="24,0 22,4 26,4" fill={accentColor} />
      {/* Face: eyes */}
      <circle cx="21" cy="17" r="1.2" fill={color === '#FFFFFF' ? '#2D2D2D' : '#FFFFFF'} />
      <circle cx="27" cy="17" r="1.2" fill={color === '#FFFFFF' ? '#2D2D2D' : '#FFFFFF'} />
    </svg>
  );
}

export function Logo({ variant = 'color', width = 180, src }: LogoProps) {
  if (src) return <img src={src} alt="Mantícora Distribución" style={{ width, display: 'block' }} />;

  const isWhite = variant === 'white';
  const iconColor = isWhite ? '#FFFFFF' : '#2D2D2D';
  const accentColor = variant === 'black' ? '#2D2D2D' : '#E02826';

  if (variant === 'icon-only') {
    return <div style={{ width, display: 'inline-block' }}><ManticoraSVG color={iconColor} accentColor={accentColor} /></div>;
  }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', width }}>
      <div style={{ flexShrink: 0, width: 36, height: 36 }}>
        <ManticoraSVG color={iconColor} accentColor={accentColor} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span style={{
          fontFamily: 'Impact, "Arial Black", Arial, sans-serif',
          fontWeight: 700,
          fontSize: '14px',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: iconColor,
        }}>
          Mantícora
        </span>
        <span style={{
          fontFamily: 'Impact, "Arial Black", Arial, sans-serif',
          fontWeight: 700,
          fontSize: '10px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: accentColor,
        }}>
          Distribución
        </span>
      </div>
    </div>
  );
}
