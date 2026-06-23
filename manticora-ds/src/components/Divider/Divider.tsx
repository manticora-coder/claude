import React from 'react';
import '../../tokens/tokens.css';

export type DividerVariant = 'thin' | 'black' | 'accent';
export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  variant?: DividerVariant;
  orientation?: DividerOrientation;
  style?: React.CSSProperties;
}

const variantBorder: Record<DividerVariant, string> = {
  thin:   'var(--mm-border-thin)',
  black:  'var(--mm-border-black)',
  accent: 'var(--mm-border-accent)',
};

export function Divider({ variant = 'thin', orientation = 'horizontal', style }: DividerProps) {
  if (orientation === 'vertical') {
    const [width, , color] = variantBorder[variant].split(' ');
    return <div style={{ display: 'inline-block', width, backgroundColor: color, alignSelf: 'stretch', minHeight: '1em', ...style }} />;
  }
  return <hr style={{ border: 'none', borderTop: variantBorder[variant], margin: 0, ...style }} />;
}
