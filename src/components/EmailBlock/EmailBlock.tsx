import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Button } from '../Button/Button';
import { Typography } from '../Typography/Typography';

const CONTAINER_WIDTH = 600;

/* ─── EmailWrapper ──────────────────────────────────────────── */

export interface EmailWrapperProps {
  children: React.ReactNode;
}

export function EmailWrapper({ children }: EmailWrapperProps) {
  return (
    <div
      style={{
        backgroundColor: '#1A1A1A',
        padding: '24px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div style={{ width: CONTAINER_WIDTH, maxWidth: '100%' }}>
        {children}
      </div>
    </div>
  );
}

/* ─── EmailHeader ───────────────────────────────────────────── */

export interface EmailHeaderProps {
  logoVariant?: 'horizontal-white' | 'horizontal-black';
  dark?: boolean;
}

export function EmailHeader({ dark = true }: EmailHeaderProps) {
  return (
    <div
      style={{
        backgroundColor: dark ? 'var(--fp-black)' : 'var(--fp-cream)',
        padding: '24px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Logo variant={dark ? 'horizontal-white' : 'horizontal-black'} width={160} />
    </div>
  );
}

/* ─── EmailHero ─────────────────────────────────────────────── */

export interface EmailHeroProps {
  src?: string;
  alt?: string;
  height?: number;
}

export function EmailHero({ src, alt = 'Fantastic Pavilion', height = 300 }: EmailHeroProps) {
  return (
    <div
      style={{
        width: '100%',
        height,
        backgroundColor: 'var(--fp-black)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {src ? (
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <Typography level="caption" color="gray">[ Hero image — 600×300px, cinematic ]</Typography>
      )}
    </div>
  );
}

/* ─── EmailContent ──────────────────────────────────────────── */

export interface EmailContentProps {
  heading?: string;
  children: React.ReactNode;
}

export function EmailContent({ heading, children }: EmailContentProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--fp-cream)',
        padding: '32px',
      }}
    >
      {heading && (
        <Typography level="h2" style={{ marginBottom: '16px' }}>{heading}</Typography>
      )}
      {children}
    </div>
  );
}

/* ─── EmailCTABlock ─────────────────────────────────────────── */

export interface EmailCTABlockProps {
  label: string;
  href?: string;
  align?: 'left' | 'center' | 'right';
}

export function EmailCTABlock({ label, href = '#', align = 'center' }: EmailCTABlockProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--fp-cream)',
        padding: '0 32px 32px',
        textAlign: align,
      }}
    >
      <Button href={href} size="lg">{label}</Button>
    </div>
  );
}

/* ─── EmailDivider ──────────────────────────────────────────── */

export function EmailDivider() {
  return (
    <div
      style={{
        height: '4px',
        backgroundColor: 'var(--fp-red)',
        width: '100%',
      }}
    />
  );
}

/* ─── EmailFooter ───────────────────────────────────────────── */

export interface EmailFooterProps {
  instagramUrl?: string;
  facebookUrl?: string;
  linkedInUrl?: string;
  unsubscribeUrl?: string;
}

export function EmailFooter({
  instagramUrl = '#',
  facebookUrl = '#',
  linkedInUrl = '#',
  unsubscribeUrl = '#',
}: EmailFooterProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--fp-black)',
        padding: '24px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <Logo variant="horizontal-white" width={120} />
      <div style={{ display: 'flex', gap: '16px' }}>
        {[
          { label: 'IG', href: instagramUrl },
          { label: 'FB', href: facebookUrl },
          { label: 'LI', href: linkedInUrl },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 20,
              height: 20,
              backgroundColor: 'var(--fp-gray)',
              fontFamily: 'var(--fp-font-sans)',
              fontSize: '8px',
              fontWeight: 700,
              color: 'var(--fp-white)',
              textDecoration: 'none',
            }}
          >
            {label}
          </a>
        ))}
      </div>
      <Typography level="caption" color="gray" style={{ textAlign: 'center' }}>
        COMMUNITY IS KEY · Fantastic Pavilion · Marché du Film, Cannes
      </Typography>
      <a
        href={unsubscribeUrl}
        style={{
          fontFamily: 'var(--fp-font-sans)',
          fontSize: '10px',
          color: 'var(--fp-gray)',
          textDecoration: 'underline',
        }}
      >
        Unsubscribe
      </a>
    </div>
  );
}
