import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-primary text-white hover:bg-[#4d31d4] active:bg-[#3f27b8] disabled:bg-primary/40 disabled:cursor-not-allowed',
  secondary: 'bg-transparent text-secondary border border-secondary hover:bg-bg-1 active:bg-bg-1/80 disabled:opacity-40 disabled:cursor-not-allowed',
  ghost:     'bg-transparent text-primary hover:bg-bg-1 active:bg-bg-1/80 disabled:opacity-40 disabled:cursor-not-allowed',
  danger:    'bg-transparent text-error border border-error/40 hover:bg-[#fdeaea] disabled:opacity-40 disabled:cursor-not-allowed',
};

const sizeClasses: Record<Size, string> = {
  sm:  'px-4 py-2 text-caption rounded-md',
  md:  'px-5 py-2.5 text-body rounded-md',
  lg:  'px-6 py-3 text-body rounded-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center gap-2 font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
