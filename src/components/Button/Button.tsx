import React from 'react';
import '../../tokens/tokens.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
  fullWidth?: boolean;
}

const styles: Record<string, React.CSSProperties> = {
  base: {
    display: 'inline-block',
    fontFamily: 'var(--fp-font-sans)',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'background var(--fp-motion-fast), opacity var(--fp-motion-fast)',
    borderRadius: 0,
    lineHeight: 1,
  },
  primary: {
    backgroundColor: 'var(--fp-red)',
    color: 'var(--fp-white)',
  },
  secondary: {
    backgroundColor: 'transparent',
    color: 'var(--fp-black)',
    border: 'var(--fp-border-medium)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--fp-white)',
    border: '2px solid var(--fp-white)',
  },
  sm: { padding: '8px 16px', fontSize: '11px' },
  md: { padding: '12px 24px', fontSize: '13px' },
  lg: { padding: '16px 32px', fontSize: '14px' },
  disabled: { opacity: 0.4, cursor: 'not-allowed', pointerEvents: 'none' },
  fullWidth: { width: '100%', textAlign: 'center' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  href,
  fullWidth = false,
}: ButtonProps) {
  const combinedStyle: React.CSSProperties = {
    ...styles.base,
    ...styles[variant],
    ...styles[size],
    ...(disabled ? styles.disabled : {}),
    ...(fullWidth ? styles.fullWidth : {}),
  };

  if (href) {
    return (
      <a href={href} style={combinedStyle} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button style={combinedStyle} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
