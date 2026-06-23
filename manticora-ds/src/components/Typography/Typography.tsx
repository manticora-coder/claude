import React from 'react';
import '../../tokens/tokens.css';

export type TypographyLevel = 'display' | 'h1' | 'subheading' | 'body' | 'caption' | 'data';
export type TypographyColor = 'black' | 'white' | 'red' | 'silver' | 'gray';

export interface TypographyProps {
  level?: TypographyLevel;
  color?: TypographyColor;
  as?: keyof React.JSX.IntrinsicElements;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const levelStyles: Record<TypographyLevel, React.CSSProperties> = {
  display: {
    fontFamily: 'var(--mm-font-display)',
    fontWeight: 700,
    fontSize: 'var(--mm-size-display)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    lineHeight: 1,
    margin: 0,
  },
  h1: {
    fontFamily: 'var(--mm-font-display)',
    fontWeight: 700,
    fontSize: 'var(--mm-size-h1)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    lineHeight: 1.1,
    margin: 0,
  },
  subheading: {
    fontFamily: 'var(--mm-font-display)',
    fontWeight: 700,
    fontSize: 'var(--mm-size-subheading)',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    lineHeight: 1.2,
    margin: 0,
  },
  body: {
    fontFamily: 'var(--mm-font-body)',
    fontWeight: 400,
    fontSize: 'var(--mm-size-body)',
    lineHeight: 1.5,
    margin: 0,
  },
  caption: {
    fontFamily: 'var(--mm-font-body)',
    fontWeight: 300,
    fontSize: 'var(--mm-size-caption)',
    lineHeight: 1.4,
    margin: 0,
  },
  data: {
    fontFamily: 'var(--mm-font-body)',
    fontWeight: 400,
    fontSize: 'var(--mm-size-data)',
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.4,
    margin: 0,
  },
};

const colorMap: Record<TypographyColor, string> = {
  black:  'var(--mm-black)',
  white:  'var(--mm-white)',
  red:    'var(--mm-red)',
  silver: 'var(--mm-silver)',
  gray:   '#6B6B6B',
};

const defaultTagMap: Record<TypographyLevel, keyof React.JSX.IntrinsicElements> = {
  display: 'h1', h1: 'h1', subheading: 'h3', body: 'p', caption: 'span', data: 'span',
};

export function Typography({ level = 'body', color = 'black', as, children, style }: TypographyProps) {
  const Tag = (as ?? defaultTagMap[level]) as React.ElementType;
  return (
    <Tag style={{ ...levelStyles[level], color: colorMap[color], ...style }}>
      {children}
    </Tag>
  );
}
