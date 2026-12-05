import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'sm';

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-tungsten text-espresso font-semibold border border-tungsten hover:bg-terracotta hover:border-terracotta disabled:opacity-45 disabled:hover:bg-tungsten',
  secondary:
    'bg-charcoal/85 text-stucco font-medium border border-control hover:border-tungsten-soft hover:bg-charcoal disabled:opacity-45',
  ghost:
    'bg-transparent text-crema font-medium border border-transparent hover:text-stucco hover:bg-charcoal/70 disabled:opacity-45',
};

const SIZE_CLASSES: Record<Size, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-[8px]',
  sm: 'min-h-[44px] px-3.5 py-2 text-sm rounded-[8px]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`tactile-press inline-flex items-center justify-center gap-2 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={`tactile-press inline-flex items-center justify-center gap-2 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
