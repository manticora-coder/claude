import React from 'react';
import '../../tokens/tokens.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'silver';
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

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: 'var(--mm-red)',
    color: 'var(--mm-white)',
    border: 'none',
  },
  secondary: {
    backgroundColor: 'transparent',
    color: 'var(--mm-black)',
    border: 'var(--mm-border-black)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--mm-white)',
    border: '2px solid var(--mm-white)',
  },
  silver: {
    backgroundColor: 'var(--mm-silver)',
    color: 'var(--mm-black)',
    border: 'none',
  },
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: '8px 16px', fontSize: '11px' },
  md: { padding: '12px 24px', fontSize: '13px' },
  lg: { padding: '16px 32px', fontSize: '14px' },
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
  const style: React.CSSProperties = {
    display: 'inline-block',
    fontFamily: 'var(--mm-font-display)',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    borderRadius: 0,
    lineHeight: 1,
    transition: 'background var(--mm-motion-fast)',
    opacity: disabled ? 0.4 : 1,
    pointerEvents: disabled ? 'none' : 'auto',
    ...(fullWidth ? { width: '100%', textAlign: 'center' } : {}),
    ...variantStyles[variant],
    ...sizeStyles[size],
  };

  if (href) return <a href={href} style={style}>{children}</a>;
  return <button style={style} disabled={disabled} onClick={onClick}>{children}</button>;
}
