import React from 'react';
import '../../tokens/tokens.css';

export type BadgeVariant = 'default' | 'accent' | 'dark' | 'outline';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    backgroundColor: 'var(--fp-cream)',
    color: 'var(--fp-black)',
    border: 'var(--fp-border-thin)',
  },
  accent: {
    backgroundColor: 'var(--fp-red)',
    color: 'var(--fp-white)',
    border: 'none',
  },
  dark: {
    backgroundColor: 'var(--fp-black)',
    color: 'var(--fp-white)',
    border: 'none',
  },
  outline: {
    backgroundColor: 'transparent',
    color: 'var(--fp-black)',
    border: 'var(--fp-border-medium)',
  },
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--fp-font-sans)',
        fontWeight: 700,
        fontSize: '10px',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        padding: 'var(--fp-space-xs) var(--fp-space-sm)',
        lineHeight: 1,
        ...variantStyles[variant],
      }}
    >
      {children}
    </span>
  );
}
