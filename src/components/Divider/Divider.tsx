import React from 'react';
import '../../tokens/tokens.css';

export type DividerVariant = 'thin' | 'medium' | 'accent';
export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  variant?: DividerVariant;
  orientation?: DividerOrientation;
  style?: React.CSSProperties;
}

const variantMap: Record<DividerVariant, string> = {
  thin: 'var(--fp-border-thin)',
  medium: 'var(--fp-border-medium)',
  accent: 'var(--fp-border-accent)',
};

export function Divider({ variant = 'thin', orientation = 'horizontal', style }: DividerProps) {
  if (orientation === 'vertical') {
    const [width, , color] = variantMap[variant].split(' ');
    return (
      <div
        style={{
          display: 'inline-block',
          width,
          backgroundColor: color,
          alignSelf: 'stretch',
          minHeight: '1em',
          ...style,
        }}
      />
    );
  }

  return (
    <hr
      style={{
        border: 'none',
        borderTop: variantMap[variant],
        margin: 0,
        ...style,
      }}
    />
  );
}
