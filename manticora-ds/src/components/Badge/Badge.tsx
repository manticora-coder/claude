import React from 'react';
import '../../tokens/tokens.css';

export type BadgeVariant = 'default' | 'red' | 'dark' | 'silver' | 'outline';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default:  { backgroundColor: 'var(--mm-light-gray)', color: 'var(--mm-black)', border: 'var(--mm-border-thin)' },
  red:      { backgroundColor: 'var(--mm-red)', color: 'var(--mm-white)', border: 'none' },
  dark:     { backgroundColor: 'var(--mm-black)', color: 'var(--mm-white)', border: 'none' },
  silver:   { backgroundColor: 'var(--mm-silver)', color: 'var(--mm-black)', border: 'none' },
  outline:  { backgroundColor: 'transparent', color: 'var(--mm-black)', border: 'var(--mm-border-black)' },
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span style={{
      display: 'inline-block',
      fontFamily: 'var(--mm-font-display)',
      fontWeight: 700,
      fontSize: '10px',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      padding: 'var(--mm-space-xs) var(--mm-space-sm)',
      lineHeight: 1,
      ...variantStyles[variant],
    }}>
      {children}
    </span>
  );
}
