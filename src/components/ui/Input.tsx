import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  iconLeft?: ReactNode;
}

export function Input({ label, error, iconLeft, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-caption font-medium text-primary-text">{label}</label>
      )}
      <div className="relative flex items-center">
        {iconLeft && (
          <span className="absolute left-3 text-secondary-text pointer-events-none">
            {iconLeft}
          </span>
        )}
        <input
          className={`
            w-full px-4 py-2.5 rounded-md border bg-textfield-bg text-body text-primary-text
            placeholder:text-secondary-text
            border-line-1 focus:outline-none focus:border-secondary transition-colors
            ${error ? 'border-error' : ''}
            ${iconLeft ? 'pl-9' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <span className="text-caption text-error">{error}</span>}
    </div>
  );
}
