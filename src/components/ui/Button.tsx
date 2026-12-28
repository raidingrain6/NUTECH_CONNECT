import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

const VARIANTS = {
  primary: 'bg-primary text-primary-on hover:opacity-90',
  soft: 'bg-primary-soft text-primary-on-soft hover:opacity-85',
  outline: 'border border-line bg-card text-ink hover:bg-sunken',
  danger: 'bg-rumour-soft text-rumour hover:opacity-85',
  white: 'bg-white text-brand-deep hover:bg-white/90',
};

const SIZES = {
  sm: 'h-9 gap-1.5 rounded-[10px] px-3.5 text-label',
  md: 'h-11 gap-2 rounded-xl px-[18px]',
  lg: 'h-12 gap-2 rounded-xl px-[18px]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon?: LucideIcon;
}

export function Button({ variant = 'primary', size = 'md', icon: Icon, className = '', type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold transition-[opacity,background-color] disabled:cursor-not-allowed disabled:opacity-50 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={size === 'sm' ? 16 : 18} aria-hidden />}
      {children}
    </button>
  );
}
