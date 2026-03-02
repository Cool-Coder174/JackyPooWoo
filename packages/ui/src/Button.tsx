"use client";

import React, { type ReactNode } from 'react';

type ButtonSharedProps = {
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = ButtonSharedProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof ButtonSharedProps
  > & { href?: never };

type ButtonAsAnchor = ButtonSharedProps &
  Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonSharedProps
  > & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 font-semibold text-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-dark focus-visible:ring-offset-2';

const variantClasses = {
  primary: 'bg-lavender-dark text-white hover:bg-lavender hover:-translate-y-0.5',
  secondary:
    'bg-[var(--glass-bg)] backdrop-blur-glass border border-[var(--glass-border)] text-inkDark hover:bg-inkDark/10 hover:-translate-y-0.5',
  ghost: 'bg-transparent text-inkDark/80 hover:text-inkDark hover:bg-inkDark/5',
} as const;

export function Button(props: ButtonProps) {
  const { variant = 'primary', disabled, className, children } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className ?? ''}`;

  if ('href' in props && typeof props.href === 'string') {
    const {
      variant: _v,
      disabled: _d,
      className: _c,
      children: _ch,
      href,
      onClick,
      ...anchorRest
    } = props as ButtonAsAnchor & Pick<ButtonSharedProps, 'disabled'>;

    return (
      <a
        {...anchorRest}
        href={disabled ? undefined : href}
        className={classes}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={
          disabled
            ? (e: React.MouseEvent<HTMLAnchorElement>) => e.preventDefault()
            : onClick
        }
      >
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    disabled: _d,
    className: _c,
    children: _ch,
    href: _h,
    ...buttonRest
  } = props as ButtonAsButton;

  return (
    <button
      type="button"
      {...buttonRest}
      className={classes}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
