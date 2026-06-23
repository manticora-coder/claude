import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Typography } from '../Typography/Typography';
import { Badge } from '../Badge/Badge';

export type SocialPlatform =
  | 'linkedin-post'
  | 'linkedin-banner'
  | 'x-post'
  | 'instagram-square'
  | 'instagram-story'
  | 'facebook-post';

const platformDimensions: Record<SocialPlatform, { w: number; h: number; label: string }> = {
  'linkedin-post':    { w: 1200, h: 627,  label: 'LinkedIn Post 1.91:1' },
  'linkedin-banner':  { w: 1584, h: 396,  label: 'LinkedIn Banner 4:1' },
  'x-post':           { w: 1200, h: 675,  label: 'X Post 16:9' },
  'instagram-square': { w: 1080, h: 1080, label: 'IG Feed 1:1' },
  'instagram-story':  { w: 1080, h: 1920, label: 'IG Story 9:16' },
  'facebook-post':    { w: 1200, h: 630,  label: 'FB Post 1.91:1' },
};

const PREVIEW_WIDTH = 320;

export interface SocialFrameProps {
  platform?: SocialPlatform;
  theme?: 'dark' | 'red' | 'light';
  headline?: string;
  subline?: string;
  imageSrc?: string;
  badge?: string;
  logoPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export function SocialFrame({
  platform = 'linkedin-post',
  theme = 'dark',
  headline = 'MANTÍCORA DISTRIBUCIÓN',
  subline = 'International Film Market · 2026',
  imageSrc,
  badge,
  logoPosition = 'top-left',
}: SocialFrameProps) {
  const { w, h, label } = platformDimensions[platform];
  const previewH = (h / w) * PREVIEW_WIDTH;

  const bgColor = theme === 'red' ? 'var(--mm-red)' : theme === 'dark' ? 'var(--mm-black)' : 'var(--mm-white)';
  const textColor: 'white' | 'black' = (theme === 'light') ? 'black' : 'white';
  const logoVariant: 'color' | 'white' = theme === 'light' ? 'color' : 'white';

  const cornerStyle: Record<string, React.CSSProperties> = {
    'top-left':     { top: 12, left: 12 },
    'top-right':    { top: 12, right: 12 },
    'bottom-left':  { bottom: 12, left: 12 },
    'bottom-right': { bottom: 12, right: 12 },
  };

  return (
    <div>
      <div style={{ marginBottom: '6px' }}>
        <Typography level="caption" style={{ color: '#6B6B6B' }}>{label} · {w}×{h}px</Typography>
      </div>
      <div style={{ position: 'relative', width: PREVIEW_WIDTH, height: previewH, backgroundColor: bgColor, overflow: 'hidden' }}>
        {imageSrc && (
          <img src={imageSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
        {imageSrc && (
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(45,45,45,0.45)' }} />
        )}
        {/* Accent bar left */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', backgroundColor: 'var(--mm-red)' }} />
        {/* Logo */}
        <div style={{ position: 'absolute', ...cornerStyle[logoPosition] }}>
          <Logo variant={logoVariant} width={90} />
        </div>
        {/* Text content */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {badge && <Badge variant="red">{badge}</Badge>}
          <Typography level="h1" color={textColor} style={{ fontSize: '16px' }}>{headline}</Typography>
          <Typography level="caption" color={theme === 'light' ? 'gray' : 'silver'}>{subline}</Typography>
        </div>
      </div>
    </div>
  );
}
