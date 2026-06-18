import React from 'react';
import '../../tokens/tokens.css';

export type TypographyLevel =
  | 'display'
  | 'h1'
  | 'h2'
  | 'subheading'
  | 'body'
  | 'caption'
  | 'data';

export type TypographyColor = 'black' | 'white' | 'red' | 'gray' | 'cream';

export interface TypographyProps {
  level?: TypographyLevel;
  color?: TypographyColor;
  as?: keyof React.JSX.IntrinsicElements;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const levelStyles: Record<TypographyLevel, React.CSSProperties> = {
  display: {
    fontFamily: 'var(--fp-font-serif)',
    fontWeight: 700,
    fontSize: 'var(--fp-size-display)',
    letterSpacing: 'var(--fp-tracking-display)',
    textTransform: 'uppercase',
    lineHeight: 1,
    margin: 0,
  },
  h1: {
    fontFamily: 'var(--fp-font-serif)',
    fontWeight: 700,
    fontSize: 'var(--fp-size-h1)',
    letterSpacing: 'var(--fp-tracking-h1)',
    textTransform: 'uppercase',
    lineHeight: 1.1,
    margin: 0,
  },
  h2: {
    fontFamily: 'var(--fp-font-serif)',
    fontWeight: 700,
    fontSize: 'var(--fp-size-h2)',
    lineHeight: 1.2,
    margin: 0,
  },
  subheading: {
    fontFamily: 'var(--fp-font-sans)',
    fontWeight: 700,
    fontSize: 'var(--fp-size-subheading)',
    letterSpacing: 'var(--fp-tracking-subheading)',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    margin: 0,
  },
  body: {
    fontFamily: 'var(--fp-font-sans)',
    fontWeight: 400,
    fontSize: 'var(--fp-size-body)',
    lineHeight: 1.4,
    margin: 0,
  },
  caption: {
    fontFamily: 'var(--fp-font-sans)',
    fontWeight: 300,
    fontSize: 'var(--fp-size-caption)',
    lineHeight: 1.4,
    margin: 0,
  },
  data: {
    fontFamily: 'var(--fp-font-sans)',
    fontWeight: 400,
    fontSize: 'var(--fp-size-data)',
    fontVariantNumeric: 'tabular-nums',
    letterSpacing: '0.02em',
    lineHeight: 1.4,
    margin: 0,
  },
};

const colorMap: Record<TypographyColor, string> = {
  black: 'var(--fp-black)',
  white: 'var(--fp-white)',
  red: 'var(--fp-red)',
  gray: 'var(--fp-gray)',
  cream: 'var(--fp-cream)',
};

const defaultTagMap: Record<TypographyLevel, keyof React.JSX.IntrinsicElements> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  subheading: 'h3',
  body: 'p',
  caption: 'span',
  data: 'span',
};

export function Typography({
  level = 'body',
  color = 'black',
  as,
  children,
  style,
}: TypographyProps) {
  const Tag = (as ?? defaultTagMap[level]) as React.ElementType;
  return (
    <Tag
      style={{
        ...levelStyles[level],
        color: colorMap[color],
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
