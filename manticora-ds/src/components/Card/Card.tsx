import React from 'react';
import '../../tokens/tokens.css';

export type CardVariant = 'default' | 'dark' | 'red' | 'silver' | 'bordered';

export interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

const variantStyles: Record<CardVariant, React.CSSProperties> = {
  default:  { backgroundColor: 'var(--mm-light-gray)', border: 'var(--mm-border-thin)', boxShadow: 'var(--mm-shadow-sm)' },
  dark:     { backgroundColor: 'var(--mm-black)', border: 'none', boxShadow: 'var(--mm-shadow-md)' },
  red:      { backgroundColor: 'var(--mm-red)', border: 'none', boxShadow: 'none' },
  silver:   { backgroundColor: 'var(--mm-silver)', border: 'none', boxShadow: 'none' },
  bordered: { backgroundColor: 'var(--mm-white)', border: 'var(--mm-border-black)', boxShadow: 'none' },
};

const paddingMap = { sm: 'var(--mm-space-md)', md: 'var(--mm-space-lg)', lg: 'var(--mm-space-xl)' };

export function Card({ children, variant = 'default', padding = 'md', style }: CardProps) {
  return (
    <div style={{ ...variantStyles[variant], padding: paddingMap[padding], ...style }}>
      {children}
    </div>
  );
}
