import React from 'react';
import { Loader2 } from 'lucide-react';

interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingText,
  icon,
  iconPosition = 'right',
  children,
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-6 py-3.5 text-sm rounded-xl gap-2',
    lg: 'px-8 py-4 text-base rounded-2xl gap-3',
  };

  const variantClasses = {
    primary:
      'bg-emerald-600 hover:bg-emerald-700 dark:bg-[#d4ff00] dark:hover:bg-[#b8de00] text-white dark:text-zinc-950 font-extrabold shadow-lg shadow-emerald-500/20 dark:shadow-[#d4ff00]/15 hover:shadow-xl hover:shadow-emerald-500/30 dark:hover:shadow-[#d4ff00]/25 border border-transparent',
    secondary:
      'bg-white dark:bg-zinc-900/80 hover:bg-zinc-50 dark:hover:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-semibold border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.18] shadow-sm dark:shadow-none',
    ghost:
      'bg-transparent hover:bg-zinc-100 dark:hover:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white font-medium border border-transparent',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`relative group overflow-hidden inline-flex items-center justify-center tracking-tight transition-all duration-200 select-none active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {/* Liquid / Material Shimmer Highlight Ribbon */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/[0.22] dark:via-white/[0.3] to-transparent pointer-events-none"
      />

      {/* Subtle Inner Glow on Hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/5 to-white/10 pointer-events-none"
      />

      {isLoading ? (
        <span className="relative z-10 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-current" />
          <span>{loadingText || children}</span>
        </span>
      ) : (
        <span className="relative z-10 flex items-center gap-2">
          {icon && iconPosition === 'left' && (
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
              {icon}
            </span>
          )}
          <span>{children}</span>
          {icon && iconPosition === 'right' && (
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              {icon}
            </span>
          )}
        </span>
      )}
    </button>
  );
};
