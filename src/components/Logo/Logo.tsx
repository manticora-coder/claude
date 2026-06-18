import '../../tokens/tokens.css';

export type LogoVariant = 'horizontal-black' | 'horizontal-white' | 'icon-only';

export interface LogoProps {
  variant?: LogoVariant;
  width?: number | string;
  /** Override with actual PNG asset path when available */
  src?: string;
}

const keyIconSVG = (color: string) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block' }}
  >
    {/* Simplified key icon representing FP monogram in the bow */}
    <circle cx="14" cy="14" r="10" stroke={color} strokeWidth="3" fill="none" />
    {/* Keyhole in bow = FP monogram area */}
    <ellipse cx="14" cy="14" rx="4" ry="5" fill={color} />
    {/* Key blade */}
    <rect x="22" y="13" width="14" height="3" fill={color} />
    <rect x="32" y="13" width="3" height="6" fill={color} />
    <rect x="27" y="13" width="3" height="5" fill={color} />
    {/* Key teeth */}
    <text
      x="14"
      y="17"
      textAnchor="middle"
      fontFamily="Georgia, serif"
      fontWeight="bold"
      fontSize="8"
      fill={color === '#0A0A0A' ? '#F0EDE8' : '#0A0A0A'}
    >
      FP
    </text>
  </svg>
);

export function Logo({ variant = 'horizontal-black', width = 180, src }: LogoProps) {
  const isLight = variant === 'horizontal-white';
  const textColor = isLight ? '#FFFFFF' : '#0A0A0A';

  if (src) {
    return <img src={src} alt="Fantastic Pavilion" style={{ width, display: 'block' }} />;
  }

  if (variant === 'icon-only') {
    return (
      <div style={{ width, display: 'inline-block' }}>
        {keyIconSVG(textColor)}
      </div>
    );
  }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', width }}>
      <div style={{ flexShrink: 0, width: 36, height: 36 }}>
        {keyIconSVG(textColor)}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 700,
            fontSize: '13px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: textColor,
          }}
        >
          Fantastic
        </span>
        <span
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontWeight: 700,
            fontSize: '13px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: textColor,
          }}
        >
          Pavilion
        </span>
      </div>
    </div>
  );
}
