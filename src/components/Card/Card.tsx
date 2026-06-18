import React from 'react';
import '../../tokens/tokens.css';

export type CardVariant = 'default' | 'dark' | 'bordered' | 'accented';

export interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

const variantStyles: Record<CardVariant, React.CSSProperties> = {
  default: {
    backgroundColor: 'var(--fp-cream)',
    border: 'var(--fp-border-thin)',
    boxShadow: 'var(--fp-shadow-sm)',
  },
  dark: {
    backgroundColor: 'var(--fp-black)',
    border: 'none',
    boxShadow: 'var(--fp-shadow-md)',
  },
  bordered: {
    backgroundColor: 'var(--fp-cream)',
    border: 'var(--fp-border-medium)',
    boxShadow: 'none',
  },
  accented: {
    backgroundColor: 'var(--fp-cream)',
    border: 'var(--fp-border-thin)',
    borderTop: 'var(--fp-border-accent)',
    boxShadow: 'var(--fp-shadow-sm)',
  },
};

const paddingMap = {
  sm: 'var(--fp-space-md)',
  md: 'var(--fp-space-lg)',
  lg: 'var(--fp-space-xl)',
};

export function Card({ children, variant = 'default', padding = 'md', style }: CardProps) {
  return (
    <div
      style={{
        ...variantStyles[variant],
        padding: paddingMap[padding],
        ...style,
      }}
    >
      {children}
    </div>
  );
}
