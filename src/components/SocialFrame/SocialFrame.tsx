import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Typography } from '../Typography/Typography';
import { Badge } from '../Badge/Badge';

export type SocialPlatform = 'instagram-square' | 'instagram-portrait' | 'instagram-story' | 'facebook-post' | 'linkedin-post' | 'x-post';

const platformDimensions: Record<SocialPlatform, { w: number; h: number; label: string }> = {
  'instagram-square':   { w: 1080, h: 1080, label: 'IG Feed 1:1' },
  'instagram-portrait': { w: 1080, h: 1350, label: 'IG Feed 4:5' },
  'instagram-story':    { w: 1080, h: 1920, label: 'IG Story 9:16' },
  'facebook-post':      { w: 1200, h: 630,  label: 'FB Post 1.91:1' },
  'linkedin-post':      { w: 1200, h: 627,  label: 'LinkedIn 1.91:1' },
  'x-post':             { w: 1200, h: 675,  label: 'X Post 16:9' },
};

const PREVIEW_SCALE = 320; // base width for preview

export interface SocialFrameProps {
  platform?: SocialPlatform;
  theme?: 'dark' | 'light';
  headline?: string;
  subline?: string;
  imageSrc?: string;
  badge?: string;
  overlayOpacity?: number;
  logoPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export function SocialFrame({
  platform = 'instagram-square',
  theme = 'dark',
  headline = 'FANTASTIC PAVILION',
  subline = 'Cannes · May 2026',
  imageSrc,
  badge,
  overlayOpacity = 0.4,
  logoPosition = 'top-left',
}: SocialFrameProps) {
  const { w, h, label } = platformDimensions[platform];
  const previewH = (h / w) * PREVIEW_SCALE;

  const bg = theme === 'dark' ? 'var(--fp-black)' : 'var(--fp-cream)';
  const textColor = theme === 'dark' ? 'white' : 'black';

  const logoCorner: Record<string, React.CSSProperties> = {
    'top-left':     { top: 16, left: 16 },
    'top-right':    { top: 16, right: 16 },
    'bottom-left':  { bottom: 16, left: 16 },
    'bottom-right': { bottom: 16, right: 16 },
  };

  return (
    <div>
      <div style={{ marginBottom: '6px' }}>
        <Typography level="caption" color="gray">{label} · {w}×{h}px</Typography>
      </div>
      <div
        style={{
          position: 'relative',
          width: PREVIEW_SCALE,
          height: previewH,
          backgroundColor: bg,
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt=""
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}

        {/* Dark overlay on images */}
        {(imageSrc || theme === 'dark') && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: `rgba(10,10,10,${imageSrc ? overlayOpacity : 0})`,
            }}
          />
        )}

        {/* Logo */}
        <div style={{ position: 'absolute', ...logoCorner[logoPosition] }}>
          <Logo
            variant={theme === 'dark' || imageSrc ? 'horizontal-white' : 'horizontal-black'}
            width={80}
          />
        </div>

        {/* Text content */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {badge && <Badge variant="accent">{badge}</Badge>}
          <Typography level="h1" color={textColor} style={{ fontSize: '18px' }}>
            {headline}
          </Typography>
          <Typography level="caption" color={theme === 'dark' ? 'gray' : 'gray'}>
            {subline}
          </Typography>
        </div>
      </div>
    </div>
  );
}
