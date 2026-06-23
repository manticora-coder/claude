import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Button } from '../Button/Button';
import { Typography } from '../Typography/Typography';

/* ─── EmailWrapper ──────────────────────────────────────────── */

export interface EmailWrapperProps { children: React.ReactNode }

export function EmailWrapper({ children }: EmailWrapperProps) {
  return (
    <div style={{ backgroundColor: '#2D2D2D', padding: '24px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 600, maxWidth: '100%' }}>{children}</div>
    </div>
  );
}

/* ─── EmailHeader ───────────────────────────────────────────── */

export interface EmailHeaderProps { dark?: boolean; useRed?: boolean }

export function EmailHeader({ dark = true, useRed = false }: EmailHeaderProps) {
  const bg = useRed ? 'var(--mm-red)' : dark ? 'var(--mm-black)' : 'var(--mm-white)';
  const logoVariant = (dark || useRed) ? 'white' : 'color';
  return (
    <div style={{ backgroundColor: bg, padding: '24px 32px', display: 'flex', alignItems: 'center' }}>
      <Logo variant={logoVariant} width={160} />
    </div>
  );
}

/* ─── EmailHero ─────────────────────────────────────────────── */

export interface EmailHeroProps { src?: string; alt?: string; height?: number }

export function EmailHero({ src, alt = 'Mantícora Distribución', height = 300 }: EmailHeroProps) {
  return (
    <div style={{ width: '100%', height, backgroundColor: 'var(--mm-black)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {src
        ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <Typography level="caption" color="silver">[ Hero image — 600×300px ]</Typography>
      }
    </div>
  );
}

/* ─── EmailContent ──────────────────────────────────────────── */

export interface EmailContentProps { heading?: string; children: React.ReactNode; gray?: boolean }

export function EmailContent({ heading, children, gray = false }: EmailContentProps) {
  return (
    <div style={{ backgroundColor: gray ? 'var(--mm-light-gray)' : 'var(--mm-white)', padding: '32px' }}>
      {heading && <Typography level="h1" color="black" style={{ marginBottom: '16px' }}>{heading}</Typography>}
      {children}
    </div>
  );
}

/* ─── EmailCTABlock ─────────────────────────────────────────── */

export interface EmailCTABlockProps { label: string; href?: string; align?: 'left' | 'center' | 'right'; gray?: boolean }

export function EmailCTABlock({ label, href = '#', align = 'center', gray = false }: EmailCTABlockProps) {
  return (
    <div style={{ backgroundColor: gray ? 'var(--mm-light-gray)' : 'var(--mm-white)', padding: '0 32px 32px', textAlign: align }}>
      <Button href={href} size="lg">{label}</Button>
    </div>
  );
}

/* ─── EmailDivider ──────────────────────────────────────────── */

export function EmailDivider() {
  return <div style={{ height: '4px', backgroundColor: 'var(--mm-red)', width: '100%' }} />;
}

/* ─── EmailFooter ───────────────────────────────────────────── */

export interface EmailFooterProps {
  linkedInUrl?: string;
  xUrl?: string;
  instagramUrl?: string;
  unsubscribeUrl?: string;
}

export function EmailFooter({ linkedInUrl = '#', xUrl = '#', instagramUrl = '#', unsubscribeUrl = '#' }: EmailFooterProps) {
  return (
    <div style={{ backgroundColor: 'var(--mm-black)', padding: '24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <Logo variant="white" width={120} />
      <div style={{ display: 'flex', gap: '12px' }}>
        {[{ label: 'LI', href: linkedInUrl }, { label: 'X', href: xUrl }, { label: 'IG', href: instagramUrl }].map(({ label, href }) => (
          <a key={label} href={href} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, backgroundColor: 'var(--mm-silver)', fontFamily: 'var(--mm-font-display)', fontSize: '8px', fontWeight: 700, color: 'var(--mm-black)', textDecoration: 'none' }}>
            {label}
          </a>
        ))}
      </div>
      <Typography level="caption" color="silver" style={{ textAlign: 'center' }}>
        INEVITABLE FATVM · Mantícora Distribución · Ciudad de México
      </Typography>
      <a href={unsubscribeUrl} style={{ fontFamily: 'var(--mm-font-body)', fontSize: '10px', color: '#6B6B6B', textDecoration: 'underline' }}>
        Unsubscribe
      </a>
    </div>
  );
}
