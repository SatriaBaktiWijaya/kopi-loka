import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'dark' | 'secondary' | 'ghost';
type Size = 'md' | 'sm';

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-lassie text-white font-semibold border border-lassie hover:bg-lassie-hover hover:border-lassie-hover disabled:opacity-45',
  dark:
    'bg-charcoal text-white font-semibold border border-charcoal hover:bg-charcoal/90 disabled:opacity-45',
  secondary:
    'bg-white text-charcoal font-medium border border-control hover:border-charcoal hover:bg-sand/50 disabled:opacity-45',
  ghost:
    'bg-transparent text-stone-ink font-medium border border-transparent hover:text-charcoal hover:bg-sand disabled:opacity-45',
};

const SIZE_CLASSES: Record<Size, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-full',
  sm: 'min-h-[44px] px-4 py-2 text-sm rounded-full',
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
